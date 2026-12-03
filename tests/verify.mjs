/**
 * dsh-theme-netease-red 自动化验收测试套件：
 * 覆盖宿主统计聚合与 DST 夏令时、实时流式遥测、安全围栏与有界缓存、
 * 客户端双语渲染、Hooks 防死循环、DOM 增强器与原型补丁完整卸载还原。
 */
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { spawnSync } from 'node:child_process';
import { readFileSync, existsSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const testFoldCache = join(tmpdir(), `ncm-red-test-fold-${process.pid}-${Date.now()}.json`);
process.env.NCM_FOLD_CACHE_PATH = testFoldCache;
const staleTmpFile = testFoldCache + '.tmp.99999';
writeFileSync(staleTmpFile, '{"broken":true}', 'utf8');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const readme = readFileSync(join(root, 'README.md'), 'utf8');

// 基础与约束检查：禁止擅自修改 version
assert.equal(pkg.name, 'dsh-theme-netease-red');
assert.equal(pkg.version, '0.1.22', 'package.json version 应为 0.1.22');
assert.ok(existsSync(join(root, 'lib/index.js')));
assert.ok(existsSync(join(root, 'lib/client.js')));
assert.ok(existsSync(join(root, 'icon.svg')), '应包含插件图标 icon.svg');
assert.equal(pkg.icon, './icon.svg');
assert.equal(pkg.dsh.icon, './icon.svg');
assert.equal(pkg.exports['./icon'], './icon.svg');
assert.equal(pkg.exports['./cordis.patch.yml'], './cordis.patch.yml', 'package.json exports 应导出 ./cordis.patch.yml');

// P1-8: engines.dsh 放宽至覆盖未来版本及更高版本预发布
assert.ok(pkg.engines && typeof pkg.engines.dsh === 'string');
assert.ok(pkg.engines.dsh.includes('>=0.2.3-0'), 'engines.dsh 应能兜住 0.2.3-alpha.x 等预发布');
assert.ok(pkg.engines.dsh.includes('>=0.3.0-0'), 'engines.dsh 应覆盖 0.3.x 预发布');
assert.ok(pkg.engines.dsh.includes('>=1.0.0-0'), 'engines.dsh 应覆盖未来主版本');
assert.equal(pkg.dsh.compatibility.dsh, pkg.engines.dsh, 'dsh.compatibility.dsh 应与 engines.dsh 一致');

const hostMod = await import(pathToFileURL(join(root, 'lib/index.js')).href);
assert.equal(hostMod.name, 'netease-red-theme');
assert.equal(hostMod.inject, undefined);

// 自动模型上下文窗口推断
assert.equal(hostMod.inferContextWindow('DeepSeek-V4.1-Flash'), 1000000);
assert.equal(hostMod.inferContextWindow('Gemini 4 Hydrogen'), 1000000);
assert.equal(hostMod.inferContextWindow('claude-sonnet-4'), 200000);
assert.equal(hostMod.inferContextWindow('deepseek-reasoner'), 128000);

// =========================================================================
// P0-1: 遍历 2026 年每个月的 15 号，断言 buildDaily182 & aggregate 均严格 182 天
// （含夏令时 DST 跨越月，需配合 TZ=America/New_York 实测）
// =========================================================================
for (let month = 1; month <= 12; month++) {
	const ts = new Date(2026, month - 1, 15, 12, 0, 0, 0).getTime();
	const dailyMap = hostMod.buildDaily182(ts);
	assert.equal(dailyMap.size, 182, `2026-${String(month).padStart(2, '0')}-15 buildDaily182 必须为 182 天`);
	const aggCheck = hostMod.aggregate(ts, [], [], new Map(), 0, 1);
	assert.equal(aggCheck.daily182.length, 182, `2026-${String(month).padStart(2, '0')}-15 aggregate.daily182 必须为 182 天`);
	assert.equal(aggCheck.daily365.length, 365, `2026-${String(month).padStart(2, '0')}-15 aggregate.daily365 必须为 365 天`);
	assert.equal(new Set(aggCheck.daily365.map((d) => d.date)).size, 365, `2026-${String(month).padStart(2, '0')}-15 daily365 日期必须全部唯一无重复`);
	const uniqueDates = new Set(aggCheck.daily182.map((d) => d.date));
	assert.equal(uniqueDates.size, 182, `2026-${String(month).padStart(2, '0')}-15 daily182 日期必须全部唯一无重复`);
}

// =========================================================================
// 闰年与跨年边界校验（2028-03-01 / 2027-01-01 / 2026-12-31）
for (const edge of [
	new Date(2028, 2, 1, 12, 0, 0, 0).getTime(),
	new Date(2027, 0, 1, 0, 30, 0, 0).getTime(),
	new Date(2026, 11, 31, 23, 30, 0, 0).getTime()
]) {
	assert.equal(hostMod.buildDaily182(edge).size, 182, '闰年/跨年边界 buildDaily182 必须为 182 天');
	assert.equal(hostMod.buildDaily365(edge).size, 365, '闰年/跨年边界 buildDaily365 必须为 365 天');
}

// DSH v2 内嵌流解析单元测试（ev.data.stream: reasoning-chunks / text-chunks / chunk）
{
	const t0 = 1760000000000;
	const st = hostMod.extractStreamTiming([
		{ type: 'chunk', time: t0 + 1800, chunk: { type: 'block-start' } },
		{ type: 'reasoning-chunks', time0: t0 + 2000, index: 0, dt: [500, 500, 1000], chunks: ['思考1', '思考2', '思考3', '思考4'] },
		{ type: 'text-chunks', time0: t0 + 4500, index: 1, dt: [1000, 1500], chunks: ['正文内容A', '正文内容B', '正文内容C'] }
	]);
	assert.equal(st.blockStartTs, t0 + 1800, '应提取 block-start 时间戳');
	assert.equal(st.firstTokenTs, t0 + 2000, '应提取首个 token 时间戳 time0');
	assert.equal(st.lastChunkTs, t0 + 7000, '应按 time0 + sum(dt) 精确计算末分片时间');
	assert.equal(st.streamSpanMs, 5000, '流式跨度应为 5000ms');
	assert.ok(st.reasoningChars > 0 && st.contentChars > 0, '应统计思考链与正文字符长度');
}

// P1-6: extractContextWindowFromEvent 拒绝 limit/window/capacity 等通用名
// =========================================================================
assert.equal(hostMod.extractContextWindowFromEvent({ data: { limit: 50000 } }), 0, '通用字段 limit 不得被当成上下文窗口');
assert.equal(hostMod.extractContextWindowFromEvent({ data: { window: 32000, capacity: 64000 } }), 0, '通用字段 window/capacity 不得被当成上下文窗口');
assert.equal(hostMod.extractContextWindowFromEvent({ data: { contextWindow: 1000000 } }), 1000000);
assert.equal(hostMod.extractContextWindowFromEvent({ data: { maxContextTokens: 200000 } }), 200000);
assert.equal(hostMod.extractContextWindowFromEvent({ data: { maxInputTokens: 128000 } }), 128000);
assert.equal(hostMod.extractContextWindowFromEvent({ data: { context: { contextLength: 256000 } } }), 256000);

// =========================================================================
// P1-7: isNewerVersion 完整 SemVer 2.0.0 预发布比较
// =========================================================================
assert.equal(hostMod.isNewerVersion('0.1.7', '0.1.7-rc.2'), true, '正式版 0.1.7 应高于预发布 0.1.7-rc.2');
assert.equal(hostMod.isNewerVersion('0.1.7-rc.2', '0.1.7'), false, '预发布 0.1.7-rc.2 不应高于正式版 0.1.7');
assert.equal(hostMod.isNewerVersion('0.1.7-rc.2', '0.1.7-rc.1'), true, '0.1.7-rc.2 应高于 0.1.7-rc.1');
assert.equal(hostMod.isNewerVersion('0.1.7-rc.10', '0.1.7-rc.2'), true, '数字预发布段应按数值比较（10 > 2）');
assert.equal(hostMod.isNewerVersion('0.1.8-rc.1', '0.1.7'), true, '更高补丁版本的预发布应高于旧正式版');
assert.equal(hostMod.isNewerVersion('0.1.7', '0.1.7'), false);

// =========================================================================
// P1-9: readAllTitles 分批拉取超过 60 个会话标题（100 个会话全部命中）
// =========================================================================
const hundredIds = Array.from({ length: 100 }, (_, i) => `sess-bulk-${i + 1}`);
let titleBatchCalls = 0;
const titleMap100 = await hostMod.readAllTitles({
	readTitleSnapshots: async (batch) => {
		titleBatchCalls += 1;
		assert.ok(batch.length <= 60, '单批查询应不超过 60 条');
		return batch.map((id) => ({ id, title: `真实标题-${id}` }));
	}
}, hundredIds);
assert.equal(titleBatchCalls, 2, '100 个会话应分 2 批拉取标题');
assert.equal(titleMap100.size, 100, '100 个会话标题应全部拉齐');
assert.equal(titleMap100.get('sess-bulk-100'), '真实标题-sess-bulk-100');

// =========================================================================
// P2-17: readBody 超过 64KB 时立即 destroy 请求并 reject
// =========================================================================
{
	const fakeReq = new EventEmitter();
	let destroyed = false;
	fakeReq.destroy = () => { destroyed = true; };
	const p = hostMod.readBody(fakeReq);
	fakeReq.emit('data', Buffer.alloc(40000, 'a'));
	fakeReq.emit('data', Buffer.alloc(40000, 'b'));
	await assert.rejects(p, /payload too large/);
	assert.equal(destroyed, true, 'readBody 超限时必须调用 req.destroy() 防止悬挂连接');
}

// =========================================================================
// 宿主路由集成测试：P0-2 / P0-3 / P1-5 / P2-10 / P2-11 / P2-12 / 流式 vs E2E 速度
// =========================================================================
const routes = new Map();
const hostDisposers = [];
const eventHandlers = [];
const streamHandlers = [];
let openCalls = 0;
let rejectReason = null;
const now = Date.now();

const liveSessions = [
	{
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
	},
	// DSH v2 真实格式会话：turn/start -> step/start -> assistant/message（内嵌 stream，无顶层 assistant/delta）
	{
		id: 'sess-dsh-v2',
		seq: 4,
		header: { id: 'sess-dsh-v2', title: 'DSH v2 实机格式', createdAt: now - 60000 },
		snapshotEvents: () => [{
			type: 'turn/start',
			time: now - 30000,
			data: { turn: 2 }
		}, {
			type: 'step/start',
			time: now - 29500,
			data: { turn: 2, step: 1 }
		}, {
			type: 'user/message',
			time: now - 29400,
			data: { message: { source: { kind: 'user' } } }
		}, {
			type: 'assistant/message',
			time: now - 10000,
			data: {
				turn: 2,
				step: 1,
				message: {
					source: { provider: 'deepseek', model: 'DeepSeek-V4.1-Flash' },
					content: [
						{ type: 'reasoning', reasoning: '先分析一下问题的根因'.repeat(10) },
						{ type: 'text', text: '最终给出的解决方案如下'.repeat(10) }
					]
				},
				stream: [
					{ type: 'reasoning-chunks', time0: now - 24500, index: 0, dt: [2000, 3000], chunks: ['a', 'b', 'c'] },
					{ type: 'text-chunks', time0: now - 19000, index: 1, dt: [4000, 5000], chunks: ['d', 'e', 'f'] }
				],
				usage: { inputTokens: 8000, cacheReadTokens: 12000, cacheWriteTokens: 0, outputTokens: 2900 }
			}
		}]
	},
	// v0.1.9/0.1.10 关键回归：多步轮次（2 个已结算步骤共输出 2400 tok，随后第 3 步刚开始流式吐字）
	{
		id: 'sess-multistep',
		seq: 6,
		header: { id: 'sess-multistep', title: '多步轮次防虚高测试', createdAt: now - 50000 },
		_snapCalls: 0,
		snapshotEvents() { this._snapCalls += 1; return [{
			type: 'turn/start',
			time: now - 20000,
			data: { turn: 1 }
		}, {
			type: 'step/start',
			time: now - 19500,
			data: { turn: 1, step: 1 }
		}, {
			type: 'assistant/message',
			time: now - 12000,
			data: {
				turn: 1, step: 1,
				message: { source: { provider: 'deepseek', model: 'DeepSeek-V4.1-Flash' } },
				stream: [{ type: 'text-chunks', time0: now - 18000, index: 0, dt: [3000, 3000], texts: ['a', 'b', 'c'] }],
				usage: { inputTokens: 1000, cacheReadTokens: 99000, cacheWriteTokens: 0, outputTokens: 1200 }
			}
		}, {
			type: 'step/start',
			time: now - 11000,
			data: { turn: 1, step: 2 }
		}, {
			type: 'assistant/message',
			time: now - 4000,
			data: {
				turn: 1, step: 2,
				message: { source: { provider: 'deepseek', model: 'DeepSeek-V4.1-Flash' } },
				stream: [{ type: 'text-chunks', time0: now - 10000, index: 0, dt: [3000, 3000], texts: ['d', 'e', 'f'] }],
				usage: { inputTokens: 500, cacheReadTokens: 99500, cacheWriteTokens: 0, outputTokens: 1200 }
			}
		}]; }
	},
	// 思考链回退回归：content 仅保留 text 块，但 stream 含 reasoning-chunks(300) + text-chunks(700)，期望 30%
	{
		id: 'sess-stream-reason-fallback',
		seq: 7,
		header: { id: 'sess-stream-reason-fallback', title: '思考链流回退测试', createdAt: now - 45000 },
		snapshotEvents: () => [{
			type: 'turn/start',
			time: now - 15000,
			data: { turn: 1 }
		}, {
			type: 'step/start',
			time: now - 14500,
			data: { turn: 1, step: 1 }
		}, {
			type: 'assistant/message',
			time: now - 5000,
			data: {
				turn: 1, step: 1,
				message: {
					source: { provider: 'deepseek', model: 'DeepSeek-V4.1-Flash' },
					content: [{ type: 'text', text: '仅保留压缩后的正文块' }]
				},
				stream: [
					{ type: 'reasoning-chunks', time0: now - 13000, index: 0, dt: [1000], chunks: ['r'.repeat(300)] },
					{ type: 'text-chunks', time0: now - 11000, index: 1, dt: [2000], chunks: ['t'.repeat(700)] }
				],
				usage: { inputTokens: 500, cacheReadTokens: 4500, cacheWriteTokens: 0, outputTokens: 350 }
			}
		}]
	},
	// DSH v2 中断/失败尝试会话：仅有 assistant/attempt（含 stream，无 usage）
	{
		id: 'sess-attempt-only',
		seq: 3,
		header: { id: 'sess-attempt-only', title: '中断流测试', createdAt: now - 40000 },
		snapshotEvents: () => [{
			type: 'turn/start',
			time: now - 12000,
			data: { turn: 1 }
		}, {
			type: 'step/start',
			time: now - 11000,
			data: { turn: 1, step: 1 }
		}, {
			type: 'assistant/attempt',
			time: now - 5000,
			data: {
				turn: 1,
				step: 1,
				stream: [
					{ type: 'text-chunks', time0: now - 9000, index: 0, dt: [1500, 2500], texts: ['部分', '中断', '输出'] }
				]
			}
		}]
	},
	// P0-2: 新建会话刚发问、尚未产生任何 usage
	{
		id: 'sess-brand-new',
		seq: 1,
		header: { id: 'sess-brand-new', title: '新建对话', createdAt: now - 1000 },
		snapshotEvents: () => [{
			type: 'user/message',
			time: now - 500,
			data: { text: '你好' }
		}]
	},
	// 仅有 user/message + assistant/message（无 delta / 无 TTFT）：验证不会把端到端速度冒充为流式速度
	{
		id: 'sess-no-ttft',
		seq: 2,
		header: { id: 'sess-no-ttft', title: '无流式时间戳', createdAt: now - 20000 },
		snapshotEvents: () => [{
			type: 'user/message',
			time: now - 10000,
			data: { text: 'hi' }
		}, {
			type: 'assistant/message',
			time: now - 5000,
			data: {
				message: { source: { provider: 'deepseek', model: 'deepseek-chat' } },
				usage: { inputTokens: 1000, cacheReadTokens: 0, outputTokens: 500 }
			}
		}]
	}
];

const mockWebCtx = {
	logger: { warn: () => {} },
	get: () => null,
	on: (evt, fn) => { if (evt === 'session/event') eventHandlers.push(fn); if (evt === 'agent/assistant-stream') streamHandlers.push(fn); },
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
	sessions: { list: () => liveSessions },
	sessionPersistence: {
		list: async () => [
			{
				header: { id: 'sess-disk-1', title: '子代理', parentSession: 'sess-live-1', createdAt: now - 2 * 86400000 },
				revision: 'rev-42'
			},
			// 300 天前的历史记录：属于「一年（365天）」窗口，不属于「半年（182天）」窗口
			{
				header: { id: 'sess-old-300d', title: '300天前旧会话', createdAt: now - 300 * 86400000 },
				revision: 'rev-old-300'
			},
			// P1-5: 400 天前的历史记录（200 万 token）：超出一年窗口，必须同时被 daily365 与 slices 排除
			{
				header: { id: 'sess-old-400d', title: '400天前超窗会话', createdAt: now - 400 * 86400000, updatedAt: now - 400 * 86400000 },
				revision: 'rev-old-400'
			}
		],
		open: async (id) => {
			openCalls += 1;
			if (id === 'sess-old-300d') {
				return {
					read: async () => ({
						events: [{
							type: 'assistant/message',
							time: now - 300 * 86400000,
							data: {
								message: { source: { provider: 'deepseek', model: 'deepseek-chat' } },
								usage: { inputTokens: 1000000, cacheReadTokens: 0, outputTokens: 50000 }
							}
						}]
					}),
					close: async () => {}
				};
			}
			if (id === 'sess-old-400d') {
				return {
					read: async () => ({
						events: [{
							type: 'assistant/message',
							time: now - 400 * 86400000,
							data: {
								message: { source: { provider: 'deepseek', model: 'deepseek-chat' } },
								usage: { inputTokens: 2000000, cacheReadTokens: 0, outputTokens: 100000 }
							}
						}]
					}),
					close: async () => {}
				};
			}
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

const mockConnCtx = {
	connection: { requestRejection: () => rejectReason },
	effect: (fn) => {
		const d = fn();
		if (typeof d === 'function') hostDisposers.push(d);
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
		if (deps.includes('connection')) cb(strictProxy(deps, mockConnCtx));
		if (deps.includes('webServer')) cb(strictProxy(deps, mockWebCtx));
	}
});

const invokeReq = async (path, { method = 'GET', headers = {}, url = path, bodyStr = null } = {}) => {
	let status = 0, resHeaders = {}, body = '';
	const req = new EventEmitter();
	req.method = method;
	req.headers = headers;
	req.url = url;
	req.destroy = () => {};
	const handlerPromise = routes.get(path)(req, {
		writeHead: (s, h) => { status = s; resHeaders = h || {}; },
		end: (b) => { body = b || ''; }
	});
	if (bodyStr !== null) {
		req.emit('data', Buffer.from(bodyStr, 'utf8'));
		req.emit('end');
	}
	await handlerPromise;
	return { status, headers: resHeaders, text: body, json: body ? JSON.parse(body) : null };
};

// 启动时应自动清理崩溃残留的 .tmp.* 垃圾文件
assert.equal(existsSync(staleTmpFile), false, '启动加载磁盘预聚合缓存时应自动清理残留 .tmp.* 文件');

// 并发请求合并 + P1-5 + P2-11 + P2-12 校验
const [res1, res2] = await Promise.all([invokeReq('/netease-red/stats'), invokeReq('/netease-red/stats')]);
assert.equal(res1.status, 200);
assert.equal(res2.status, 200);
assert.equal(openCalls, 2, '超 366 天旧会话应直接跳过不读盘，仅 open 2 个有效磁盘会话');
assert.equal(res1.json.daily182.length, 182, '应返回近 26 周（182 天）贡献网格数据');

// P1-5: daily365 与 slices 严格一致（包含 300 天前、排除 400 天前）；daily182 严格排除 300 天前
assert.equal(res1.json.daily365.length, 365, '应返回近一年（365 天）贡献网格数据');
const sumDaily182 = res1.json.daily182.reduce((a, d) => a + d.totalTokens, 0);
const sumDaily365 = res1.json.daily365.reduce((a, d) => a + d.totalTokens, 0);
const sumSlicesTotal = res1.json.slices.reduce((a, s) => a + s.uncached + s.cacheRead + s.cacheWrite + s.output, 0);
const daily182Dates = new Set(res1.json.daily182.map((d) => d.date));
const sumSlices182 = res1.json.slices.filter((s) => daily182Dates.has(s.date)).reduce((a, s) => a + s.uncached + s.cacheRead + s.cacheWrite + s.output, 0);
assert.equal(sumSlicesTotal, sumDaily365, 'P1-5: slices 与 daily365（一年）总 Token 口径必须严格一致');
assert.equal(sumSlices182, sumDaily182, 'P1-5: 半年窗口内 slices 与 daily182 总 Token 口径必须严格一致');
assert.ok(sumDaily182 < 500000, '半年窗口必须排除 300 天前的 105 万 token 记录');
assert.ok(sumDaily365 >= 1050000 && sumDaily365 < 2000000, '一年窗口应包含 300 天前的 105 万记录并排除 400 天前的 210 万记录');

// P2-11 & P2-12: 移除冗余 sessionsById / topSessions / today
assert.equal(res1.json.sessionsById, undefined, 'P2-11: /stats 不再下发冗余 sessionsById');
assert.equal(res1.json.topSessions, undefined, 'P2-12: /stats 不再下发客户端零引用的 topSessions');
assert.equal(res1.json.today, undefined, 'P2-12: /stats 不再下发客户端零引用的 today');
assert.equal(res1.json.meta.mainSessionCount, 6);
assert.equal(res1.json.meta.subagentSessionCount, 1);

// ETag 304 校验
const res304 = await invokeReq('/netease-red/stats', { headers: { 'if-none-match': res1.headers.etag } });
assert.equal(res304.status, 304);

// P0-2 & 流式 vs 端到端速度区分：/netease-red/live 按 sessionId 精确查询
const live1 = await invokeReq('/netease-red/live', { headers: { 'x-ncm-session-id': 'sess-live-1' } });
assert.equal(live1.status, 200);
assert.ok(live1.text.length < 1000, 'P2-11: /netease-red/live 轻量响应应小于 1KB');
assert.equal(live1.json.session.id, 'sess-live-1');
assert.equal(live1.json.session.contextLimit, 1000000);
const tel1 = live1.json.session.telemetry;
assert.equal(tel1.ttftMs, 7000, '应精确计算出 TTFT 7000ms');
assert.equal(tel1.streamMs, 16000, '流式耗时应为 16000ms');
assert.equal(tel1.totalMs, 23000, '总耗时应为 23000ms');
assert.ok(tel1.streamTokPerSec > tel1.e2eTokPerSec, '有 TTFT 时流式速度必须严格大于端到端速度');
assert.equal(tel1.reasoningPercent, 45);
assert.equal(tel1.contentPercent, 55);

// 验证无 TTFT 时，不会把端到端速度冒充为流式速度
const liveNoTtft = await invokeReq('/netease-red/live', { headers: { 'x-ncm-session-id': 'sess-no-ttft' } });
assert.equal(liveNoTtft.status, 200);
assert.equal(liveNoTtft.json.session.telemetry.streamTokPerSec, 0, '无明确流式耗时数据时 streamTokPerSec 应为 0（显示 —），而非冒充端到端速度');
assert.ok(liveNoTtft.json.session.telemetry.e2eTokPerSec > 0, '端到端速度仍应正常计算');

// DSH v2 真实格式集成校验：无顶层 delta 时，从 ev.data.stream 精确算出 TTFT / 流式耗时 / 流式速度 / 思考链比例
const liveV2 = await invokeReq('/netease-red/live', { headers: { 'x-ncm-session-id': 'sess-dsh-v2' } });
assert.equal(liveV2.status, 200);
const telV2 = liveV2.json.session.telemetry;
assert.equal(telV2.turnIndex, 2, '应识别 turn/start 中的 turn=2');
assert.equal(telV2.ttftMs, 5000, 'DSH v2 应从 step/start -> stream.time0 精确算出 TTFT=5000ms');
assert.equal(telV2.streamMs, 14500, 'DSH v2 应从 stream.time0 -> settled time 精确算出 streamMs=14500ms');
assert.ok(telV2.streamTokPerSec > telV2.e2eTokPerSec && telV2.streamTokPerSec > 0, 'DSH v2 流式速度应大于端到端速度且非零');
assert.equal(telV2.hasReasoningBreakdown, true, '应从 reasoning/text 内容块算出思考链比例');
assert.ok(telV2.reasoningPercent > 0 && telV2.contentPercent > 0, '思考链与正文比例均应大于 0');

// 验证 DSH v2 assistant/attempt（无 usage）也能产出真实 telemetry
const liveAttempt = await invokeReq('/netease-red/live', { headers: { 'x-ncm-session-id': 'sess-attempt-only' } });
assert.equal(liveAttempt.status, 200);
assert.ok(liveAttempt.json.session.telemetry !== null, 'assistant/attempt 场景下 telemetry 不得为 null');
assert.equal(liveAttempt.json.session.telemetry.ttftMs, 2000, 'assistant/attempt 应精确算出 TTFT=2000ms');
assert.equal(liveAttempt.json.session.telemetry.streamMs, 4000, 'assistant/attempt 应精确算出 streamMs=4000ms');

// v0.1.9/0.1.10 关键回归：多步轮次 turn/step 计时分离，杜绝 9787 / 19200 tok/s 虚高
{
	const msSess = { id: 'sess-multistep', header: { id: 'sess-multistep' } };
	for (const h of eventHandlers) {
		h(msSess, { type: 'turn/start', time: now - 20000, data: { turn: 1 } });
		h(msSess, { type: 'step/start', time: now - 1000, data: { turn: 1, step: 3 } });
	}
	for (const sh of streamHandlers) {
		sh({ frame: { type: 'start', attemptId: 'sess-multistep:3', revision: 1, turn: 1, step: 3, time: now - 900 } });
		sh({ frame: { type: 'chunk', attemptId: 'sess-multistep:3', revision: 1, turn: 1, step: 3, time: now - 500, chunk: { type: 'text-delta', delta: '本步流式输出测试文本大约二十八个字符长度内容' } } });
	}
	const msTarget = liveSessions.find((s) => s.id === 'sess-multistep');
	const beforeSnaps = msTarget._snapCalls;
	const liveMs = await invokeReq('/netease-red/live', { headers: { 'x-ncm-session-id': 'sess-multistep' } });
	for (let k = 0; k < 4; k++) {
		await invokeReq('/netease-red/live', { headers: { 'x-ncm-session-id': 'sess-multistep' } });
	}
	assert.equal(msTarget._snapCalls - beforeSnaps, 1, '方案 A: 流式期间 seq 未变时连续 5 次 /live 只能触发 1 次 snapshotEvents()（O(1) 缓存命中）');
	const telMs = liveMs.json.session.telemetry;
	assert.equal(telMs.streaming, true, '多步第 3 步应处于 streaming=true');
	assert.ok(telMs.e2eTokPerSec > 0 && telMs.e2eTokPerSec < 500, `多步轮次 e2e 不得被 step/start 截断导致虚高（当前 ${telMs.e2eTokPerSec}）`);
	assert.ok(telMs.streamTokPerSec >= 0 && telMs.streamTokPerSec < 500, `单步流式不得混入已结算旧步 token 导致 19200 tok/s 虚高（当前 ${telMs.streamTokPerSec}）`);
	assert.equal(liveMs.json.session.cacheHitPercent, 99.25, '全会话缓存命中率应精确保留 2 位小数（198500/200000 = 99.25%）');
	assert.equal(liveMs.json.session.totalTokens, 202400, '全会话 totalTokens 应精确汇总所有步骤');
	assert.equal(liveMs.json.session.uncachedInputTokens, 1500);
	assert.equal(liveMs.json.session.cacheReadTokens, 198500);
	assert.equal(liveMs.json.session.outputTokens, 2400);
	assert.ok(telMs.sessionAvgTokPerSec > 0 && telMs.sessionAvgTokPerSec < 500, `全会话均速应为合理值（当前 ${telMs.sessionAvgTokPerSec}）`);
	for (const sh of streamHandlers) {
		sh({ frame: { type: 'end', attemptId: 'sess-multistep:3', revision: 1, turn: 1, step: 3, time: now - 100 } });
	}
}

// 思考链回归 ①：content 仅剩 text 块时，streamInfo 回退不被遮蔽，正确算出 30%
{
	const liveFb = await invokeReq('/netease-red/live', { headers: { 'x-ncm-session-id': 'sess-stream-reason-fallback' } });
	assert.equal(liveFb.json.session.telemetry.reasoningPercent, 30, 'content 无 thinking 块时应回退到 streamInfo 算出 30%');
	assert.equal(liveFb.json.session.telemetry.contentPercent, 70);
}

// 思考链回归 ②：流式期间 reasoning-delta + text-delta 实时驱动双色条（不再恒 0%）
{
	for (const sh of streamHandlers) {
		sh({ frame: { type: 'start', attemptId: 'sess-brand-new:reason-live', revision: 1, turn: 1, step: 1, time: now - 3000 } });
		sh({ frame: { type: 'chunk', attemptId: 'sess-brand-new:reason-live', revision: 1, turn: 1, step: 1, time: now - 2000, chunk: { type: 'reasoning-delta', delta: '思'.repeat(60) } } });
		sh({ frame: { type: 'chunk', attemptId: 'sess-brand-new:reason-live', revision: 1, turn: 1, step: 1, time: now - 1000, chunk: { type: 'text-delta', delta: '正'.repeat(40) } } });
	}
	const liveR = await invokeReq('/netease-red/live', { headers: { 'x-ncm-session-id': 'sess-brand-new' } });
	assert.equal(liveR.json.session.telemetry.reasoningPercent, 60, '流式期间思考链比例应实时为 60%（不再恒 0%）');
	assert.equal(liveR.json.session.telemetry.contentPercent, 40);
	assert.equal(liveR.json.session.telemetry.hasReasoningBreakdown, true);
	for (const sh of streamHandlers) {
		sh({ frame: { type: 'end', attemptId: 'sess-brand-new:reason-live', revision: 1, turn: 1, step: 1, time: now - 500 } });
	}
}

// 验证 DSH v2 真实 agent/assistant-stream 签名：{ frame }（无顶层 sessionId，sessionId 位于 frame.attemptId 冒号前，用 frame.type）
for (const sh of streamHandlers) {
	sh({ frame: { type: 'start', attemptId: 'sess-brand-new:1', revision: 1, turn: 1, step: 1, time: now - 3000 } });
	sh({ frame: { type: 'chunk', attemptId: 'sess-brand-new:1', revision: 1, turn: 1, step: 1, time: now - 2000, chunk: { type: 'text-delta', delta: '实时流式输出内容测试片段' } } });
}
const liveAgentStream = await invokeReq('/netease-red/live', { headers: { 'x-ncm-session-id': 'sess-brand-new' } });
assert.equal(liveAgentStream.json.session.telemetry.streaming, true, 'DSH 真实 { frame } 签名下 agent/assistant-stream 应进入 streaming=true');
assert.ok(liveAgentStream.json.session.telemetry.ttftMs >= 900, 'DSH 真实 { frame } 签名下应实时记录 TTFT');
for (const sh of streamHandlers) {
	sh({ frame: { type: 'end', attemptId: 'sess-brand-new:1', revision: 1, turn: 1, step: 1, time: now - 500 } });
}

// 断连/崩溃超时回收校验：超过 60s 无新分片且未收到 end/assistant/message，必须自动结束 streaming 防止 1.5s 死轮询
for (const sh of streamHandlers) {
	sh({ frame: { type: 'start', attemptId: 'sess-brand-new:stale', revision: 1, turn: 1, step: 1, time: now - 125000 } });
	sh({ frame: { type: 'chunk', attemptId: 'sess-brand-new:stale', revision: 1, turn: 1, step: 1, time: now - 120000, chunk: { type: 'text-delta', delta: '断连前的最后一个分片' } } });
}
const liveStale = await invokeReq('/netease-red/live', { headers: { 'x-ncm-session-id': 'sess-brand-new' } });
assert.equal(liveStale.json.session.telemetry, null, '僵尸流超时自动回收后，无已落盘样本的新会话应恢复等待状态');
assert.equal(liveStale.json.session.hasUsage, false, '僵尸流回收后不应继续停留在 streaming=true 触发 1.5s 高频轮询');

// P0-2: 新建会话尚未产生用量时，hasUsage 为 false，绝不串到 sess-live-1
const liveNew = await invokeReq('/netease-red/live', { headers: { 'x-ncm-session-id': 'sess-brand-new' } });
assert.equal(liveNew.status, 200);
assert.equal(liveNew.json.session.id, 'sess-brand-new');
assert.equal(liveNew.json.session.hasUsage, false, 'P0-2: 无 usage 的新会话 hasUsage 应为 false');

// P0-3: 使用 DSH 真实双参签名 (session, event) + assistant/chunk 验证流式状态更新与 ETag 失效
const realSessionObj = { id: 'sess-brand-new', header: { id: 'sess-brand-new' } };
for (const h of eventHandlers) {
	h(realSessionObj, { type: 'turn/start', time: now - 2000, data: { turn: 1 } });
	h(realSessionObj, { type: 'assistant/chunk', time: now - 1000, data: { chunk: { delta: '这是一段流式生成的测试文本内容' } } });
}
const liveStreaming = await invokeReq('/netease-red/live', { headers: { 'x-ncm-session-id': 'sess-brand-new' } });
assert.equal(liveStreaming.json.session.telemetry.streaming, true, 'P0-3: assistant/delta 后应标记 streaming=true');
const resAfterDelta = await invokeReq('/netease-red/stats', { headers: { 'if-none-match': res1.headers.etag } });
assert.equal(resAfterDelta.status, 200, 'P0-3: assistant/delta 必须使 /stats 失效且更新 ETag，不得继续返回 304');
assert.notEqual(resAfterDelta.headers.etag, res1.headers.etag);

// P2-10: 所有 4 个路由均接入 connection.requestRejection 安全围栏
rejectReason = 'unauthorized origin';
for (const ep of ['/netease-red/stats', '/netease-red/live', '/netease-red/update-check', '/netease-red/diag']) {
	const blocked = await invokeReq(ep);
	assert.equal(blocked.status, 403, `P2-10: ${ep} 必须校验 requestRejection 并返回 403`);
}
const blockedCfg = await invokeReq('/netease-red/config', { method: 'POST', bodyStr: '{}' });
assert.equal(blockedCfg.status, 403, 'P2-10: /netease-red/config 必须校验 requestRejection 并返回 403');
rejectReason = null;

// 诊断日志端点校验：返回版本、缓存大小与有界日志数组，不含敏感内容
const diagRes = await invokeReq('/netease-red/diag');
assert.equal(diagRes.status, 200, '/netease-red/diag 应返回 200');
assert.equal(diagRes.json.version, pkg.version);
assert.ok(Array.isArray(diagRes.json.logs) && diagRes.json.logs.length > 0, '/netease-red/diag 应记录启动与聚合诊断日志');
assert.ok(diagRes.json.caches && typeof diagRes.json.caches.liveStreamMapSize === 'number');

// 有界容量回归 ①：liveStreamMap 上限 256 校验（防内存无限增长，能挡住 while(false) 变异）
{
	for (let i = 0; i < 300; i++) {
		for (const sh of streamHandlers) {
			sh({ frame: { type: 'start', attemptId: `sess-cap-${i}:1`, revision: 1, turn: 1, step: 1, time: now - 1000 } });
		}
	}
	await invokeReq('/netease-red/stats');
	const diagAfter300 = await invokeReq('/netease-red/diag');
	assert.ok(diagAfter300.json.caches.liveStreamMapSize <= 256, `liveStreamMap 必须严格受 256 上限约束（当前 ${diagAfter300.json.caches.liveStreamMapSize}）`);
	// 结束后超过 5 分钟的条目应被自动 GC 删除
	for (const sh of streamHandlers) {
		sh({ frame: { type: 'start', attemptId: 'sess-gc-old:1', revision: 1, turn: 1, step: 1, time: now - 400000 } });
		sh({ frame: { type: 'end', attemptId: 'sess-gc-old:1', revision: 1, turn: 1, step: 1, time: now - 399000 } });
	}
	await invokeReq('/netease-red/stats');
	const diagAfterGc = await invokeReq('/netease-red/diag');
	assert.ok(diagAfterGc.json.caches.liveStreamMapSize <= 256);
}

// 有界容量回归 ②：DIAG_LOG_MAX = 200 上限校验（连续写入 230 条日志后严格截断至 200）
{
	for (let i = 0; i < 230; i++) {
		await invokeReq('/netease-red/config', { method: 'POST', bodyStr: JSON.stringify({ autoUpdateCheck: i % 2 === 0 }) });
	}
	const diagAfter230 = await invokeReq('/netease-red/diag');
	assert.equal(diagAfter230.json.logs.length, 200, `诊断环形日志必须严格封顶 200 条（当前 ${diagAfter230.json.logs.length}）`);
}

// P2-17: /netease-red/config 超大请求体返回 413
const hugeCfg = await invokeReq('/netease-red/config', { method: 'POST', bodyStr: 'x'.repeat(70000) });
assert.equal(hugeCfg.status, 413, 'P2-17: /netease-red/config 超过 64KB 应返回 413');

// v0.1.15 路由级断言（卸载前执行）
{
	// 1) /netease-red/stats 返回 hourly (24 小时桶 + peakHour + nightSharePct)
	const v15StatsRes = await invokeReq('/netease-red/stats');
	assert.equal(v15StatsRes.status, 200);
	const v15Stats = v15StatsRes.json;
	assert.ok(v15Stats.hourly && Array.isArray(v15Stats.hourly.tokens) && v15Stats.hourly.tokens.length === 24, 'v0.1.15: /stats 必须返回 24 小时 tokens 分布');
	assert.ok(Array.isArray(v15Stats.hourly.requests) && v15Stats.hourly.requests.length === 24, 'v0.1.15: /stats 必须返回 24 小时 requests 分布');
	assert.ok(typeof v15Stats.hourly.peakHour === 'number' && v15Stats.hourly.peakHour >= 0 && v15Stats.hourly.peakHour < 24, 'v0.1.15: peakHour 必须在 0~23 之间');
	assert.ok(typeof v15Stats.hourly.nightSharePct === 'number', 'v0.1.15: 必须返回 nightSharePct');

	// 2) /netease-red/config 支持 appearance (light/dark/auto) 与 soundEnabled (默认 false)
	assert.equal(v15Stats.config.soundEnabled, false, 'v0.1.15: 完成提示音默认必须关闭');
	assert.equal(v15Stats.config.appearance, 'auto', 'v0.1.16: 外观主题默认必须为跟随宿主 auto');
	const cfgSetRes = await invokeReq('/netease-red/config', {
		method: 'POST',
		bodyStr: JSON.stringify({ appearance: 'dark', soundEnabled: true })
	});
	assert.equal(cfgSetRes.status, 200);
	assert.equal(cfgSetRes.json.config.appearance, 'dark', 'v0.1.15: appearance 应持久化为 dark');
	assert.equal(cfgSetRes.json.config.soundEnabled, true, 'v0.1.15: soundEnabled 应持久化为 true');
	// 非法 appearance 值应被忽略
	const cfgBadRes = await invokeReq('/netease-red/config', {
		method: 'POST',
		bodyStr: JSON.stringify({ appearance: 'neon-invalid' })
	});
	assert.equal(cfgBadRes.json.config.appearance, 'dark', 'v0.1.15: 非法 appearance 不得覆盖原值');
	// 恢复默认配置
	await invokeReq('/netease-red/config', {
		method: 'POST',
		bodyStr: JSON.stringify({ appearance: 'auto', soundEnabled: false })
	});

	// 3) /netease-red/live 返回 activeSessionIds 数组
	const liveCheck = await invokeReq('/netease-red/live', { url: '/netease-red/live?sessionId=s-real-a' });
	assert.equal(liveCheck.status, 200);
	assert.ok(Array.isArray(liveCheck.json.activeSessionIds), 'v0.1.15: /live 必须返回 activeSessionIds 数组');
}

for (const d of hostDisposers) d();
// 防御性校验：webServer 缺失时优雅降级不抛异常
hostMod.apply({ inject: (_deps, cb) => cb({ webServer: null, logger: { warn: () => {} } }) });

// =========================================================================
// 客户端产物静态与运行时断言：P0-2 / P0-4 / P2-11 / P2-12 / P2-13 / P2-14 / P2-15 / P2-16
// =========================================================================
const clientCode = readFileSync(join(root, 'lib/client.js'), 'utf8');
assert.ok(!clientCode.includes('body::before'), '禁止占用 body::before');
assert.ok(!clientCode.includes('[data-row-key]::after'), 'P2-16: 禁止占用 [data-row-key]::after 伪元素');
assert.ok(!clientCode.includes('[data-chat-running]::after'), 'P2-16: 禁止占用 [data-chat-running]::after 伪元素');
assert.ok(!clientCode.includes('ContextRingSvg'), 'P2-12: 已清理死代码 ContextRingSvg');
assert.ok(!clientCode.includes('.ncm-pop-header') && !clientCode.includes('.ncm-pop-grid'), 'P2-12: 已清理 9 条未使用的 .ncm-pop-* CSS');
assert.ok(clientCode.includes('prefers-reduced-motion'), 'P2-15: 应支持 prefers-reduced-motion');
assert.ok(clientCode.includes('ncm-vinyl-spin'), '应包含黑胶旋转动效');
assert.ok(clientCode.includes('ncm-playhead-dot'), '应包含播放器进度圆点样式');
assert.ok(clientCode.includes('data-ncm-hide-st-strip'), '应包含收纳 Token Saver 原生胶囊的 CSS 规则');
assert.ok(clientCode.includes('data-ncm-hide-official-ctx'), '应包含隐藏官方重复上下文环的 CSS 规则');
assert.ok(clientCode.includes('data-ncm-ws-icon="open"') && clientCode.includes('data-ncm-ws-icon="closed"'), '应包含工作区展开/折叠黑胶唱片图标 CSS 规则');
assert.ok(clientCode.includes('--ncm-composer-bezel') && clientCode.includes('#FAFAFB'), '应包含反重力同款灰底与外框渲染样式');
assert.ok(clientCode.includes('data-ncm-play-btn="play"') && clientCode.includes('data-ncm-play-btn="stop"'), '应包含播放/暂停发送键样式');
assert.ok(!clientCode.includes('ncm-top-accent-bar') && clientCode.includes('data-ncm-streaming="1"'), '已彻底移除顶部装饰红条，保留流式频谱与黑胶加速规则');
assert.ok(clientCode.includes('width: 520px') && clientCode.includes('max-width: min(100%, calc(100vw - 24px))'), '底栏胶囊与弹卡应固定 520px 等宽，防止 token 数值变化导致宽度抖动与错位');
assert.ok(clientCode.includes('border-radius: 0 0 14px 14px') && clientCode.includes('justify-content: center') && clientCode.includes(':focus-within) .ncm-capsule-pill'), '底栏胶囊应保持紧凑居中并在聚焦输入时同步变红，42 根频谱条居中发散');
assert.ok(clientCode.includes('%23D4A673'), '折叠态工作区图标应采用与 icon.svg 同款的竖向牛皮纸袋黑胶样式');
assert.ok(clientCode.includes('ncm-tool-pulse') && clientCode.includes('ncm-heart-pop') && clientCode.includes('blockquote'), '应包含工具音轨脉动、乐评引用块与红心点赞动效');
const hostSrcCheck = readFileSync(join(root, 'src/index.js'), 'utf8');
assert.ok(!hostSrcCheck.includes('if (isStreaming && live)'), '已彻底清理 collectSessionSamples 中的流式死代码分支');
assert.ok(clientCode.includes('云村律动术语对照') && clientCode.includes('openPluginSettingsPage') && clientCode.includes('加权律动') && clientCode.includes('总音符'), '律动统计应包含 ? 术语对照卡、⚙ 插件设置跳转与完整音乐词条');
assert.ok(clientCode.includes('正在演奏中 ♪') && clientCode.includes('启用乐队') && clientCode.includes('每日律动日历') && clientCode.includes('按曲目统计'), '应包含正在编曲中、曲目/音质/启用乐队与听歌风律动统计文案');
assert.ok(clientCode.includes('/netease-red/diag') && clientCode.includes('导出日志'), '客户端应包含一键导出诊断日志按钮');
assert.ok(!clientCode.includes('background-size: 200% 3px'), '已移除对话框上沿多余的 3px 红色条形背景');
assert.ok(clientCode.includes('height: 26px') && clientCode.includes('width: 5px'), '42 根律动频谱条应加宽加高至 5px × 26px');
assert.ok(clientCode.includes('ncm-eq-dock') && clientCode.includes('ncm-spectrum-bar') && clientCode.includes('barCount = 42') && clientCode.includes('data-ncm-now-playing="1"') && clientCode.includes('data-ncm-track-hdr="1"'), '应包含跳动条形频谱光条、正在播放呼吸条与代码块音轨栏样式');
assert.ok(!clientCode.includes('contextWindowLimit'), '已移除手动上下文基准设置');

// P2-13: README 同步检查
assert.ok(!readme.includes('右下角迷你遥测胶囊'), 'P2-13: README 不应再写过时的「右下角迷你遥测胶囊」');
assert.ok(!readme.includes('调整上下文基准'), 'P2-13: README 不应再写已删除的「调整上下文基准」');
assert.ok(readme.includes('TTFT') && readme.includes('Token Saver') && readme.includes('黑胶') && readme.includes('音浪律动') && readme.includes('律动统计') && readme.includes('正在演奏中'), 'README 应完整同步 v0.1.11 新增音乐视觉与律动统计功能');
assert.ok(readme.includes('半年 | 一年') && !readme.includes('90天 | 全部'), 'README 时间窗文案应为「半年 | 一年」');
assert.ok(!clientCode.includes('9999'), '客户端时间窗上限应与 182 天口径一致，不再使用 9999');

// =========================================================================
// P2-18: README 中出现的本地脚本引用必须真实存在，已废弃脚本不得再被提及
// 历史：已 5 次出现「删了脚本但 README 仍教用户执行」的断链，本条用于永久防回归。
// 若此处被删除或跳过，断链会再次静默上线，请勿移除。
// =========================================================================
{
	// 1) README 里任何 .ps1 / .bat / .cmd 文件名，若指向包内本地文件则必须存在
	const scriptRefs = [...readme.matchAll(/([\w\u4e00-\u9fa5.-]+\.(?:ps1|bat|cmd))/g)].map((m) => m[1]);
	for (const name of new Set(scriptRefs)) {
		assert.ok(
			existsSync(join(root, name)),
			`P2-18: README 引用的 .\\${name} 必须真实存在于仓库根目录（否则用户照做会报「找不到文件」）`
		);
	}
	// 2) 已永久移除的脚本不得以任何形式出现在 README
	for (const gone of ['install-win11.ps1', 'push-to-github.ps1', '一键推送到GitHub.bat']) {
		assert.ok(!readme.includes(gone), `P2-18: ${gone} 已永久移除，README 不得再提及`);
	}
	// 3) 这三种已移除的脚本也不得回到 package.json 的 files 字段
	const filesField = Array.isArray(pkg.files) ? pkg.files : [];
	for (const gone of ['install-win11.ps1', 'push-to-github.ps1', '一键推送到GitHub.bat']) {
		assert.ok(!filesField.includes(gone), `P2-18: package.json files 不得再包含已移除的 ${gone}`);
	}
	// 4) files 字段里列出的每一项都必须真实存在
	for (const entry of filesField) {
		assert.ok(existsSync(join(root, entry)), `P2-18: package.json files 中的 ${entry} 必须真实存在`);
	}
}


// 客户端沙箱运行时测试（含 P0-4 隐藏胶囊逻辑 + P2-14 英文全覆盖 + P0-2 等待首次用量）
let loadedModule = null;
const rootAttrs = new Map();
let localStorageWrites = 0;
const sandbox = {
	window: { __ModuleLoader__: { load: (entry) => { loadedModule = entry; } }, addEventListener: () => {}, removeEventListener: () => {} },
	document: {
		visibilityState: 'visible',
		documentElement: {
			setAttribute: (k, v) => rootAttrs.set(k, v),
			removeAttribute: (k) => rootAttrs.delete(k)
		},
		head: { appendChild: () => {} },
		body: { appendChild: () => {} },
		createElement: () => ({ dataset: {}, style: {}, setAttribute: () => {}, appendChild: () => {}, remove: () => {} }),
		addEventListener: () => {}, removeEventListener: () => {}
	},
	localStorage: {
		getItem: () => JSON.stringify(res1.json),
		setItem: () => { localStorageWrites += 1; }
	},
	fetch: async (url) => {
		if (String(url).includes('/netease-red/live')) {
			return { ok: true, status: 200, headers: { get: () => '' }, json: async () => live1.json };
		}
		return { ok: true, status: 200, headers: { get: () => res1.headers.etag }, json: async () => res1.json };
	},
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
const registeredLocales = {};
const mockClientCtx = {
	theme: { overrideTokens: () => () => {} },
	locale: {
		register: (lang, dict) => { registeredLocales[lang] = dict; return () => {}; },
		bind: () => (k) => k
	},
	slots: (() => {
		let activeInjectSlot = null;
		return {
			inject: (slotName, fn) => {
				activeInjectSlot = slotName;
				try { return fn(); } finally { activeInjectSlot = null; }
			},
			register: (meta, comp) => {
				if (activeInjectSlot !== null) {
					assert.equal(meta.name, activeInjectSlot, `slots.inject('${activeInjectSlot}') 内部注册的 slot.name 必须匹配`);
				}
				registeredSlots.set(meta.name, { meta, comp });
				return () => {};
			}
		};
	})(),
	inject: (_deps, cb) => cb(mockClientCtx),
	effect: (fn) => fn()
};
clientExports.apply(mockClientCtx);

// P2-14: 中英双语字典完整覆盖弹卡所有文案
const nsLocale = registeredLocales['netease-red-theme'] || {};
const zhDict = nsLocale.zh;
const enDict = nsLocale.en;
assert.ok(zhDict && enDict, '应同时注册 zh-CN 与 en-US 语言包');
assert.equal(zhDict.nav, '律动统计', '设置侧栏入口名应为「律动统计」');
assert.equal(zhDict.title, '律动统计', '看板标题应为「律动统计」');
assert.equal(enDict.nav, 'Rhythm Stats', '英文入口名应为 Rhythm Stats');
assert.equal(zhDict.wHalfYear, '半年', '中文第 5 时间窗标签应为「半年」');
assert.equal(zhDict.wYear, '一年', '中文第 6 时间窗标签应为「一年」');
assert.equal(enDict.wHalfYear, '6m', '英文第 5 时间窗标签应为「6m」');
assert.equal(enDict.wYear, '1y', '英文第 6 时间窗标签应为「1y」');
for (const key of ['popCurrentTurn', 'popSpeed', 'popStreamSpeed', 'popE2eSpeed', 'popLatency', 'popNetDelta', 'popOutputRatio', 'popReasoning', 'popContent', 'popSaverEngine', 'popSessionTotal', 'pillWaiting']) {
	assert.ok(zhDict[key], `LOCALE_ZH 缺少 ${key}`);
	assert.ok(enDict[key], `LOCALE_EN 缺少 ${key}`);
	assert.ok(!/[\u4e00-\u9fa5]/.test(enDict[key]), `P2-14: LOCALE_EN.${key} 不应包含硬编码中文`);
}
// 英文双语全量字典校验：中英键集合严格一致且 LOCALE_EN 零中文字符
assert.deepEqual(Object.keys(enDict).sort(), Object.keys(zhDict).sort(), 'LOCALE_EN 与 LOCALE_ZH 的词条键集合必须严格一致');
for (const [k, v] of Object.entries(enDict)) {
	assert.ok(typeof v === 'string' && v.length > 0, `LOCALE_EN.${k} 不应为空`);
	assert.ok(!/[\u4e00-\u9fa5]/.test(v), `LOCALE_EN.${k} 存在残留中文: ${v}`);
}

// 看板渲染
assert.equal(registeredSlots.has('settings.section'), false, '不再占用设置页侧栏，应迁移至左侧全局面板列表');
assert.ok(registeredSlots.has('sidebar.panellist'), '应注册到 sidebar.panellist（新会话下方插件栏）');
assert.equal(registeredSlots.get('sidebar.panellist').meta.id, 'netease-red-rhythm');
assert.ok(registeredSlots.has('main'), '应注册到 main 面板槽位');
assert.equal(registeredSlots.get('main').meta.key, 'netease-red-rhythm');
assert.ok(registeredSlots.has('plugins.bundle.config'), '应注册插件详情页配置卡 plugins.bundle.config');
assert.equal(registeredSlots.get('plugins.bundle.config').meta.key, 'dsh-theme-netease-red');
const iconTree = JSON.stringify(registeredSlots.get('sidebar.panellist').comp({ size: 16, active: true }));
assert.ok(iconTree.includes('"type":"svg"'), '侧栏律动统计图标应渲染黑胶 SVG');
const bundleCfgTree = JSON.stringify(registeredSlots.get('plugins.bundle.config').comp({ t: (k) => zhDict[k] || k }));
assert.ok(bundleCfgTree.includes('启用律动统计') && bundleCfgTree.includes('导出日志') && bundleCfgTree.includes('版本检测与快捷更新') && bundleCfgTree.includes('复制桌面更新链接'), '插件详情页配置卡应包含开关、快捷更新与导出日志');
const settingsTree = JSON.stringify(registeredSlots.get('main').comp({ t: (k) => zhDict[k] || k }));
assert.ok(settingsTree.includes('DeepSeek-V4.1-Flash'), '横向模型条应渲染 DeepSeek-V4.1-Flash');
assert.ok(settingsTree.includes('"type":"svg"'), '26 周贡献网格 SVG 应成功渲染');
for (const zhFrag of ['次演奏', '新谱 ', '复用 ', '输出 ', '主专辑', '当前连续创作', '窗口内日均律动', '"少"', '"多"']) {
	assert.ok(settingsTree.includes(zhFrag), `中文看板展示应完整保留「${zhFrag}」`);
}

// 英文界面全量渲染零中文泄漏校验（看板 + 插件配置卡）
const settingsTreeEn = JSON.stringify(registeredSlots.get('main').comp({ t: (k) => enDict[k] || k }));
assert.ok(settingsTreeEn.includes('DeepSeek-V4.1-Flash'), '英文看板应正常渲染模型数据');
assert.ok(!/[\u4e00-\u9fa5]/.test(settingsTreeEn), '英文环境下律动统计看板不得包含任何残留硬编码中文');
const bundleCfgTreeEn = JSON.stringify(registeredSlots.get('plugins.bundle.config').comp({ t: (k) => enDict[k] || k }));
assert.ok(bundleCfgTreeEn.includes('Enable Rhythm Stats') && !/[\u4e00-\u9fa5]/.test(bundleCfgTreeEn), '英文环境下插件详情页配置卡不得包含任何残留硬编码中文');

// P0-2: 新会话无数据时，底栏胶囊应显示「等待首次用量」且绝不回退到旧会话
const dockWaitingZh = JSON.stringify(registeredSlots.get('conversation.composer.dock').comp({
	sessionId: 'sess-brand-new',
	t: (k) => zhDict[k] || k
}));
assert.ok(dockWaitingZh.includes('ncm-capsule-pill'));
assert.ok(dockWaitingZh.includes('等待首次用量'), 'P0-2: 找不到当前会话用量时应显示「等待首次用量」');

// P2-14: 英文环境下底栏胶囊应渲染英文「Waiting for usage」，零硬编码中文
const dockWaitingEn = JSON.stringify(registeredSlots.get('conversation.composer.dock').comp({
	sessionId: 'sess-brand-new',
	t: (k) => enDict[k] || k
}));
assert.ok(dockWaitingEn.includes(enDict.pillWaiting), 'P2-14: 英文环境底栏胶囊应使用 LOCALE_EN');
assert.ok(!/[\u4e00-\u9fa5]/.test(dockWaitingEn), 'P2-14: 英文环境底栏胶囊不得包含硬编码中文');

// P0-4: 验证「隐藏胶囊」时自动释放 data-ncm-hide-st-strip，不让两个胶囊同时消失
{
	let loadedMod2 = null;
	const rootAttrs2 = new Map([['data-ncm-hide-st-strip', '1']]);
	const sb2 = {
		...sandbox,
		window: { __ModuleLoader__: { load: (entry) => { loadedMod2 = entry; } }, addEventListener: () => {}, removeEventListener: () => {} },
		document: {
			...sandbox.document,
			documentElement: {
				setAttribute: (k, v) => rootAttrs2.set(k, v),
				removeAttribute: (k) => rootAttrs2.delete(k)
			}
		},
		localStorage: {
			getItem: () => JSON.stringify({
				...res1.json,
				config: { statsEnabled: true, capsuleEnabled: false, autoUpdateCheck: true, mergeSaveTokenPill: true }
			}),
			setItem: () => {}
		}
	};
	vm.runInNewContext(clientCode, sb2);
	const exports2 = loadedMod2.factory(() => reactMock);
	const slots2 = new Map();
	const ctx2 = {
		theme: { overrideTokens: () => () => {} },
		locale: { register: () => () => {}, bind: () => (k) => k },
		slots: {
			inject: (_name, fn) => fn(),
			register: (meta, comp) => { slots2.set(meta.name, { meta, comp }); return () => {}; }
		},
		inject: (_deps, cb) => cb(ctx2),
		effect: (fn) => fn()
	};
	exports2.apply(ctx2);
	const hiddenDock = slots2.get('conversation.composer.dock').comp({ sessionId: 'sess-live-1', t: (k) => k });
	assert.equal(hiddenDock, null, 'capsuleEnabled=false 时本插件胶囊应隐藏');
	assert.equal(rootAttrs2.has('data-ncm-hide-st-strip'), false, 'P0-4: 隐藏本插件胶囊时必须释放 data-ncm-hide-st-strip，恢复 save-token 原生胶囊');
	assert.equal(rootAttrs2.has('data-ncm-hide-official-ctx'), false, '隐藏本插件胶囊时必须同步释放 data-ncm-hide-official-ctx，恢复官方上下文占用环');
}

// 清理与模块化校验：全部 6 个拆分后的客户端源码与宿主源码不含死代码 ContextRingSvg 与散落硬编码版本号
const clientSrcFiles = [
	'src/client/theme.js',
	'src/client/locale.js',
	'src/client/dom-enhancer.js',
	'src/client/telemetry-pill.js',
	'src/client/plugin-config-card.js',
	'src/client/stats-ui.js'
];
for (const rel of clientSrcFiles) {
	const src = readFileSync(join(root, rel), 'utf8');
	assert.ok(!src.includes('ContextRingSvg'), `${rel} 中不应残留死代码 ContextRingSvg 名称`);
	assert.ok(!src.includes(`'${pkg.version}'`) && !src.includes(`"${pkg.version}"`), `${rel} 不应硬编码版本号，应通过 PLUGIN_VERSION 构建期注入`);
}
assert.ok(!hostSrcCheck.includes(`'${pkg.version}'`) && !hostSrcCheck.includes(`"${pkg.version}"`), 'src/index.js 不应硬编码版本号，应通过 __PLUGIN_VERSION__ 构建期注入');
assert.ok(!existsSync(join(root, 'dsh-theme-netease-red-0.1.16.tgz')), '根目录不应残留旧版 .tgz 打包产物');

// =========================================================================
// P0 回归测试：真实有状态 React Hooks 运行时验证流式期间绝不触发渲染/请求死循环
// 同时校验旧版 localStorage v2 缓存键自动清理 + 间隔从 6000ms 动态切换至 1500ms
// =========================================================================
{
	let loadedModLoop = null;
	const removedKeys = [];
	const intervals = [];
	let fetchLiveCount = 0;
	let renders = 0;
	let effectRuns = 0;

	const sbLoop = {
		window: { __ModuleLoader__: { load: (entry) => { loadedModLoop = entry; } }, addEventListener: () => {}, removeEventListener: () => {} },
		document: {
			visibilityState: 'visible',
			documentElement: { setAttribute: () => {}, removeAttribute: () => {} },
			head: { appendChild: () => {} },
			body: { appendChild: () => {} },
			createElement: () => ({ dataset: {}, style: {}, setAttribute: () => {}, appendChild: () => {}, remove: () => {} }),
			addEventListener: () => {}, removeEventListener: () => {}
		},
		localStorage: {
			getItem: () => JSON.stringify(res1.json),
			setItem: () => {},
			removeItem: (k) => removedKeys.push(k)
		},
		fetch: async (url) => {
			if (String(url).includes('/netease-red/live')) {
				fetchLiveCount += 1;
				return {
					ok: true,
					status: 200,
					headers: { get: () => '' },
					json: async () => ({
						enabled: true,
						config: { statsEnabled: true, capsuleEnabled: true, autoUpdateCheck: true, mergeSaveTokenPill: true },
						session: {
							id: 'sess-streaming-loop-test',
							model: 'DeepSeek-V4.1-Flash',
							hasUsage: true,
							contextTokens: 54000,
							contextLimit: 1000000,
							cacheHitPercent: 80,
							telemetry: {
								streaming: true,
								turnIndex: 1,
								turnSteps: 1,
								totalTurns: 1,
								totalCalls: 1,
								totalMs: 4000,
								ttftMs: 1200,
								streamMs: 2800,
								streamTokPerSec: 120.5,
								e2eTokPerSec: 84.3,
								turnNetDelta: 3000,
								turnCacheHitPercent: 80,
								reasoningPercent: 40,
								contentPercent: 60,
								hasReasoningBreakdown: true
							}
						}
					})
				};
			}
			return { ok: true, status: 200, headers: { get: () => res1.headers.etag }, json: async () => res1.json };
		},
		setInterval: (_fn, ms) => { intervals.push(ms); return intervals.length; },
		clearInterval: () => {},
		setTimeout: () => 1,
		clearTimeout: () => {},
		CustomEvent: class {}
	};
	vm.runInNewContext(clientCode, sbLoop);

	// 最小有状态 Hooks 运行时（完整模拟 deps 浅比较与 state 触发重渲染）
	const states = [];
	const effects = [];
	let hookIdx = 0;
	let pendingRerender = false;
	const statefulReact = {
		createElement(type, props, ...children) {
			if (typeof type === 'function') return type({ ...(props || {}), children });
			return { type, props, children };
		},
		useState(init) {
			const idx = hookIdx++;
			if (!(idx in states)) states[idx] = typeof init === 'function' ? init() : init;
			const setState = (next) => {
				const val = typeof next === 'function' ? next(states[idx]) : next;
				if (!Object.is(states[idx], val)) {
					states[idx] = val;
					pendingRerender = true;
				}
			};
			return [states[idx], setState];
		},
		useEffect(fn, deps) {
			const idx = hookIdx++;
			const prev = effects[idx];
			const changed = !prev || !deps || !prev.deps || deps.length !== prev.deps.length || deps.some((d, i) => !Object.is(d, prev.deps[i]));
			if (changed) {
				effects[idx] = { fn, deps, pending: true, cleanup: prev && prev.cleanup };
			}
		},
		useRef(v) {
			const idx = hookIdx++;
			if (!(idx in states)) states[idx] = { current: v };
			return states[idx];
		}
	};

	const exportsLoop = loadedModLoop.factory(() => statefulReact);
	const slotsLoop = new Map();
	const ctxLoop = {
		theme: { overrideTokens: () => () => {} },
		locale: { register: () => () => {}, bind: () => (k) => k },
		slots: {
			inject: (_name, fn) => fn(),
			register: (meta, comp) => { slotsLoop.set(meta.name, { meta, comp }); return () => {}; }
		},
		inject: (_deps, cb) => cb(ctxLoop),
		effect: (fn) => fn()
	};
	exportsLoop.apply(ctxLoop);
	assert.ok(removedKeys.includes('ncm_red_stats_cache_v2'), '升级到 v3 缓存时应顺手清理旧版 ncm_red_stats_cache_v2');

	const pillComp = slotsLoop.get('conversation.composer.dock').comp;
	const renderOnce = () => {
		hookIdx = 0;
		pendingRerender = false;
		renders += 1;
		pillComp({ sessionId: 'sess-streaming-loop-test', t: (k) => k });
		for (const eff of effects) {
			if (eff && eff.pending) {
				eff.pending = false;
				if (typeof eff.cleanup === 'function') eff.cleanup();
				effectRuns += 1;
				eff.cleanup = eff.fn();
			}
		}
	};

	renderOnce();
	for (let step = 0; step < 20; step++) {
		await new Promise((r) => setImmediate(r));
		if (pendingRerender) renderOnce();
		if (renders > 10) break;
	}

	assert.ok(renders <= 4, `P0 回归: 流式状态下绝不能发生渲染死循环（当前 renders=${renders}）`);
	assert.equal(effectRuns, 2, `P0 回归: 仅允许首次挂载执行 2 个 effect（[sessionId] 与 [pinned]），不得重跑（当前 effectRuns=${effectRuns}）`);
	assert.equal(fetchLiveCount, 1, `P0 回归: 首轮挂载仅应发起 1 次 /live 请求（当前 fetches=${fetchLiveCount}）`);
	assert.deepEqual(intervals, [12000, 1500], '流式开始后轮询间隔应从 6000ms 自动切至 1500ms 且不重跑 effect');
}

// =========================================================================
// =========================================================================
// DOM 增强器验收：1) 官方 ○ 61% 上下文环精准标记隐藏  2) 工作区文件夹展开=open/折叠=closed 黑胶图标
// =========================================================================
{
	let loadedDomMod = null;
	const rootAttrsDom = new Map();
	const mkEl = (attrs = {}, extra = {}) => {
		const map = new Map(Object.entries(attrs));
		return {
			...extra,
			getAttribute: (k) => (map.has(k) ? map.get(k) : null),
			setAttribute: (k, v) => map.set(k, String(v)),
			removeAttribute: (k) => map.delete(k),
			_attrs: map
		};
	};

	const officialCtxBtn = mkEl({ 'aria-label': '上下文已用 61%' }, {
		className: 'ContextMeter_btn',
		textContent: '61%',
		closest: () => null,
		querySelector: (sel) => (sel === 'svg circle' ? {} : null)
	});
	const officialUsageBtn = mkEl({}, {
		className: 'StatsPills_usage',
		textContent: '177M tok · 缓存命中 99%',
		closest: () => null,
		querySelector: () => null
	});
	const officialActivityBtn = mkEl({}, {
		className: 'StatsPills_activity',
		textContent: '23 轮 598 步 · 300 tok/s',
		closest: () => null,
		querySelector: () => null
	});
	const ourPillBtn = mkEl({}, {
		className: 'ncm-capsule-pill',
		textContent: '61%',
		closest: () => ({}),
		querySelector: () => ({})
	});
	const openIconWrap = mkEl();
	const closedIconWrap = mkEl();
	const openWsRow = mkEl({ 'data-row-key': 'workspace:dsh-plug-in', 'aria-expanded': 'true' }, {
		querySelector: (sel) => (sel.includes('_folder') ? openIconWrap : null),
		nextElementSibling: null
	});
	const deepTextNode = { nodeType: 3, nodeValue: '深度求索中，用时 1 秒 …' };
	const deepStatusEl = mkEl({ 'data-chat-running': '' }, { childNodes: [deepTextNode], querySelectorAll: () => [] });
	const closedWsRow = mkEl({ 'data-row-key': 'workspace:fpga_prj', 'aria-expanded': 'false' }, {
		querySelector: (sel) => (sel.includes('_folder') ? closedIconWrap : null),
		nextElementSibling: null
	});

	const sbDom = {
		...sandbox,
		window: { __ModuleLoader__: { load: (entry) => { loadedDomMod = entry; } }, addEventListener: () => {}, removeEventListener: () => {} },
		document: {
			...sandbox.document,
			documentElement: {
				setAttribute: (k, v) => rootAttrsDom.set(k, v),
				removeAttribute: (k) => rootAttrsDom.delete(k)
			},
			querySelectorAll: (sel) => {
				if (sel.includes('[data-composer-seat]')) return [officialCtxBtn, officialUsageBtn, officialActivityBtn, ourPillBtn];
				if (sel.includes('workspace:')) return [openWsRow, closedWsRow];
				if (sel.includes('_deepDiving')) return [deepStatusEl];
				return [];
			}
		}
	};
	vm.runInNewContext(clientCode, sbDom);
	const exportsDom = loadedDomMod.factory(() => reactMock);
	const ctxDom = {
		theme: { overrideTokens: () => () => {} },
		locale: { register: () => () => {}, bind: () => (k) => k },
		slots: { inject: () => {}, register: () => () => {} },
		inject: (_deps, cb) => cb(ctxDom),
		effect: (fn) => fn()
	};
	exportsDom.apply(ctxDom);

	assert.equal(rootAttrsDom.get('data-ncm-hide-official-ctx'), '1', '胶囊启用时应开启隐藏官方上下文环标记');
	assert.equal(officialCtxBtn.getAttribute('data-ncm-official-ctx'), '1', '官方 61% 上下文圆环按钮应被精准标记隐藏');
	assert.equal(officialUsageBtn.getAttribute('data-ncm-official-ctx'), '1', '官方 Token 用量胶囊应被精准标记隐藏');
	assert.equal(officialActivityBtn.getAttribute('data-ncm-official-ctx'), '1', '官方轮次步数胶囊应被精准标记隐藏');
	assert.equal(ourPillBtn.getAttribute('data-ncm-official-ctx'), null, '本插件自己的胶囊按钮不得被误标隐藏');
	assert.equal(openIconWrap.getAttribute('data-ncm-ws-icon'), 'open', '展开的工作区文件夹应切换为完整黑胶唱片（open）');
	assert.equal(closedIconWrap.getAttribute('data-ncm-ws-icon'), 'closed', '折叠的工作区文件夹应切换为半露唱片袋黑胶（closed）');
	assert.equal(deepTextNode.nodeValue, '正在演奏中 ♪，用时 1 秒 …', '「深度求索中」应自动替换为「正在演奏中 ♪」并保留计时后缀');

	// 性能回归校验：400ms 最小扫描间隔 + 过滤纯文本流式变动，避免 60fps 全树重扫
	let moCb = null;
	let qsaCalls = 0;
	let scheduledTimers = 0;
	const sbPerf = {
		...sbDom,
		MutationObserver: class {
			constructor(cb) { moCb = cb; }
			observe() {}
			disconnect() {}
		},
		setTimeout: (fn, ms) => { scheduledTimers += 1; return scheduledTimers; },
		clearTimeout: () => {},
		document: {
			...sbDom.document,
			querySelectorAll: () => { qsaCalls += 1; return []; }
		}
	};
	let loadedPerfMod = null;
	sbPerf.window = { __ModuleLoader__: { load: (entry) => { loadedPerfMod = entry; } }, addEventListener: () => {}, removeEventListener: () => {} };
	vm.runInNewContext(clientCode, sbPerf);
	const exportsPerf = loadedPerfMod.factory(() => reactMock);
	exportsPerf.apply(ctxDom);
	const initCalls = qsaCalls;
	// 模拟 20 次纯文本流式变动（nodeType=3）：应完全忽略，零定时、零扫描
	for (let i = 0; i < 20; i++) {
		moCb([{ type: 'childList', addedNodes: [{ nodeType: 3 }] }]);
	}
	assert.equal(qsaCalls, initCalls, '纯文本节点变动不得触发 DOM 全树扫描');
	assert.equal(scheduledTimers, 0, '纯文本节点变动不得排期节流定时器');
	// 模拟 React 每秒刷新「深度求索中，用时 2 秒 …」的 characterData 变动：必须 0ms 同步替换且零全树扫描
	const liveTickerNode = { nodeType: 3, nodeValue: '深度求索中，用时 2 秒 …' };
	const menuNode = { nodeType: 3, nodeValue: '启用智能体团队协作' };
	moCb([{ type: 'characterData', target: liveTickerNode }, { type: 'characterData', target: menuNode }]);
	assert.equal(liveTickerNode.nodeValue, '正在演奏中 ♪，用时 2 秒 …', 'characterData 必须零延迟同步替换防闪烁');
	assert.equal(menuNode.nodeValue, '启用乐队', '菜单文案「启用智能体团队协作」应同步替换为「启用乐队」');
	assert.equal(qsaCalls, initCalls, 'characterData 拦截不得触发全树扫描');
	// 模拟首次挂载 Element 节点（内含「深度求索中，用时 0 秒 …」）：必须 0ms 同步替换，绝不先闪现「深度求索中」
	const mountedText = { nodeType: 3, nodeValue: '深度求索中，用时 0 秒 …' };
	const mountedEl = { nodeType: 1, textContent: '深度求索中，用时 0 秒 …', childNodes: [mountedText] };
	moCb([{ type: 'childList', addedNodes: [mountedEl] }]);
	assert.equal(mountedText.nodeValue, '正在演奏中 ♪，用时 0 秒 …', '首次挂载含「深度求索中」的 Element 时必须 0ms 同步替换为「正在演奏中 ♪」');
	// 模拟 20 次高频元素节点变动（nodeType=1）：400ms 内最多只合并排期 1 次，不得立即重复扫描
	for (let i = 0; i < 20; i++) {
		moCb([{ type: 'childList', addedNodes: [{ nodeType: 1 }] }]);
	}
	assert.equal(qsaCalls, initCalls, '400ms 节流窗口内高频元素变动不得同步触发全树扫描');
	assert.equal(scheduledTimers, 1, '400ms 节流窗口内 20 次元素变动应合并为 1 次 trailing 定时器');
}


// =========================================================================
// v0.1.15 专项断言：24h 昼夜律动、黑胶报告卡、进度环、迷你音轨、暗夜皮肤、提示音
// =========================================================================
{

	// 4) 主题 CSS 包含暗夜皮肤、迷你音轨柱、落针微动效与 prefers-reduced-motion 覆盖
	assert.ok(clientCode.includes('html[data-ncm-theme="dark"]'), 'v0.1.15: 必须包含黑胶暗夜皮肤 CSS');
	assert.ok(clientCode.includes('.ncm-mini-eq'), 'v0.1.15: 必须包含侧栏 3 根迷你音轨柱 CSS');
	assert.ok(clientCode.includes('ncm-settle-pulse'), 'v0.1.15: 必须包含完成瞬间落针回弹动效');
	assert.ok(clientCode.includes('ncm-vinyl-ring-wrap'), 'v0.1.15: 必须包含黑胶上下文进度环');
	assert.ok(clientCode.includes('生成黑胶报告卡'), 'v0.1.15: 必须包含一键生成黑胶报告卡按钮');
	assert.ok(clientCode.includes('24 小时昼夜律动'), 'v0.1.15: 必须包含 24 小时昼夜律动分布卡片');
	assert.ok(clientCode.includes('黑胶暗夜'), 'v0.1.15: 插件设置必须包含黑胶暗夜选项');
	assert.ok(clientCode.includes('完成提示音'), 'v0.1.15: 插件设置必须包含完成提示音开关');
	// v0.1.16 专项断言：深色 dual 令牌、移除 body:has、createTextNode 0ms 拦截、双源并集流式防提前消失、null apply 防御
	assert.ok(!clientCode.includes('body:has([data-composer-card]:focus-within)'), 'v0.1.16: 不得包含全文档 body:has() 以免缩放窗口卡顿');
	assert.ok(clientCode.includes('createTextNode'), 'v0.1.16: 必须通过 createTextNode 0ms 源头拦截彻底消除深度求索中/探索中闪现');
	assert.ok(clientCode.includes('深度探索中'), 'v0.1.16: 同时覆盖深度探索中与深度求索中');
	assert.ok(clientCode.includes('ncmDomRunning') && clientCode.includes('ncmLiveStreaming'), 'v0.1.16: 必须以 DOM+Live 并集维持流式频谱与侧栏 3 柱，避免多步工具调用间隙提前消失');
	assert.ok(clientCode.includes('"--ncm-composer-bg"') || clientCode.includes("'--ncm-composer-bg'"), 'v0.1.16: 输入框令牌必须接入 NCM_THEME_TOKENS dual() 原生深浅双色');
	hostMod.apply(null);
	// v0.1.17 专项断言：清理 P0（html[data-ncm-theme="dark"] 无效 composer 变量）、P1（[data-theme="dark"] 死代码）及 npm 自动更新配置
	assert.ok(!clientCode.includes('[data-theme="dark"]'), 'v0.1.17 P1: 不得保留永不匹配的 [data-theme="dark"] 死代码');
	const darkHtmlBlock = clientCode.match(/html\[data-ncm-theme="dark"\]\s*\{[^}]*\}/);
	assert.ok(darkHtmlBlock && !darkHtmlBlock[0].includes('--ncm-composer-'), 'v0.1.17 P0: html[data-ncm-theme="dark"] 不得重复声明被 body inline style 覆盖的 --ncm-composer-*');
	assert.equal(pkg.publishConfig?.access, 'public', 'v0.1.17: package.json 必须声明 publishConfig.access = public 以支持 npm 自动发布');
	const releaseWf = readFileSync(join(root, '.github/workflows/release.yml'), 'utf8');
	assert.ok(releaseWf.includes('npm publish'), 'v0.1.17: release.yml 必须包含 npm publish 步骤以支持 DSH 原生一键更新');
	assert.ok(releaseWf.indexOf('NODE_AUTH_TOKEN') < releaseWf.indexOf('steps:'), 'v0.1.17 P0-1: NODE_AUTH_TOKEN 必须定义在 job 级 env 中，否则 step.if 永远为 false');
	assert.ok(readme.includes('ncm-red-fold-v2.json') && !readme.includes('ncm-red-fold-v1.json'), 'v0.1.17 P1: README 缓存文件名应与代码一致（ncm-red-fold-v2.json）');
	assert.ok(!darkHtmlBlock[0].includes('--dsw-alias-bg-layer-1'), 'v0.1.17: html[data-ncm-theme="dark"] 不应保留被 body inline style 压制的 --dsw-alias-* 变量');
	assert.ok(clientCode.includes('html[data-ncm-theme="dark"] [data-composer-card]') && clientCode.includes('0 0 0 2.5px #1D1B21'), 'v0.1.17 P2: 手动 dark 模式必须覆盖输入框与胶囊的深色 box-shadow 光环');
	// v0.1.17 零闪烁与消除双层重影专项测试：同步拦截 nodeValue / data / textContent / setAttribute，卸载后完整还原
	{
		class FakeNode {
			constructor(nodeType, tagName) { this.nodeType = nodeType; this.tagName = tagName || ''; this._nv = ''; this._tc = ''; }
			get nodeValue() { return this._nv; }
			set nodeValue(v) { this._nv = v; }
			get textContent() { return this._tc; }
			set textContent(v) { this._tc = v; }
		}
		class FakeCharData extends FakeNode {
			constructor() { super(3, ''); this._d = ''; }
			get data() { return this._d; }
			set data(v) { this._d = v; }
		}
		class FakeElement extends FakeNode {
			constructor(tagName) { super(1, tagName || 'SPAN'); this._attrs = new Map(); }
			setAttribute(k, v) { this._attrs.set(k, v); }
			getAttribute(k) { return this._attrs.has(k) ? this._attrs.get(k) : null; }
		}
		const origNvSet = Object.getOwnPropertyDescriptor(FakeNode.prototype, 'nodeValue').set;
		const origSetAttr = FakeElement.prototype.setAttribute;
		let loaded2 = null;
		const sb2 = {
			Node: FakeNode,
			CharacterData: FakeCharData,
			Element: FakeElement,
			window: { __ModuleLoader__: { load: (e) => { loaded2 = e; } }, addEventListener: () => {}, removeEventListener: () => {} },
			document: {
				visibilityState: 'visible',
				documentElement: { setAttribute: () => {}, removeAttribute: () => {} },
				head: { appendChild: () => {} },
				body: { appendChild: () => {} },
				createElement: () => ({ dataset: {}, style: {}, setAttribute: () => {}, appendChild: () => {}, remove: () => {} }),
				createTextNode: (d) => ({ nodeType: 3, nodeValue: d }),
				querySelectorAll: () => [],
				addEventListener: () => {}, removeEventListener: () => {}
			},
			MutationObserver: class { observe() {} disconnect() {} },
			localStorage: { getItem: () => null, setItem: () => {} },
			fetch: async () => ({ ok: false, status: 500, headers: { get: () => '' }, json: async () => ({}) }),
			setInterval: () => 1, clearInterval: () => {},
			setTimeout: () => 1, clearTimeout: () => {},
			CustomEvent: class {}
		};
		vm.runInNewContext(clientCode, sb2);
		const exp2 = loaded2.factory(() => reactMock);
		const cleanupFns = [];
		const ctx2 = {
			theme: { overrideTokens: () => () => {} },
			locale: { register: () => () => {}, bind: () => (k) => k },
			slots: { inject: (_s, fn) => fn(), register: () => () => {} },
			inject: (_d, cb) => cb(ctx2),
			effect: (fn) => { const r = fn(); if (typeof r === 'function') cleanupFns.push(r); }
		};
		exp2.apply(ctx2);
		const tNode = new FakeCharData();
		tNode.nodeValue = '深度探索中，用时 20 秒 …';
		assert.equal(tNode.nodeValue, '正在演奏中 ♪，用时 20 秒 …', 'v0.1.17: nodeValue setter 必须 0ms 同步替换深度探索中');
		tNode.data = '深度探索中，用时 21 秒 …';
		assert.equal(tNode.data, '正在演奏中 ♪，用时 21 秒 …', 'v0.1.17: CharacterData.data setter 必须 0ms 同步替换深度探索中');
		const spanEl = new FakeElement('SPAN');
		spanEl.textContent = '深度探索中，用时 22 秒 …';
		assert.equal(spanEl.textContent, '正在演奏中 ♪，用时 22 秒 …', 'v0.1.17: textContent setter 必须 0ms 同步替换深度探索中');
		spanEl.setAttribute('data-text', '深度探索中，用时 20 秒 …');
		assert.equal(spanEl.getAttribute('data-text'), '正在演奏中 ♪，用时 20 秒 …', 'v0.1.17: setAttribute 必须 0ms 同步替换流光伪元素属性防重影');
		const codeEl = new FakeElement('CODE');
		codeEl.textContent = '深度探索中';
		assert.equal(codeEl.textContent, '深度探索中', 'v0.1.17: CODE/PRE 代码块内的 textContent 不得被误改');
		for (const fn of cleanupFns) fn();
		assert.equal(Object.getOwnPropertyDescriptor(FakeNode.prototype, 'nodeValue').set, origNvSet, 'v0.1.17: 卸载插件后必须完整还原 Node.prototype.nodeValue');
		assert.equal(FakeElement.prototype.setAttribute, origSetAttr, 'v0.1.17: 卸载插件后必须完整还原 Element.prototype.setAttribute');

		// 回归校验：无 MutationObserver 环境早退分支下，卸载插件仍必须完整还原全部 5 项原型/方法补丁
		const origCreateText = (d) => ({ nodeType: 3, nodeValue: d });
		const origCharDataSet = Object.getOwnPropertyDescriptor(FakeCharData.prototype, 'data').set;
		const origTextContentSet = Object.getOwnPropertyDescriptor(FakeNode.prototype, 'textContent').set;
		let loadedNoMo = null;
		const sbNoMo = {
			Node: FakeNode,
			CharacterData: FakeCharData,
			Element: FakeElement,
			window: { __ModuleLoader__: { load: (e) => { loadedNoMo = e; } }, addEventListener: () => {}, removeEventListener: () => {} },
			document: {
				visibilityState: 'visible',
				documentElement: { setAttribute: () => {}, removeAttribute: () => {} },
				head: { appendChild: () => {} },
				body: { appendChild: () => {} },
				createElement: () => ({ dataset: {}, style: {}, setAttribute: () => {}, appendChild: () => {}, remove: () => {} }),
				createTextNode: origCreateText,
				querySelectorAll: () => [],
				addEventListener: () => {}, removeEventListener: () => {}
			},
			localStorage: { getItem: () => null, setItem: () => {} },
			fetch: async () => ({ ok: false, status: 500, headers: { get: () => '' }, json: async () => ({}) }),
			setInterval: () => 1, clearInterval: () => {},
			setTimeout: () => 1, clearTimeout: () => {},
			CustomEvent: class {}
		};
		vm.runInNewContext(clientCode, sbNoMo);
		const expNoMo = loadedNoMo.factory(() => reactMock);
		const cleanupsNoMo = [];
		const ctxNoMo = {
			theme: { overrideTokens: () => () => {} },
			locale: { register: () => () => {}, bind: () => (k) => k },
			slots: { inject: (_s, fn) => fn(), register: () => () => {} },
			inject: (_d, cb) => cb(ctxNoMo),
			effect: (fn) => { const r = fn(); if (typeof r === 'function') cleanupsNoMo.push(r); }
		};
		expNoMo.apply(ctxNoMo);
		assert.notEqual(sbNoMo.document.createTextNode, origCreateText, '无 MutationObserver 时仍应安装 createTextNode 拦截');
		assert.equal(sbNoMo.document.createTextNode('深度探索中').nodeValue, '正在演奏中 ♪');
		for (const fn of cleanupsNoMo) fn();
		assert.equal(sbNoMo.document.createTextNode, origCreateText, '无 MutationObserver 分支卸载后必须还原 document.createTextNode');
		assert.equal(Object.getOwnPropertyDescriptor(FakeNode.prototype, 'nodeValue').set, origNvSet, '无 MutationObserver 分支卸载后必须还原 Node.prototype.nodeValue');
		assert.equal(Object.getOwnPropertyDescriptor(FakeCharData.prototype, 'data').set, origCharDataSet, '无 MutationObserver 分支卸载后必须还原 CharacterData.prototype.data');
		assert.equal(Object.getOwnPropertyDescriptor(FakeNode.prototype, 'textContent').set, origTextContentSet, '无 MutationObserver 分支卸载后必须还原 Node.prototype.textContent');
		assert.equal(FakeElement.prototype.setAttribute, origSetAttr, '无 MutationObserver 分支卸载后必须还原 Element.prototype.setAttribute');
	}
	// v0.1.17 频谱避让插话排队栏测试：输入框上方出现排队消息条时，频谱自动上移至排队条上方不遮挡文字
	{
		let eqEl = null;
		const queuedBar = {
			className: 'queued-bar',
			getAttribute: () => null,
			contains: () => false,
			getBoundingClientRect: () => ({ left: 100, width: 600, top: 640, bottom: 688, height: 48 })
		};
		const composerCard = {
			className: 'composer-card',
			getBoundingClientRect: () => ({ left: 100, width: 600, top: 696, bottom: 800, height: 104 }),
			closest: (sel) => (sel === '[data-composer-seat]' ? seatEl : null),
			parentElement: null
		};
		const seatEl = { children: [queuedBar, composerCard] };
		composerCard.parentElement = seatEl;
		let loaded3 = null;
		const sb3 = {
			window: { __ModuleLoader__: { load: (e) => { loaded3 = e; } }, addEventListener: () => {}, removeEventListener: () => {} },
			document: {
				visibilityState: 'visible',
				documentElement: { setAttribute: () => {}, removeAttribute: () => {} },
				head: { appendChild: () => {} },
				body: { appendChild: (el) => { if (el && el.className === 'ncm-eq-dock') eqEl = el; } },
				createElement: () => ({ className: '', dataset: {}, style: { setProperty: () => {} }, setAttribute: () => {}, appendChild: () => {}, remove: () => {} }),
				querySelector: (sel) => (sel === '[data-composer-card]' ? composerCard : null),
				querySelectorAll: () => [],
				addEventListener: () => {}, removeEventListener: () => {}
			},
			MutationObserver: class { observe() {} disconnect() {} },
			localStorage: { getItem: () => null, setItem: () => {} },
			fetch: async () => ({ ok: false, status: 500, headers: { get: () => '' }, json: async () => ({}) }),
			setInterval: () => 1, clearInterval: () => {},
			setTimeout: () => 1, clearTimeout: () => {},
			CustomEvent: class {}
		};
		vm.runInNewContext(clientCode, sb3);
		const exp3 = loaded3.factory(() => reactMock);
		const ctx3 = {
			theme: { overrideTokens: () => () => {} },
			locale: { register: () => () => {}, bind: () => (k) => k },
			slots: { inject: (_s, fn) => fn(), register: () => () => {} },
			inject: (_d, cb) => cb(ctx3),
			effect: (fn) => fn()
		};
		exp3.apply(ctx3);
		assert.ok(eqEl, 'v0.1.17: 应挂载 .ncm-eq-dock');
		assert.equal(eqEl.style.top, '609px', 'v0.1.17: 输入框上方有插话排队栏(top=640)时，频谱应自动上移至 640-31=609px，不得遮挡排队消息');
	}
	// v0.1.20 跨会话严格隔离 + 非聊天页自动隐藏频谱 + 侧栏原生 spinner 兜底识别测试
	{
		const docAttrs = new Map();
		let eqEl = null;
		const mkRow = (sid, selected, hasSpinner) => {
			const attrs = new Map([['data-row-key', 'session:' + sid]]);
			if (selected) attrs.set('aria-selected', 'true');
			const kids = [];
			return {
				className: 'session-row',
				getAttribute: (k) => (attrs.has(k) ? attrs.get(k) : null),
				setAttribute: (k, val) => attrs.set(k, String(val)),
				removeAttribute: (k) => attrs.delete(k),
				appendChild: (c) => kids.push(c),
				querySelector: (sel) => {
					if (sel === '.ncm-mini-eq') return kids.find((k) => k.className === 'ncm-mini-eq') || null;
					if (hasSpinner && sel.includes('_spinner')) return { className: 'ds_spinner' };
					return null;
				}
			};
		};
		const idleSelectedRow = mkRow('idle-sess', true, false);
		const busyOtherRow = mkRow('busy-sess', false, true);
		let composerPresent = true;
		const mockCard = {
			getBoundingClientRect: () => (composerPresent ? { left: 100, width: 600, top: 700, bottom: 800, height: 100 } : { left: 0, width: 0, top: 0, bottom: 0, height: 0 }),
			closest: () => null,
			parentElement: null
		};
		let loaded4 = null;
		const sb4 = {
			window: { __ModuleLoader__: { load: (e) => { loaded4 = e; } }, addEventListener: () => {}, removeEventListener: () => {} },
			document: {
				visibilityState: 'visible',
				documentElement: {
					setAttribute: (k, val) => docAttrs.set(k, val),
					removeAttribute: (k) => docAttrs.delete(k)
				},
				head: { appendChild: () => {} },
				body: { appendChild: (el) => { if (el && el.className === 'ncm-eq-dock') eqEl = el; } },
				createElement: () => ({ className: '', dataset: {}, style: { setProperty: () => {} }, setAttribute: () => {}, appendChild: () => {}, remove: () => {} }),
				querySelector: (sel) => (sel === '[data-composer-card]' ? (composerPresent ? mockCard : null) : null),
				querySelectorAll: (sel) => {
					if (sel.includes('data-row-key^="session:"')) return [idleSelectedRow, busyOtherRow];
					return [];
				},
				addEventListener: () => {}, removeEventListener: () => {}
			},
			MutationObserver: class { observe() {} disconnect() {} },
			localStorage: { getItem: () => null, setItem: () => {} },
			fetch: async () => ({ ok: false, status: 500, headers: { get: () => '' }, json: async () => ({}) }),
			setInterval: () => 1, clearInterval: () => {},
			setTimeout: () => 1, clearTimeout: () => {},
			CustomEvent: class {}
		};
		vm.runInNewContext(clientCode, sb4);
		const exp4 = loaded4.factory(() => reactMock);
		const ctx4 = {
			theme: { overrideTokens: () => () => {} },
			locale: { register: () => () => {}, bind: () => (k) => k },
			slots: { inject: (_s, fn) => fn(), register: () => () => {} },
			inject: (_d, cb) => cb(ctx4),
			effect: (fn) => fn()
		};
		exp4.apply(ctx4);
		assert.equal(busyOtherRow.getAttribute('data-ncm-now-playing'), '1', 'v0.1.20: 带原生 spinner 的后台运行会话必须显示侧栏 3 柱律动条');
		assert.equal(idleSelectedRow.getAttribute('data-ncm-now-playing'), null, 'v0.1.20: 空闲的当前选中会话不得显示侧栏 3 柱律动条');
		assert.equal(docAttrs.get('data-ncm-streaming'), undefined, 'v0.1.20: 仅后台其他会话运行时，当前空闲会话不得触发全局 42 根频谱条');
		// 切到非聊天页（律动统计/插件/设置，无可见 composer-card）时，eqEl 必须强制 display: none
		composerPresent = false;
		exp4.apply(ctx4);
		assert.equal(eqEl.style.display, 'none', 'v0.1.20: 非聊天页无可见输入框时，42 根频谱条必须隐藏，绝不浮在其他页面之上');

		// v0.1.20 回归：切到非聊天页只做视觉收束，绝不能把「看不见输入框」误判为「生成完成」
		// （否则会误触发 ncm-settle-pulse 落针动画与完成提示音，而后台生成其实仍在继续）
		{
			const attrTrace = [];
			const settleTrace = [];
			let audioCalls = 0;
			class FakeAudioCtx {
				constructor() { audioCalls++; this.currentTime = 0; this.destination = {}; }
				createOscillator() { return { type: '', frequency: { setValueAtTime: () => {} }, connect: () => {}, start: () => {}, stop: () => {} }; }
				createGain() { return { gain: { setValueAtTime: () => {}, exponentialRampToValueAtTime: () => {} }, connect: () => {} }; }
			}
			let moCb5 = null;
			let loaded5 = null;
			let composerOn5 = true;
			const selRow5 = {
				className: 'session-row',
				getAttribute: (k) => (k === 'data-row-key' ? 'session:cur-v0120' : (k === 'aria-selected' ? 'true' : null)),
				setAttribute: () => {}, removeAttribute: () => {},
				appendChild: () => {},
				querySelector: () => null
			};
			const playBtn5 = {
				className: '',
				classList: { _s: new Set(), add(c) { this._s.add(c); settleTrace.push(c); }, remove(c) { this._s.delete(c); }, contains(c) { return this._s.has(c); } }
			};
			const card5 = {
				getBoundingClientRect: () => (composerOn5
					? { left: 100, width: 600, top: 700, bottom: 800, height: 100 }
					: { left: 0, width: 0, top: 0, bottom: 0, height: 0 }),
				closest: () => null,
				parentElement: null
			};
			const sb5 = {
				window: {
					__ModuleLoader__: { load: (e) => { loaded5 = e; } },
					addEventListener: () => {}, removeEventListener: () => {},
					AudioContext: FakeAudioCtx
				},
				document: {
					visibilityState: 'visible',
					documentElement: {
						setAttribute: (k, v) => attrTrace.push(['set', k, v]),
						removeAttribute: (k) => attrTrace.push(['remove', k]),
						style: { setProperty: () => {} }
					},
					head: { appendChild: () => {} },
					body: { appendChild: () => {} },
					createElement: () => ({ className: '', dataset: {}, style: { setProperty: () => {} }, setAttribute: () => {}, appendChild: () => {}, remove: () => {} }),
					createTextNode: (d) => ({ nodeType: 3, nodeValue: d }),
					querySelector: (sel) => {
						if (sel === '[data-composer-card]') return composerOn5 ? card5 : null;
						if (sel === '[data-ncm-play-btn="stop"]') return composerOn5 ? playBtn5 : null;
						if (sel === '.ncm-capsule-popover') return null;
						return null;
					},
					querySelectorAll: (sel) => {
						if (sel.includes('data-row-key^="session:"')) return [selRow5];
						if (sel === '[data-ncm-play-btn]') return [playBtn5];
						return [];
					},
					addEventListener: () => {}, removeEventListener: () => {}
				},
				MutationObserver: class { constructor(cb) { moCb5 = cb; } observe() {} disconnect() {} },
				localStorage: { getItem: () => null, setItem: () => {} },
				fetch: async () => ({ ok: false, status: 500, headers: { get: () => '' }, json: async () => ({}) }),
				setInterval: () => 1, clearInterval: () => {},
				setTimeout: (fn) => setTimeout(fn, 0), clearTimeout: (id) => clearTimeout(id),
				requestAnimationFrame: (fn) => setTimeout(fn, 0), cancelAnimationFrame: (id) => clearTimeout(id),
				CustomEvent: class {},
				Node: class { constructor() { this.nodeType = 1; } },
				CharacterData: class {},
				Element: class {}
			};
			vm.runInNewContext(clientCode, sb5);
			const exp5 = loaded5.factory(() => reactMock);
			const ctx5 = {
				theme: { overrideTokens: () => () => {} },
				locale: { register: () => () => {}, bind: () => (k) => k },
				slots: { inject: (_s, fn) => fn(), register: () => () => {} },
				inject: (_d, cb) => cb(ctx5),
				effect: (fn) => fn()
			};
			exp5.apply(ctx5);

			const attrRecords5 = [{ type: 'attributes', attributeName: 'data-chat-running', addedNodes: [], removedNodes: [], target: {} }];
			const waitTick = (ms) => new Promise((r) => setTimeout(r, ms));

			await (async () => {
				await waitTick(450);
				attrTrace.length = 0;
				settleTrace.length = 0;
				if (moCb5) moCb5(attrRecords5);
				await waitTick(80);

				assert.ok(attrTrace.some((a) => a[1] === 'data-ncm-streaming'),
					'v0.1.20 回归: 聊天页且当前会话流式时，必须设置 data-ncm-streaming');

				const audioBefore5 = audioCalls;
				attrTrace.length = 0;
				settleTrace.length = 0;
				composerOn5 = false;
				await waitTick(450);
				if (moCb5) moCb5(attrRecords5);
				await waitTick(80);

				assert.ok(attrTrace.some((a) => a[0] === 'remove' && a[1] === 'data-ncm-streaming'),
					'v0.1.20 回归: 切到非聊天页必须移除 data-ncm-streaming');
				assert.equal(settleTrace.filter((c) => c === 'ncm-settle-pulse').length, 0,
					'v0.1.20 回归: 切到非聊天页不得误触发 ncm-settle-pulse 落针动画（生成其实还在继续）');
				assert.equal(audioCalls - audioBefore5, 0,
					'v0.1.20 回归: 切到非聊天页不得误触发完成提示音');
			})();
		}
	}

}

// =========================================================================
// v0.1.22 专项断言：24h 昼夜律动固定基线 + hourlySlices/sessionScopes 筛选联动 + 船板风格悬停浮卡 + 2x2 KPI 宫格
// =========================================================================
{
	assert.ok(Array.isArray(res1.json.hourlySlices) && res1.json.hourlySlices.length > 0, 'v0.1.22: /stats 必须返回 hourlySlices 以支持按时间窗/日期/模型联动刷新 24h 昼夜律动');
	assert.ok(Array.isArray(res1.json.sessionScopes) && res1.json.sessionScopes.length > 0, 'v0.1.22: /stats 必须返回 sessionScopes 以支持专辑收录范围随筛选联动');
	assert.ok(clientCode.includes('ncmHourlyAreaGrad') && clientCode.includes('tabTrend7') && clientCode.includes('tabTrend30'), 'v0.1.22: 24h 昼夜律动应渲染平滑曲线图，每日律动应支持近7日/近30日音浪切换');
	assert.ok(clientCode.includes('repeat(2, minmax(0, 1fr))'), 'v0.1.22: KPI 卡片应采用 2x2 均衡四宫格排版');
	assert.ok(clientCode.includes('kpiFormulaTitle') && clientCode.includes('hoverBreakdownSub'), 'v0.1.22: 必须包含船板同款鼠标悬停公式与构成浮卡');
	assert.ok(clientCode.includes('hoveredRectEl') && clientCode.includes("overflow: 'visible'"), 'v0.1.22: 热力图悬停方块必须放大突出并置顶渲染');
	for (const key of ['kpiFormulaTitle', 'kpiFormulaWeighted', 'kpiFormulaDesc', 'kpiHitFormulaTitle', 'kpiHitFormulaEq', 'hoverBreakdownSub', 'hoverSharePlays']) {
		assert.ok(zhDict[key] && enDict[key], `v0.1.22: 双语字典缺少 ${key}`);
		assert.ok(!/[\u4e00-\u9fa5]/.test(enDict[key]), `v0.1.22: LOCALE_EN.${key} 不得包含硬编码中文`);
	}
}

// 自动在子进程中以 TZ=America/New_York 复测 DST，确保 UTC 环境下 npm test 同样覆盖夏令时
// =========================================================================
if (process.env.NCM_DST_CHILD !== '1') {
	const child = spawnSync(process.execPath, [fileURLToPath(import.meta.url)], {
		env: { ...process.env, TZ: 'America/New_York', NCM_DST_CHILD: '1' },
		stdio: 'inherit'
	});
	assert.equal(child.status, 0, 'TZ=America/New_York 夏令时子进程回归测试必须全绿');
}

try { rmSync(testFoldCache, { force: true }); } catch {}
console.log('ALL P0/P1/P2 FIXES + HOOKS LOOP GUARD + DST SUBPROCESS CHECKS PASSED! client.js bytes:', clientCode.length);
