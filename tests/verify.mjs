/**
 * 自动化验收测试（v0.1.9 多步轮次计时修复验收）：
 * 覆盖全部 P0 (1-4)、P1 (5-9)、P2 (10-17) 及「流式速度 vs 端到端速度区分」断言。
 */
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { spawnSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const readme = readFileSync(join(root, 'README.md'), 'utf8');

// 基础与约束检查：禁止擅自修改 version
assert.equal(pkg.name, 'dsh-theme-netease-red');
assert.equal(pkg.version, '0.1.9', 'package.json version 必须与本次发布版本一致');
assert.ok(existsSync(join(root, 'lib/index.js')));
assert.ok(existsSync(join(root, 'lib/client.js')));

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
				header: { id: 'sess-old-400d', title: '400天前超窗会话', createdAt: now - 400 * 86400000 },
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

// 并发请求合并 + P1-5 + P2-11 + P2-12 校验
const [res1, res2] = await Promise.all([invokeReq('/netease-red/stats'), invokeReq('/netease-red/stats')]);
assert.equal(res1.status, 200);
assert.equal(res2.status, 200);
assert.equal(openCalls, 3, '3 个磁盘会话应各只 open 一次（并发去重）');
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
assert.equal(res1.json.meta.mainSessionCount, 4);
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

// =========================================================================
// v0.1.9 回归：多步轮次的耗时必须覆盖整轮（step/start 不得重置 turnStartTs）
// 以及流式速度的分子必须与分母同源（step 级 token / step 级时长）
// 注意：实时追踪器以 Date.now() 记账，因此这里用真实 sleep 推进时钟。
// =========================================================================
{
	const multiSessionId = 'sess-multistep';
	const multiSession = { id: multiSessionId, header: { id: multiSessionId, title: '多步轮次' } };
	const fireAll = (ev) => { for (const h of eventHandlers) h(multiSession, ev); };
	const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

	// 整轮开始
	fireAll({ type: 'user/message', time: Date.now(), data: { text: '多步任务', message: { source: { kind: 'user' } } } });
	fireAll({ type: 'turn/start', seq: 1, time: Date.now(), data: { turn: 1 } });
	await sleep(250);

	// 第 1 步：落盘 100 tok（与 250ms 时长匹配，避免测试数据本身失真）
	fireAll({ type: 'step/start', seq: 2, time: Date.now(), data: { turn: 1, step: 1 } });
	await sleep(250);
	fireAll({
		type: 'assistant/message', seq: 3, time: Date.now(),
		data: {
			turn: 1, step: 1,
			message: { source: { model: 'deepseek-chat' }, content: [{ type: 'text', text: 'x' }] },
			usage: { inputTokens: 1000, cacheReadTokens: 50000, outputTokens: 100 },
			stream: [{ type: 'text-chunks', time0: Date.now() - 250, index: 0, dt: Array(20).fill(10), texts: Array(20).fill('abcdefghij'), lastTime: Date.now() }]
		}
	});

	// 第 2 步：这里旧实现会把 turnStartTs 重置为「现在」
	fireAll({ type: 'step/start', seq: 4, time: Date.now(), data: { turn: 1, step: 2 } });
	await sleep(250);
	for (let i = 0; i < 10; i++) {
		fireAll({ type: 'assistant/chunk', seq: 10 + i, time: Date.now(), data: { turn: 1, step: 2, chunk: { type: 'text-delta', index: 0, text: '0123456789' } } });
	}
	await sleep(150);

	const liveMulti = await invokeReq('/netease-red/live', { headers: { 'x-ncm-session-id': multiSessionId } });
	const telMulti = liveMulti.json.session.telemetry;
	assert.ok(telMulti, '多步轮次进行中应产出 telemetry');
	// 真实已过 ≈ 900ms。旧实现会把 turnStartTs 重置到第 2 步开始，只剩 ≈ 400ms。
	assert.ok(telMulti.totalMs >= 750, `多步轮次 totalMs 必须覆盖整轮而非最后一步（step/start 不得重置 turnStartTs），实际 ${telMulti.totalMs}ms`);
	assert.equal(telMulti.streaming, true, '多步轮次进行中应保持 streaming=true');
	// 流式速度分子必须用 step 级 token：当前步仅 100 字符 ≈ 36 tok，除以 ≈ 250ms ≈ 142 tok/s。
	// 旧实现用整轮累计 871 tok 作分子，会得到数千 tok/s。
	assert.ok(telMulti.streamTokPerSec > 0, '多步轮次进行中应算出流式速度');
	// 关键回归：分子必须是 step 级 token（当前步 100 字符 ≈ 36 tok），
	// 旧实现复用整轮累计值会把速度抬到数千 tok/s。
	assert.ok(telMulti.streamTokPerSec < 1000, `流式速度分子必须与 step 级时长同源，不得复用整轮累计 token，实际 ${telMulti.streamTokPerSec} tok/s`);
	// 注：此处不断言 e2eTokPerSec 的绝对值——mock 的 sessionPersistence.open 对任意 id
	// 都返回同一份固定 usage 样本，会污染端到端速度的分母口径。
	// Bug ① 的回归由上面的 totalMs 断言覆盖（e2e = output / totalMs，分母对了结果就对）。
	assert.ok(Number.isFinite(telMulti.e2eTokPerSec), '端到端速度应为有限数值');
}

// P2-10: 所有 4 个路由均接入 connection.requestRejection 安全围栏
rejectReason = 'unauthorized origin';
for (const ep of ['/netease-red/stats', '/netease-red/live', '/netease-red/update-check']) {
	const blocked = await invokeReq(ep);
	assert.equal(blocked.status, 403, `P2-10: ${ep} 必须校验 requestRejection 并返回 403`);
}
const blockedCfg = await invokeReq('/netease-red/config', { method: 'POST', bodyStr: '{}' });
assert.equal(blockedCfg.status, 403, 'P2-10: /netease-red/config 必须校验 requestRejection 并返回 403');
rejectReason = null;

// P2-17: /netease-red/config 超大请求体返回 413
const hugeCfg = await invokeReq('/netease-red/config', { method: 'POST', bodyStr: 'x'.repeat(70000) });
assert.equal(hugeCfg.status, 413, 'P2-17: /netease-red/config 超过 64KB 应返回 413');

for (const d of hostDisposers) d();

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
assert.ok(!clientCode.includes('contextWindowLimit'), '已移除手动上下文基准设置');

// P2-13: README 同步检查
assert.ok(!readme.includes('右下角迷你遥测胶囊'), 'P2-13: README 不应再写过时的「右下角迷你遥测胶囊」');
assert.ok(!readme.includes('调整上下文基准'), 'P2-13: README 不应再写已删除的「调整上下文基准」');
assert.ok(readme.includes('TTFT') && readme.includes('Token Saver') && readme.includes('黑胶'), 'P2-13: README 应覆盖 v0.1.5~v0.1.7 全部功能');
assert.ok(readme.includes('半年 | 一年') && !readme.includes('90天 | 全部'), 'README 时间窗文案应为「半年 | 一年」');
assert.ok(!clientCode.includes('9999'), '客户端时间窗上限应与 182 天口径一致，不再使用 9999');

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

// P2-14: 中英双语字典完整覆盖弹卡所有文案
const nsLocale = registeredLocales['netease-red-theme'] || {};
const zhDict = nsLocale.zh;
const enDict = nsLocale.en;
assert.ok(zhDict && enDict, '应同时注册 zh-CN 与 en-US 语言包');
assert.equal(zhDict.wHalfYear, '半年', '中文第 5 时间窗标签应为「半年」');
assert.equal(zhDict.wYear, '一年', '中文第 6 时间窗标签应为「一年」');
assert.equal(enDict.wHalfYear, '6m', '英文第 5 时间窗标签应为「6m」');
assert.equal(enDict.wYear, '1y', '英文第 6 时间窗标签应为「1y」');
for (const key of ['popCurrentTurn', 'popSpeed', 'popStreamSpeed', 'popE2eSpeed', 'popLatency', 'popNetDelta', 'popOutputRatio', 'popReasoning', 'popContent', 'popSaverEngine', 'popSessionTotal', 'pillWaiting']) {
	assert.ok(zhDict[key], `LOCALE_ZH 缺少 ${key}`);
	assert.ok(enDict[key], `LOCALE_EN 缺少 ${key}`);
	assert.ok(!/[\u4e00-\u9fa5]/.test(enDict[key]), `P2-14: LOCALE_EN.${key} 不应包含硬编码中文`);
}

// 看板渲染
const settingsTree = JSON.stringify(registeredSlots.get('settings.section').comp({ t: (k) => zhDict[k] || k }));
assert.ok(settingsTree.includes('DeepSeek-V4.1-Flash'), '横向模型条应渲染 DeepSeek-V4.1-Flash');
assert.ok(settingsTree.includes('"type":"svg"'), '26 周贡献网格 SVG 应成功渲染');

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
}

// 清理校验：src/client/stats-ui.js 注释中也不再残留 ContextRingSvg
const statsUiSrc = readFileSync(join(root, 'src/client/stats-ui.js'), 'utf8');
assert.ok(!statsUiSrc.includes('ContextRingSvg'), '源码注释中也不应残留死代码 ContextRingSvg 名称');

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
	assert.deepEqual(intervals, [6000, 1500], '流式开始后轮询间隔应从 6000ms 自动切至 1500ms 且不重跑 effect');
}

// =========================================================================
// 自动在子进程中以 TZ=America/New_York 复测 DST，确保 UTC 环境下 npm test 同样覆盖夏令时
// =========================================================================
if (process.env.NCM_DST_CHILD !== '1') {
	const child = spawnSync(process.execPath, [fileURLToPath(import.meta.url)], {
		env: { ...process.env, TZ: 'America/New_York', NCM_DST_CHILD: '1' },
		stdio: 'inherit'
	});
	assert.equal(child.status, 0, 'TZ=America/New_York 夏令时子进程回归测试必须全绿');
}

console.log('ALL P0/P1/P2 FIXES + HOOKS LOOP GUARD + DST SUBPROCESS CHECKS PASSED! client.js bytes:', clientCode.length);
