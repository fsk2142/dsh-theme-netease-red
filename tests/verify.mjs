/**
 * 自动化验收测试（v0.1.7 船板风 Token 消耗分析 + 自动模型上下文推断 + 底栏内联胶囊）：
 */
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));

assert.equal(pkg.name, 'dsh-theme-netease-red');
assert.equal(pkg.version, '0.1.7');
assert.ok(existsSync(join(root, 'lib/index.js')));
assert.ok(existsSync(join(root, 'lib/client.js')));

const hostMod = await import(pathToFileURL(join(root, 'lib/index.js')).href);
assert.equal(hostMod.name, 'netease-red-theme');
assert.equal(hostMod.inject, undefined);

// 校验自动模型上下文窗口推断
assert.equal(hostMod.inferContextWindow('DeepSeek-V4.1-Flash'), 1000000);
assert.equal(hostMod.inferContextWindow('Gemini 4 Hydrogen'), 1000000);
assert.equal(hostMod.inferContextWindow('claude-sonnet-4'), 200000);
assert.equal(hostMod.inferContextWindow('deepseek-reasoner'), 128000);

const routes = new Map();
const hostDisposers = [];
let openCalls = 0;
const now = Date.now();

const mockWebCtx = {
	logger: { warn: () => {} },
	get: () => null,
	on: () => {},
	effect: (fn) => {
		const d = fn();
		if (typeof d === 'function') hostDisposers.push(d);
	},
	settings: {
		register: (_ns, schema) => {
			let st = schema({});
			return { get: () => st, watch: () => () => {}, update: async (x) => { st = schema(x); } };
		}
	},
	sessions: {
		list: () => [{
			id: 'sess-live-1',
			seq: 5,
			header: { id: 'sess-live-1', title: '实机测试', createdAt: now - 120000 },
			snapshotEvents: () => [{
				type: 'user/message',
				time: now - 53000,
				data: { text: '测试实时遥测' }
			}, {
				type: 'assistant/delta',
				time: now - 46000
			}, {
				type: 'request/context',
				time: now - 31000,
				data: { contextWindow: 1000000, totalTokens: 54000 }
			}, {
				type: 'assistant/message',
				time: now - 30000,
				data: {
					message: { source: { provider: 'deepseek', model: 'DeepSeek-V4.1-Flash' } },
					usage: { inputTokens: 10000, cacheReadTokens: 80000, cacheWriteTokens: 500, outputTokens: 2500, reasoningTokens: 1125 }
				}
			}]
		}]
	},
	sessionPersistence: {
		list: async () => [{
			header: { id: 'sess-disk-1', title: '子代理', parentSession: 'sess-live-1', createdAt: now - 2 * 86400000 },
			revision: 'rev-42'
		}],
		open: async () => {
			openCalls += 1;
			return {
				read: async () => ({
					events: [{
						type: 'assistant/message',
						time: now - 2 * 86400000,
						data: {
							message: { source: { provider: 'deepseek', model: 'deepseek-chat' } },
							usage: { inputTokens: 3000, cacheReadTokens: 2000, outputTokens: 1000 }
						}
					}]
				}),
				close: async () => {}
			};
		}
	},
	webServer: {
		register: (route) => {
			routes.set(route.path, route.handler);
			return () => routes.delete(route.path);
		}
	}
};

const strictProxy = (allowed, target) => new Proxy(target, {
	get(obj, prop) {
		if (['sessions', 'sessionPersistence', 'webServer', 'settings', 'connection'].includes(String(prop)) && !allowed.includes(String(prop))) {
			throw new Error(`cannot get property ${String(prop)} without inject`);
		}
		return obj[prop];
	}
});

hostMod.apply({
	inject: (deps, cb) => {
		if (deps.includes('webServer')) cb(strictProxy(deps, mockWebCtx));
	}
});

const invokeGet = async (path, headers = {}) => {
	let status = 0, resHeaders = {}, body = '';
	await routes.get(path)({ method: 'GET', headers }, {
		writeHead: (s, h) => { status = s; resHeaders = h || {}; },
		end: (b) => { body = b || ''; }
	});
	return { status, headers: resHeaders, json: body ? JSON.parse(body) : null };
};

const [res1, res2] = await Promise.all([invokeGet('/netease-red/stats'), invokeGet('/netease-red/stats')]);
assert.equal(res1.status, 200);
assert.equal(res2.status, 200);
assert.equal(openCalls, 1);
assert.equal(res1.json.daily182.length, 182, '应返回近 26 周（182 天）贡献网格数据');
assert.equal(res1.json.slices.length, 2);
const liveTel = res1.json.sessionsById['sess-live-1'].telemetry;
assert.ok(liveTel && liveTel.streamTokPerSec > 0, '应计算出实时流式生成速度');
assert.ok(liveTel.ttftMs === 7000, '应精确计算出 TTFT 7000ms');
assert.equal(liveTel.reasoningPercent, 45, '思考链比例应为 45%');
assert.equal(liveTel.contentPercent, 55, '正文/工具比例应为 55%');
assert.equal(res1.json.sessionsById['sess-live-1'].contextLimit, 1000000, 'DeepSeek-V4.1-Flash 应自动推断 1M 上下文');
assert.equal(res1.json.meta.mainSessionCount, 1);
assert.equal(res1.json.meta.subagentSessionCount, 1);

const res304 = await invokeGet('/netease-red/stats', { 'if-none-match': res1.headers.etag });
assert.equal(res304.status, 304);

for (const d of hostDisposers) d();

// 校验客户端：船板风 26 周贡献网格 + 横向模型条 + 底栏自动上下文胶囊实渲染
const clientCode = readFileSync(join(root, 'lib/client.js'), 'utf8');
assert.ok(!clientCode.includes('body::before'));
assert.ok(clientCode.includes('ncm-vinyl-spin'), '应包含黑胶旋转动效');
assert.ok(clientCode.includes('ncm-playhead-dot'), '应包含播放器进度圆点样式');
assert.ok(clientCode.includes('data-ncm-hide-st-strip'), '应包含收纳 Token Saver 原生胶囊的 CSS 规则');
assert.ok(!clientCode.includes('contextWindowLimit'), '已移除手动上下文基准设置');

let loadedModule = null;
const sandbox = {
	window: { __ModuleLoader__: { load: (entry) => { loadedModule = entry; } }, addEventListener: () => {}, removeEventListener: () => {} },
	document: {
		visibilityState: 'visible',
		head: { appendChild: () => {} },
		body: { appendChild: () => {} },
		createElement: () => ({ dataset: {}, style: {}, setAttribute: () => {}, appendChild: () => {}, remove: () => {} }),
		addEventListener: () => {}, removeEventListener: () => {}
	},
	localStorage: { getItem: () => JSON.stringify(res1.json), setItem: () => {} },
	fetch: async () => ({ ok: true, status: 200, headers: { get: () => res1.headers.etag }, json: async () => res1.json }),
	setInterval: () => 1, clearInterval: () => {},
	setTimeout: (fn) => { fn(); return 1; }, clearTimeout: () => {},
	CustomEvent: class {}
};
vm.runInNewContext(clientCode, sandbox);
const reactMock = {
	createElement(type, props, ...children) {
		if (typeof type === 'function') return type({ ...(props || {}), children });
		return { type, props, children };
	},
	useState(init) { return [typeof init === 'function' ? init() : init, () => {}]; },
	useEffect() {},
	useRef(v) { return { current: v }; }
};
const clientExports = loadedModule.factory(() => reactMock);

const registeredSlots = new Map();
const mockClientCtx = {
	theme: { overrideTokens: () => () => {} },
	locale: { register: () => () => {}, bind: () => (k) => k },
	slots: {
		inject: (_name, fn) => fn(),
		register: (meta, comp) => {
			registeredSlots.set(meta.name, { meta, comp });
			return () => {};
		}
	},
	inject: (_deps, cb) => cb(mockClientCtx),
	effect: (fn) => fn()
};
clientExports.apply(mockClientCtx);

const settingsTree = JSON.stringify(registeredSlots.get('settings.section').comp({ t: (k) => k }));
assert.ok(settingsTree.includes('DeepSeek-V4.1-Flash'), '横向模型条应渲染 DeepSeek-V4.1-Flash');
assert.ok(settingsTree.includes('"type":"svg"'), '26 周贡献网格 SVG 应成功渲染');

const dockTree = JSON.stringify(registeredSlots.get('conversation.composer.dock').comp({ sessionId: 'sess-live-1' }));
assert.ok(dockTree.includes('ncm-capsule-pill'));
assert.ok(dockTree.includes('9%'), '90.5k / 1M 应自动计算为 9%');

console.log('ALL v0.1.7 CHUANBAN-PARITY & AUTO-CONTEXT CHECKS PASSED! client.js bytes:', clientCode.length);
