/**
 * 自动化验收测试：覆盖兼容声明、防冲突隔离、增量磁盘缓存、ETag 304、单飞去重与降级不崩溃校验。
 */
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));

// 1. 校验 package.json 关键契约与防依赖冲突配置
assert.equal(pkg.name, 'dsh-theme-netease-red');
assert.equal(pkg.exports['.'].default, './lib/index.js');
assert.equal(pkg.exports['./client'].default, './lib/client.js');
assert.equal(pkg.exports['./package.json'], './package.json');
assert.ok(pkg.engines.dsh.includes('0.2.2-rc.1'));
assert.ok(pkg.engines.dsh.includes('>=0.2.2-rc.1'));
assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml');
assert.equal(pkg.peerDependenciesMeta.react.optional, true);
assert.ok(existsSync(join(root, 'lib/index.js')));
assert.ok(existsSync(join(root, 'lib/client.js')));

// 2. 校验宿主侧：无 webServer 的非 Web profile（如 TUI）静默跳过、不报错
const hostMod = await import(pathToFileURL(join(root, 'lib/index.js')).href);
assert.equal(hostMod.name, 'netease-red-theme');
assert.equal(hostMod.inject, undefined, '宿主顶层不应硬绑定 inject，改由 ctx.inject 子作用域挂载');
hostMod.apply({ inject: () => {} }); // 模拟 TUI / 无 webServer 环境，不应抛异常

// 3. 校验宿主侧完整路径：子作用域挂载 + 增量缓存 + 单飞 + ETag 304
const routes = new Map();
const listeners = new Map();
const hostDisposers = [];
let settingsState = { statsEnabled: true, capsuleEnabled: true, contextWindowLimit: 128000 };
let inspectCalls = 0;
const now = Date.now();

const mockWebCtx = {
	logger: { warn: () => {} },
	on: (evt, fn) => { listeners.set(evt, fn); },
	effect: (fn) => {
		const d = fn();
		if (typeof d === 'function') hostDisposers.push(d);
	},
	settings: {
		register: (_ns, schema) => {
			settingsState = schema({});
			return {
				get: () => settingsState,
				watch: () => () => {},
				update: async (next) => { settingsState = schema(next); }
			};
		}
	},
	sessions: {
		list: () => [{
			id: 'sess-live-1',
			title: '主题测试会话',
			model: 'deepseek-reasoner',
			events: [
				{
					type: 'assistant/message',
					time: now - 60000,
					data: { turn: 1, step: 0, model: 'deepseek-reasoner', usage: { inputTokens: 10000, outputTokens: 2000, cacheReadTokens: 6000, cacheWriteTokens: 500 } }
				},
				{
					type: 'assistant/message',
					time: now - 30000,
					data: { turn: 1, step: 0, model: 'deepseek-reasoner', usage: { inputTokens: 12000, outputTokens: 2500, cacheReadTokens: 8000, cacheWriteTokens: 500 } }
				}
			]
		}]
	},
	sessionPersistence: {
		listSnapshots: async () => [{ header: { id: 'sess-disk-1', title: '子代理任务', parentId: 'sess-live-1', updatedAt: 1700000000000 } }],
		inspect: async () => {
			inspectCalls += 1;
			return {
				events: [{
					type: 'assistant/message',
					time: now - 2 * 86400000,
					data: { turn: 1, step: 0, model: 'deepseek-chat', usage: { inputTokens: 5000, outputTokens: 1000, cacheReadTokens: 2000 } }
				}]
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

// 使用严格 Cordis Proxy 模拟：访问任何未在 deps 中声明的服务属性直接抛错！
const strictProxy = (allowed, target) => new Proxy(target, {
	get(obj, prop) {
		const serviceKeys = ['sessions', 'sessionPersistence', 'webServer', 'settings', 'connection'];
		if (serviceKeys.includes(String(prop)) && !allowed.includes(String(prop))) {
			throw new Error(`cannot get property ${String(prop)} without inject`);
		}
		return obj[prop];
	}
});
hostMod.apply({
	inject: (deps, cb) => {
		if (deps.includes('webServer')) {
			assert.deepEqual(deps, ['sessions', 'sessionPersistence', 'webServer', 'settings']);
			cb(strictProxy(deps, mockWebCtx));
		}
	}
});
assert.ok(routes.has('/netease-red/stats'));
assert.ok(routes.has('/netease-red/config'));
assert.ok(routes.has('/netease-red/update-check'), '应注册 /netease-red/update-check');
const pushBytes = readFileSync(join(root, 'push-to-github.ps1'));
assert.equal(pushBytes[0], 0xef, 'push-to-github.ps1 必须带 UTF-8 BOM 以兼容 Win11 PowerShell 5.1');
assert.equal(pushBytes[1], 0xbb);
assert.equal(pushBytes[2], 0xbf);


const invokeGet = async (path, headers = {}) => {
	let status = 0;
	let resHeaders = {};
	let body = '';
	await routes.get(path)({ method: 'GET', headers }, {
		writeHead: (s, h) => { status = s; resHeaders = h || {}; },
		end: (b) => { body = b || ''; }
	});
	return { status, headers: resHeaders, json: body ? JSON.parse(body) : null };
};

const [res1, res2] = await Promise.all([invokeGet('/netease-red/stats'), invokeGet('/netease-red/stats')]);
assert.equal(res1.status, 200);
assert.equal(res2.status, 200);
assert.equal(inspectCalls, 1);

const res304 = await invokeGet('/netease-red/stats', { 'if-none-match': res1.headers.etag });
assert.equal(res304.status, 304);

listeners.get('session/event')({ type: 'assistant/message' });
await invokeGet('/netease-red/stats');
assert.equal(inspectCalls, 1);


// POST /netease-red/config 闭环校验
const invokePost = async (path, payloadObj) => {
	let status = 0;
	let body = '';
	const raw = Buffer.from(JSON.stringify(payloadObj), 'utf8');
	const handlers = {};
	const req = {
		method: 'POST',
		headers: {},
		on: (evt, fn) => {
			handlers[evt] = fn;
			if (evt === 'end') {
				if (handlers.data) handlers.data(raw);
				fn();
			}
		}
	};
	await routes.get(path)(req, {
		writeHead: (s) => { status = s; },
		end: (b) => { body = b || ''; }
	});
	return { status, json: body ? JSON.parse(body) : null };
};
const postRes = await invokePost('/netease-red/config', { capsuleEnabled: false, autoUpdateCheck: false, contextWindowLimit: 200000 });
assert.equal(postRes.status, 200);
assert.equal(postRes.json.ok, true);
assert.equal(postRes.json.config.capsuleEnabled, false);
assert.equal(postRes.json.config.autoUpdateCheck, false);
assert.equal(postRes.json.config.contextWindowLimit, 200000);
const updOff = await invokeGet('/netease-red/update-check');
assert.equal(updOff.status, 200);
assert.equal(updOff.json.enabled, false);
// 恢复默认配置
await invokePost('/netease-red/config', { capsuleEnabled: true, autoUpdateCheck: true, contextWindowLimit: 128000 });

for (const d of hostDisposers) d();

// 4. 校验客户端：CSS 绝不占用 body::before，兼容 ESM default React，支持主题与设置页解耦
const clientCode = readFileSync(join(root, 'lib/client.js'), 'utf8');
assert.ok(!clientCode.includes('body::before'), '客户端 CSS 严禁占用 body::before 以防与壁纸插件冲突');

let loadedModule = null;
const sandbox = {
	window: {
		__ModuleLoader__: { load: (entry) => { loadedModule = entry; } },
		addEventListener: () => {},
		removeEventListener: () => {}
	},
	document: {
		visibilityState: 'visible',
		head: { appendChild: () => {} },
		body: { appendChild: () => {} },
		createElement: () => ({
			dataset: {},
			style: {},
			setAttribute: () => {},
			appendChild: () => {},
			addEventListener: () => {},
			removeEventListener: () => {},
			querySelector: () => null,
			contains: () => false,
			remove: () => {}
		}),
		addEventListener: () => {},
		removeEventListener: () => {}
	},
	localStorage: { getItem: () => null, setItem: () => {} },
	fetch: async () => ({ ok: true, status: 200, headers: { get: () => res1.headers.etag }, json: async () => res1.json }),
	setInterval: () => 1,
	clearInterval: () => {},
	setTimeout: (fn) => { fn(); return 1; },
	clearTimeout: () => {},
	CustomEvent: class {}
};
vm.runInNewContext(clientCode, sandbox);
assert.equal(loadedModule.id, 'dsh-theme-netease-red');

// 模拟 ESM default 包裹的 React 模块
const clientExports = loadedModule.factory(() => ({
	default: { createElement: () => null, useState: (v) => [typeof v === 'function' ? v() : v, () => {}], useEffect: () => {} }
}));
assert.deepEqual(Array.from(clientExports.inject), ['theme'], '客户端顶层仅应强依赖 theme');

const disposers = [];
let registeredTokens = null;
let registeredSlot = null;
let registeredComp = null;
const mockClientCtx = {
	theme: {
		overrideTokens: (id, tokens) => {
			assert.equal(id, 'netease-red-skin');
			registeredTokens = tokens;
			return () => {};
		}
	},
	locale: {
		register: () => () => {},
		bind: () => (k) => k
	},
	slots: {
		inject: (_name, fn) => fn(),
		register: (meta, comp) => {
			registeredSlot = meta;
			registeredComp = comp;
			return () => {};
		}
	},
	inject: (deps, cb) => {
		assert.deepEqual(Array.from(deps), ['slots', 'locale']);
		cb(mockClientCtx);
	},
	effect: (fn) => {
		const d = fn();
		if (typeof d === 'function') disposers.push(d);
	}
};

clientExports.apply(mockClientCtx);
assert.ok(registeredTokens && Object.keys(registeredTokens).length >= 75);
assert.equal(registeredSlot.id, 'netease-red-token-stats');
assert.equal(typeof registeredComp, 'function', '应注册有效的设置页 React 组件');
// 真实调用设置页组件渲染（验证零运行时异常）
const rendered = registeredComp({ t: (k) => k });
assert.ok(rendered !== undefined, '设置页组件渲染不应抛错');
for (const d of disposers) d();

console.log('ALL CONFLICT-ISOLATION, PERFORMANCE & COMPAT CHECKS PASSED! client.js bytes:', clientCode.length);
