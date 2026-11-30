/**
 * dsh-theme-netease-red — 宿主侧插件（DSH 0.2.2-rc.1+ 原生适配 · 船板风 Token 消耗分析 v0.1.7）
 *
 * - 活跃会话：`ctx.sessions.list()` + `session.snapshotEvents()`（按 `session.seq` 增量缓存）
 * - 历史会话：`ctx.sessionPersistence.list()` + `open(id, 'read') -> handle.read() -> handle.close()`（按 `revision` 增量缓存）
 * - 自动按模型名称推断上下文窗口上限（无需手工选择 64K/128K/200K/1M）
 * - 输出近 26 周（182 天）逐日贡献网格数据、加权等效消耗、活跃连续天数、按模型/提供商汇总与耗时毫秒数
 */

export const name = 'netease-red-theme';

const PLUGIN_VERSION = '0.1.7';
const GITHUB_REPO = 'fsk2142/dsh-theme-netease-red';
const RELEASE_API_URL = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;
const RELEASE_TGZ_URL = `https://github.com/${GITHUB_REPO}/releases/latest/download/dsh-theme-netease-red.tgz`;
const RELEASE_PAGE_URL = `https://github.com/${GITHUB_REPO}/releases`;
const UPDATE_CACHE_TTL_MS = 6 * 3600 * 1000;

const DAY_MS = 86400000;
const CACHE_TTL_MS = 8000;
const LIST_TTL_MS = 15000;
const DISK_CONCURRENCY = 6;

function nonNeg(value) {
	const n = Number(value);
	return Number.isFinite(n) && n > 0 ? n : 0;
}

/** 根据模型名自动推断上下文窗口大小（tokens） */
export function inferContextWindow(modelName) {
	const m = String(modelName || '').toLowerCase();
	if (!m || m === 'unknown') return 128000;
	if (/1m|1000k|1048576|gemini|v4|flash|deepseek-v4/.test(m)) return 1000000;
	if (/kimi-k[23]|256k/.test(m)) return 256000;
	if (/claude|sonnet|opus|haiku|gpt-5|gpt-4\.1|o3|o4|200k/.test(m)) return 200000;
	if (/64k|deepseek-r1-distill/.test(m)) return 64000;
	return 128000;
}

function inferProvider(modelName, rawProvider) {
	if (rawProvider && rawProvider !== 'unknown') return rawProvider;
	const m = String(modelName || '').toLowerCase();
	if (m.includes('deepseek')) return 'DeepSeek';
	if (m.includes('gemini')) return 'Gemini';
	if (m.includes('claude')) return 'Claude';
	if (m.includes('gpt') || /^o[134]/.test(m)) return 'OpenAI';
	if (m.includes('kimi')) return 'Kimi';
	if (m.includes('qwen')) return 'Qwen';
	if (m.includes('glm')) return 'GLM';
	return 'Local / Other';
}

/** 船板风加权等效消耗：未命中输入×1 + 缓存命中×0.1 + 缓存写入×1.25 + 输出×4 */
function calcWeighted(uncached, cacheRead, cacheWrite, output) {
	return Math.round(uncached + cacheRead * 0.1 + cacheWrite * 1.25 + output * 4);
}

function parseSemver(v) {
	const cleaned = String(v || '').trim().replace(/^v/i, '');
	const m = cleaned.match(/^(\d+)\.(\d+)\.(\d+)/);
	if (!m) return null;
	return [Number(m[1]), Number(m[2]), Number(m[3])];
}

function isNewerVersion(latest, current) {
	const a = parseSemver(latest);
	const b = parseSemver(current);
	if (!a || !b) return false;
	for (let i = 0; i < 3; i++) {
		if (a[i] !== b[i]) return a[i] > b[i];
	}
	return false;
}

function localDayKey(ts) {
	const d = new Date(ts);
	const y = d.getFullYear();
	const m = String(d.getMonth() + 1).padStart(2, '0');
	const day = String(d.getDate()).padStart(2, '0');
	return `${y}-${m}-${day}`;
}

function resolveModelAndProvider(ev, fallbackModel) {
	const d = ev && ev.data ? ev.data : {};
	const src = d.message && d.message.source ? d.message.source : {};
	const modelCand =
		src.model ||
		d.model ||
		d.modelId ||
		(d.usage && (d.usage.model || d.usage.modelId)) ||
		fallbackModel;
	const model = typeof modelCand === 'string' && modelCand.trim() ? modelCand.trim() : 'unknown';
	const provider = inferProvider(model, typeof src.provider === 'string' ? src.provider.trim() : '');
	return { model, provider };
}

function extractContextWindowFromEvent(ev) {
	const d = ev && ev.data;
	if (!d || typeof d !== 'object') return 0;
	const candidates = [
		d.contextWindow,
		d.contextLength,
		d.maxContextTokens,
		d.maxInputTokens,
		d.window,
		d.limit,
		d.capacity,
		d.context && d.context.contextWindow,
		d.context && d.context.limit,
		d.modelInfo && d.modelInfo.contextWindow,
		d.usage && d.usage.contextWindow
	];
	for (const v of candidates) {
		const n = Number(v);
		if (Number.isFinite(n) && n >= 4096 && n <= 10000000) return Math.round(n);
	}
	return 0;
}

function estimateReasoningRatio(ev, outputTokens, reasoningTokens) {
	if (reasoningTokens > 0 && outputTokens > 0) {
		const r = Math.max(0, Math.min(100, Math.round((reasoningTokens / outputTokens) * 100)));
		return { reasoningPct: r, contentPct: 100 - r, hasBreakdown: true };
	}
	const msg = ev && ev.data && ev.data.message;
	const blocks = msg && Array.isArray(msg.content) ? msg.content : null;
	if (blocks && blocks.length > 0) {
		let thinkLen = 0;
		let bodyLen = 0;
		for (const b of blocks) {
			if (!b || typeof b !== 'object') continue;
			const bt = String(b.type || '').toLowerCase();
			if (bt === 'thinking' || bt === 'reasoning' || bt === 'thought') {
				thinkLen += String(b.thinking || b.text || b.content || '').length;
			} else if (bt === 'text' || bt === 'output_text') {
				bodyLen += String(b.text || b.content || '').length;
			} else if (bt === 'tool_use' || bt === 'tool_call' || bt === 'function_call') {
				bodyLen += JSON.stringify(b.input || b.arguments || '').length + 40;
			}
		}
		if (thinkLen + bodyLen > 0) {
			const r = Math.max(0, Math.min(100, Math.round((thinkLen / (thinkLen + bodyLen)) * 100)));
			return { reasoningPct: r, contentPct: 100 - r, hasBreakdown: true };
		}
	}
	return { reasoningPct: 0, contentPct: 100, hasBreakdown: false };
}

function collectSessionSamples(sessionMeta, events) {
	const samples = [];
	let latestModel = sessionMeta.model || '';
	let lastContextInput = 0;
	let lastContextWindow = 0;
	let lastEventTime = 0;

	if (!Array.isArray(events)) {
		return {
			samples: [],
			lastContextInput: 0,
			lastContextWindow: 0,
			lastEventTime: 0,
			latestModel: latestModel || 'unknown',
			telemetry: null
		};
	}

	// 追踪轮次（按 user/message 或 data.turn 划分）与实时耗时
	let userTurnCount = 0;
	let currentTurnStartTs = 0;
	let currentTurnFirstTokTs = 0;
	let currentTurnEndTs = 0;
	let currentTurnSteps = 0;
	let currentTurnUncached = 0;
	let currentTurnCacheRead = 0;
	let currentTurnCacheWrite = 0;
	let currentTurnOutput = 0;
	let currentTurnReasoning = 0;
	let currentTurnExplicitTotalMs = 0;
	let currentTurnExplicitTtftMs = 0;
	let currentTurnExplicitStreamMs = 0;
	let prevTurnEndContext = 0;
	let lastAssistantEv = null;

	const resetTurn = (ts) => {
		if (lastContextInput > 0) prevTurnEndContext = lastContextInput;
		userTurnCount += 1;
		currentTurnStartTs = ts;
		currentTurnFirstTokTs = 0;
		currentTurnEndTs = ts;
		currentTurnSteps = 0;
		currentTurnUncached = 0;
		currentTurnCacheRead = 0;
		currentTurnCacheWrite = 0;
		currentTurnOutput = 0;
		currentTurnReasoning = 0;
		currentTurnExplicitTotalMs = 0;
		currentTurnExplicitTtftMs = 0;
		currentTurnExplicitStreamMs = 0;
	};

	for (const ev of events) {
		if (!ev || typeof ev !== 'object') continue;
		const rawTime = typeof ev.time === 'string' ? Date.parse(ev.time) : Number(ev.time);
		const evTime = Number.isFinite(rawTime) && rawTime > 0 ? rawTime : 0;

		const cw = extractContextWindowFromEvent(ev);
		if (cw > 0) lastContextWindow = cw;

		if (ev.type === 'request/context' && ev.data && typeof ev.data === 'object') {
			const used = nonNeg(ev.data.totalTokens || ev.data.usedTokens || ev.data.inputTokens || ev.data.tokens);
			if (used > 0) lastContextInput = used;
		}
		if (ev.type === 'session/config' || ev.type === 'session/created' || ev.type === 'model/selected') {
			const m = ev.data && (ev.data.model || ev.data.modelId);
			if (typeof m === 'string' && m.trim()) latestModel = m.trim();
		}
		if (ev.type === 'user/message') {
			resetTurn(evTime || Date.now());
			continue;
		}
		if ((ev.type === 'assistant/delta' || ev.type === 'assistant/thinking' || ev.type === 'llm/first-token') && currentTurnFirstTokTs === 0 && evTime > 0) {
			currentTurnFirstTokTs = evTime;
		}
		if (ev.type !== 'assistant/message') continue;

		const usage = ev.data && ev.data.usage;
		if (typeof usage !== 'object' || usage === null) continue;

		const cacheMiss = nonNeg(usage.inputTokens);
		const cacheRead = nonNeg(usage.cacheReadTokens);
		const cacheWrite = nonNeg(usage.cacheWriteTokens);
		const output = nonNeg(usage.outputTokens);
		const reasoning = nonNeg(usage.reasoningTokens);
		if (cacheMiss === 0 && cacheRead === 0 && cacheWrite === 0 && output === 0) continue;

		const { model, provider } = resolveModelAndProvider(ev, latestModel);
		if (model !== 'unknown') latestModel = model;

		const time = evTime || sessionMeta.createdAt || Date.now();
		if (userTurnCount === 0) resetTurn(time);

		samples.push({
			sessionId: sessionMeta.id,
			sessionTitle: sessionMeta.title,
			isSubagent: sessionMeta.isSubagent,
			model,
			provider,
			time,
			day: localDayKey(time),
			cacheMiss,
			cacheRead,
			cacheWrite,
			output,
			reasoning
		});

		currentTurnSteps += 1;
		currentTurnUncached += cacheMiss;
		currentTurnCacheRead += cacheRead;
		currentTurnCacheWrite += cacheWrite;
		currentTurnOutput += output;
		currentTurnReasoning += reasoning;
		if (time > currentTurnEndTs) currentTurnEndTs = time;
		lastAssistantEv = ev;

		const timing = (ev.data && ev.data.timing) || ev.data || {};
		const durMs = nonNeg(timing.durationMs || timing.elapsedMs || timing.totalMs || usage.durationMs);
		const ttftMs = nonNeg(timing.ttftMs || timing.firstTokenMs || timing.timeToFirstTokenMs);
		const streamMs = nonNeg(timing.streamMs || timing.generationMs);
		if (durMs > 0) currentTurnExplicitTotalMs += durMs;
		if (ttftMs > 0 && currentTurnExplicitTtftMs === 0) currentTurnExplicitTtftMs = ttftMs;
		if (streamMs > 0) currentTurnExplicitStreamMs += streamMs;

		if (time >= lastEventTime) {
			lastEventTime = time;
			lastContextInput = cacheMiss + cacheRead + cacheWrite;
		}
	}

	// 计算当前轮次的船板风实时遥测指标
	let telemetry = null;
	if (samples.length > 0) {
		const wallTotalMs = currentTurnEndTs > currentTurnStartTs ? (currentTurnEndTs - currentTurnStartTs) : 0;
		const totalMs = currentTurnExplicitTotalMs > 0 ? currentTurnExplicitTotalMs : wallTotalMs;
		let ttftMs = currentTurnExplicitTtftMs;
		if (ttftMs === 0 && currentTurnFirstTokTs > currentTurnStartTs && currentTurnStartTs > 0) {
			ttftMs = currentTurnFirstTokTs - currentTurnStartTs;
		}
		let streamMs = currentTurnExplicitStreamMs;
		if (streamMs === 0 && totalMs > 0) {
			streamMs = ttftMs > 0 && totalMs > ttftMs ? (totalMs - ttftMs) : totalMs;
		}
		const e2eTokPerSec = totalMs >= 50 && currentTurnOutput > 0
			? Math.round((currentTurnOutput / (totalMs / 1000)) * 10) / 10
			: 0;
		const streamTokPerSec = streamMs >= 50 && currentTurnOutput > 0
			? Math.round((currentTurnOutput / (streamMs / 1000)) * 10) / 10
			: e2eTokPerSec;

		const turnInput = currentTurnUncached + currentTurnCacheRead + currentTurnCacheWrite;
		const turnCacheHitPercent = turnInput > 0 ? Math.round((currentTurnCacheRead / turnInput) * 1000) / 10 : 0;
		const turnNetDelta = Math.max(0, lastContextInput - prevTurnEndContext) || (currentTurnUncached + currentTurnOutput);
		const ratio = estimateReasoningRatio(lastAssistantEv, currentTurnOutput, currentTurnReasoning);

		telemetry = {
			turnIndex: Math.max(1, userTurnCount),
			turnSteps: currentTurnSteps,
			totalTurns: Math.max(1, userTurnCount),
			totalCalls: samples.length,
			totalMs: Math.round(totalMs),
			ttftMs: Math.round(ttftMs),
			streamMs: Math.round(streamMs),
			streamTokPerSec,
			e2eTokPerSec,
			turnNetDelta,
			turnCacheHitPercent,
			reasoningPercent: ratio.reasoningPct,
			contentPercent: ratio.contentPct,
			hasReasoningBreakdown: ratio.hasBreakdown
		};
	}

	return {
		samples,
		lastContextInput,
		lastContextWindow,
		lastEventTime,
		latestModel: latestModel || 'unknown',
		telemetry
	};
}

function aggregate(now, allSamples, sessionSummaries, titleMap, totalScannedSessions, elapsedMs) {
	// 近 26 周（182 天）逐日桶，供船板风贡献网格 + 近 14 日趋势图复用
	const dailyMap = new Map();
	const todayStart = new Date(now);
	todayStart.setHours(0, 0, 0, 0);
	const todayKey = localDayKey(todayStart.getTime());

	for (let i = 181; i >= 0; i--) {
		const ts = todayStart.getTime() - i * DAY_MS;
		const key = localDayKey(ts);
		dailyMap.set(key, {
			date: key,
			ts,
			uncachedInputTokens: 0,
			cacheReadTokens: 0,
			cacheWriteTokens: 0,
			outputTokens: 0,
			reasoningTokens: 0,
			totalTokens: 0,
			netTokens: 0,
			weightedTokens: 0,
			requests: 0
		});
	}

	// 按 (day, model, provider) 聚合紧凑切片，供前端任意组合筛选（时间窗 × 点击日期 × 点击模型）瞬时联动！
	const sliceMap = new Map();
	const sessionMap = new Map();
	let allTotalTokens = 0;

	for (const s of allSamples) {
		const input = s.cacheMiss + s.cacheRead + s.cacheWrite;
		const total = input + s.output;
		const net = s.cacheMiss + s.output;
		const weighted = calcWeighted(s.cacheMiss, s.cacheRead, s.cacheWrite, s.output);
		allTotalTokens += total;

		const dayBucket = dailyMap.get(s.day);
		if (dayBucket) {
			dayBucket.uncachedInputTokens += s.cacheMiss;
			dayBucket.cacheReadTokens += s.cacheRead;
			dayBucket.cacheWriteTokens += s.cacheWrite;
			dayBucket.outputTokens += s.output;
			dayBucket.reasoningTokens += s.reasoning;
			dayBucket.totalTokens += total;
			dayBucket.netTokens += net;
			dayBucket.weightedTokens += weighted;
			dayBucket.requests += 1;
		}

		const sk = `${s.day}|${s.model}|${s.provider}`;
		let sl = sliceMap.get(sk);
		if (!sl) {
			sl = {
				date: s.day,
				ts: s.time,
				model: s.model,
				provider: s.provider,
				uncached: 0,
				cacheRead: 0,
				cacheWrite: 0,
				output: 0,
				reasoning: 0,
				requests: 0
			};
			sliceMap.set(sk, sl);
		}
		sl.uncached += s.cacheMiss;
		sl.cacheRead += s.cacheRead;
		sl.cacheWrite += s.cacheWrite;
		sl.output += s.output;
		sl.reasoning += s.reasoning;
		sl.requests += 1;
		if (s.time > sl.ts) sl.ts = s.time;

		let sRow = sessionMap.get(s.sessionId);
		if (!sRow) {
			const resolvedTitle = (titleMap && titleMap.get(s.sessionId)) || s.sessionTitle || s.sessionId.slice(0, 12);
			sRow = {
				id: s.sessionId,
				title: resolvedTitle,
				model: s.model,
				provider: s.provider,
				isSubagent: Boolean(s.isSubagent),
				uncached: 0,
				cacheRead: 0,
				cacheWrite: 0,
				inputTokens: 0,
				outputTokens: 0,
				totalTokens: 0,
				weightedTokens: 0,
				requests: 0,
				contextTokens: 0,
				contextLimit: inferContextWindow(s.model),
				lastTime: s.time,
				lastDay: s.day
			};
			sessionMap.set(s.sessionId, sRow);
		}
		sRow.uncached += s.cacheMiss;
		sRow.cacheRead += s.cacheRead;
		sRow.cacheWrite += s.cacheWrite;
		sRow.inputTokens += input;
		sRow.outputTokens += s.output;
		sRow.totalTokens += total;
		sRow.weightedTokens += weighted;
		sRow.requests += 1;
		if (s.time >= sRow.lastTime) {
			sRow.lastTime = s.time;
			sRow.lastDay = s.day;
			sRow.model = s.model;
			sRow.provider = s.provider;
			sRow.contextLimit = inferContextWindow(s.model);
		}
	}

	for (const sum of sessionSummaries) {
		const row = sessionMap.get(sum.id);
		if (row) {
			row.contextTokens = sum.lastContextInput;
			row.contextLimit = sum.lastContextWindow || inferContextWindow(row.model);
			row.telemetry = sum.telemetry || null;
		}
	}

	// 计算今日快捷汇总（供底栏胶囊即时读取）
	const todayBucket = dailyMap.get(todayKey) || {
		uncachedInputTokens: 0, cacheReadTokens: 0, cacheWriteTokens: 0,
		outputTokens: 0, totalTokens: 0, weightedTokens: 0, requests: 0
	};
	const todayInput = todayBucket.uncachedInputTokens + todayBucket.cacheReadTokens + todayBucket.cacheWriteTokens;
	const todaySummary = {
		totalTokens: todayBucket.totalTokens,
		weightedTokens: todayBucket.weightedTokens,
		inputTokens: todayInput,
		outputTokens: todayBucket.outputTokens,
		cacheReadTokens: todayBucket.cacheReadTokens,
		cacheHitPercent: todayInput > 0 ? Math.round((todayBucket.cacheReadTokens / todayInput) * 100) : 0,
		requests: todayBucket.requests
	};

	const sessionsList = [...sessionMap.values()].map((s) => ({
		...s,
		cacheHitPercent: s.inputTokens > 0 ? Math.round((s.cacheRead / s.inputTokens) * 1000) / 10 : 0
	}));

	const topSessions = [...sessionsList]
		.sort((a, b) => b.weightedTokens - a.weightedTokens)
		.slice(0, 15);

	const sessionsById = {};
	for (const s of sessionsList) {
		sessionsById[s.id] = {
			id: s.id,
			model: s.model,
			contextTokens: s.contextTokens,
			contextLimit: s.contextLimit,
			totalTokens: s.totalTokens,
			inputTokens: s.inputTokens,
			outputTokens: s.outputTokens,
			cacheHitPercent: s.cacheHitPercent,
			requests: s.requests,
			telemetry: s.telemetry || null
		};
	}

	let mainSessionCount = 0;
	let subagentSessionCount = 0;
	for (const s of sessionsList) {
		if (s.isSubagent) subagentSessionCount += 1;
		else mainSessionCount += 1;
	}

	let activeSession = null;
	if (sessionSummaries.length > 0) {
		let latest = null;
		for (const item of sessionSummaries) {
			if (!latest || item.lastEventTime > latest.lastEventTime) latest = item;
		}
		if (latest && latest.lastEventTime > 0) {
			const agg = sessionMap.get(latest.id);
			const model = (agg && agg.model) || latest.latestModel;
			activeSession = {
				id: latest.id,
				title: (agg && agg.title) || latest.title,
				model,
				contextTokens: latest.lastContextInput,
				contextLimit: latest.lastContextWindow || inferContextWindow(model),
				totalTokens: agg ? agg.totalTokens : 0,
				inputTokens: agg ? agg.inputTokens : 0,
				outputTokens: agg ? agg.outputTokens : 0,
				cacheHitPercent: agg ? agg.cacheHitPercent : 0,
				requests: agg ? agg.requests : 0,
				telemetry: (agg && agg.telemetry) || latest.telemetry || null,
				lastEventTime: latest.lastEventTime
			};
		}
	}

	return {
		todayKey,
		today: todaySummary,
		daily182: [...dailyMap.values()],
		slices: [...sliceMap.values()],
		topSessions,
		sessionsById,
		meta: {
			scannedSessions: totalScannedSessions,
			attributedSessions: sessionsList.length,
			mainSessionCount,
			subagentSessionCount,
			totalRequests: allSamples.length,
			elapsedMs: Math.round(elapsedMs * 100) / 100
		},
		activeSession,
		_allTotalTokens: allTotalTokens
	};
}

function makeSettingsSchema() {
	const uid = 'dsh-theme-netease-red.settings';
	const snapshot = {
		type: 'object',
		dict: {
			statsEnabled: { type: 'boolean', default: true },
			capsuleEnabled: { type: 'boolean', default: true },
			autoUpdateCheck: { type: 'boolean', default: true },
			mergeSaveTokenPill: { type: 'boolean', default: true }
		},
		meta: {}
	};
	const schema = (value) => {
		const s = value !== null && typeof value === 'object' && !Array.isArray(value) ? value : {};
		return {
			statsEnabled: s.statsEnabled === void 0 ? true : Boolean(s.statsEnabled),
			capsuleEnabled: s.capsuleEnabled === void 0 ? true : Boolean(s.capsuleEnabled),
			autoUpdateCheck: s.autoUpdateCheck === void 0 ? true : Boolean(s.autoUpdateCheck),
			mergeSaveTokenPill: s.mergeSaveTokenPill === void 0 ? true : Boolean(s.mergeSaveTokenPill)
		};
	};
	schema.type = 'object';
	schema.dict = snapshot.dict;
	schema.meta = snapshot.meta;
	schema.toJSON = () => ({ uid, refs: { [uid]: snapshot } });
	return schema;
}

function readBody(req) {
	return new Promise((resolve, reject) => {
		const chunks = [];
		let total = 0;
		req.on('data', (chunk) => {
			total += chunk.length;
			if (total > 65536) {
				reject(new Error('payload too large'));
				return;
			}
			chunks.push(chunk);
		});
		req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
		req.on('error', reject);
	});
}

async function mapConcurrent(items, limit, worker) {
	if (items.length === 0) return;
	let cursor = 0;
	const runners = [];
	const n = Math.min(limit, items.length);
	for (let i = 0; i < n; i++) {
		runners.push((async () => {
			while (cursor < items.length) {
				const idx = cursor++;
				await worker(items[idx]);
			}
		})());
	}
	await Promise.all(runners);
}

function mountWebStats(webCtx, getConnection) {
	let cached = { at: 0, json: null, etag: '', payload: null };
	let invalidated = true;
	let inflight = null;
	let listMemo = { at: 0, value: null };
	const sessionFoldCache = new Map();

	let updateCache = { at: 0, result: null };
	let updateInflight = null;

	let fallbackConfig = {
		statsEnabled: true,
		capsuleEnabled: true,
		autoUpdateCheck: true,
		mergeSaveTokenPill: true
	};
	let scope = null;

	const warn = (msg) => {
		try {
			if (webCtx.logger && typeof webCtx.logger.warn === 'function') {
				webCtx.logger.warn(msg);
			}
		} catch {}
	};

	try {
		if (webCtx.settings && typeof webCtx.settings.register === 'function') {
			scope = webCtx.settings.register('netease-red-theme', makeSettingsSchema());
		}
	} catch (err) {
		warn(`netease-red-theme: settings register fallback: ${String(err)}`);
	}

	const getConfig = () => {
		try {
			const cfg = (scope && typeof scope.get === 'function' ? scope.get() : fallbackConfig) || fallbackConfig;
			return {
				statsEnabled: cfg.statsEnabled !== false,
				capsuleEnabled: cfg.capsuleEnabled !== false,
				autoUpdateCheck: cfg.autoUpdateCheck !== false,
				mergeSaveTokenPill: cfg.mergeSaveTokenPill !== false
			};
		} catch {
			return { ...fallbackConfig };
		}
	};

	const readPersistedEvents = async (id) => {
		const sp = webCtx.sessionPersistence;
		if (!sp) return [];
		if (typeof sp.open === 'function') {
			const handle = await sp.open(id, 'read');
			try {
				const res = await handle.read();
				return (res && Array.isArray(res.events)) ? res.events : [];
			} finally {
				try {
					if (handle && typeof handle.close === 'function') await handle.close();
				} catch {}
			}
		}
		if (typeof sp.inspect === 'function') {
			const res = await sp.inspect(id);
			return (res && Array.isArray(res.events)) ? res.events : [];
		}
		return [];
	};

	const listPersistedSnapshots = async () => {
		const now = Date.now();
		if (listMemo.value && now - listMemo.at < LIST_TTL_MS) return listMemo.value;
		const sp = webCtx.sessionPersistence;
		if (!sp) return [];
		try {
			let value = [];
			if (typeof sp.list === 'function') {
				value = await sp.list();
			} else if (typeof sp.listSnapshots === 'function') {
				value = await sp.listSnapshots();
			}
			listMemo = { at: now, value: Array.isArray(value) ? value : [] };
			return listMemo.value;
		} catch (error) {
			warn(`netease-red-theme: sessionPersistence list failed: ${String(error)}`);
			return listMemo.value || [];
		}
	};

	const readTitles = async (ids) => {
		const titleMap = new Map();
		try {
			const query = typeof webCtx.get === 'function' ? webCtx.get('sessionQuery') : null;
			if (!query || typeof query.readTitleSnapshots !== 'function' || ids.length === 0) return titleMap;
			const rows = await query.readTitleSnapshots(ids.slice(0, 60));
			if (Array.isArray(rows)) {
				for (const item of rows) {
					if (item && item.id && item.title) titleMap.set(String(item.id), String(item.title));
				}
			}
		} catch {}
		return titleMap;
	};

	const checkUpdate = async (force) => {
		const cfg = getConfig();
		const now = Date.now();
		if (!force && !cfg.autoUpdateCheck) {
			return {
				enabled: false,
				currentVersion: PLUGIN_VERSION,
				latestVersion: PLUGIN_VERSION,
				hasUpdate: false,
				releaseUrl: RELEASE_PAGE_URL,
				tgzUrl: RELEASE_TGZ_URL,
				cliCommand: `dsh plugin --profile web add github:${GITHUB_REPO}`,
				checkedAt: now
			};
		}
		if (!force && updateCache.result && now - updateCache.at < UPDATE_CACHE_TTL_MS) {
			return updateCache.result;
		}
		if (updateInflight) return updateInflight;

		updateInflight = (async () => {
			try {
				if (typeof fetch !== 'function') {
					return {
						enabled: true,
						currentVersion: PLUGIN_VERSION,
						latestVersion: PLUGIN_VERSION,
						hasUpdate: false,
						releaseUrl: RELEASE_PAGE_URL,
						tgzUrl: RELEASE_TGZ_URL,
						cliCommand: `dsh plugin --profile web add github:${GITHUB_REPO}`,
						checkedAt: now,
						error: 'fetch unavailable'
					};
				}
				const ac = typeof AbortController === 'function' ? new AbortController() : null;
				const timer = ac ? setTimeout(() => ac.abort(), 5000) : null;
				try {
					const resp = await fetch(RELEASE_API_URL, {
						headers: {
							accept: 'application/vnd.github+json',
							'user-agent': `dsh-theme-netease-red/${PLUGIN_VERSION}`
						},
						signal: ac ? ac.signal : void 0
					});
					if (!resp.ok) {
						throw new Error(resp.status === 404 ? '尚未发布 Release' : `HTTP ${resp.status}`);
					}
					const data = await resp.json();
					const tag = String((data && data.tag_name) || PLUGIN_VERSION).replace(/^v/i, '');
					const assets = Array.isArray(data && data.assets) ? data.assets : [];
					const tgzAsset = assets.find((a) => a && typeof a.name === 'string' && a.name.endsWith('.tgz'));
					const res = {
						enabled: true,
						currentVersion: PLUGIN_VERSION,
						latestVersion: tag,
						hasUpdate: isNewerVersion(tag, PLUGIN_VERSION),
						releaseUrl: (data && data.html_url) || RELEASE_PAGE_URL,
						tgzUrl: (tgzAsset && tgzAsset.browser_download_url) || RELEASE_TGZ_URL,
						cliCommand: `dsh plugin --profile web add github:${GITHUB_REPO}`,
						publishedAt: (data && data.published_at) || '',
						checkedAt: now
					};
					updateCache = { at: now, result: res };
					return res;
				} finally {
					if (timer) clearTimeout(timer);
				}
			} catch (error) {
				return {
					enabled: true,
					currentVersion: PLUGIN_VERSION,
					latestVersion: PLUGIN_VERSION,
					hasUpdate: false,
					releaseUrl: RELEASE_PAGE_URL,
					tgzUrl: RELEASE_TGZ_URL,
					cliCommand: `dsh plugin --profile web add github:${GITHUB_REPO}`,
					checkedAt: now,
					error: String(error && error.message ? error.message : error)
				};
			} finally {
				updateInflight = null;
			}
		})();

		return updateInflight;
	};

	const gather = async () => {
		const samples = [];
		const summaries = [];
		const liveMap = new Map();

		try {
			const live = webCtx.sessions && typeof webCtx.sessions.list === 'function' ? webCtx.sessions.list() : [];
			for (const session of live) {
				if (!session || !session.id) continue;
				liveMap.set(String(session.id), session);
			}
		} catch (error) {
			warn(`netease-red-theme: sessions.list failed: ${String(error)}`);
		}

		const snapshots = await listPersistedSnapshots();
		const entries = [];
		const seen = new Set();

		for (const snap of snapshots) {
			const header = snap && snap.header ? snap.header : snap;
			if (!header || !header.id) continue;
			const id = String(header.id);
			seen.add(id);
			entries.push({
				id,
				header,
				revision: snap && snap.revision !== void 0 ? String(snap.revision) : String(header.updatedAt || 'static')
			});
		}

		for (const [id, session] of liveMap) {
			if (!seen.has(id)) {
				entries.push({
					id,
					header: (session && session.header) || session,
					revision: 'live'
				});
			}
		}

		const activeIds = new Set(entries.map((e) => e.id));
		for (const key of sessionFoldCache.keys()) {
			if (!activeIds.has(key)) sessionFoldCache.delete(key);
		}

		await mapConcurrent(entries, DISK_CONCURRENCY, async (entry) => {
			try {
				const liveSession = liveMap.get(entry.id);
				const cacheKey = liveSession
					? `live:${liveSession.seq !== void 0 ? liveSession.seq : Date.now()}`
					: `rev:${entry.revision}`;

				const hit = sessionFoldCache.get(entry.id);
				if (hit && hit.key === cacheKey) {
					samples.push(...hit.res.samples);
					summaries.push({ id: hit.meta.id, title: hit.meta.title, ...hit.res });
					return;
				}

				let events = [];
				if (liveSession) {
					if (typeof liveSession.snapshotEvents === 'function') {
						events = liveSession.snapshotEvents();
					} else if (Array.isArray(liveSession.events)) {
						events = liveSession.events;
					}
				} else {
					events = await readPersistedEvents(entry.id);
				}

				const h = entry.header || {};
				const meta = {
					id: entry.id,
					title: h.title || h.name || entry.id.slice(0, 12),
					model: h.model || '',
					createdAt: Number(h.createdAt) || 0,
					isSubagent: Boolean(h.parentId || h.parentSession || h.parentSessionId || h.origin === 'subagent' || h.kind === 'subagent')
				};
				const res = collectSessionSamples(meta, events);
				sessionFoldCache.set(entry.id, { key: cacheKey, meta, res });
				samples.push(...res.samples);
				summaries.push({ id: meta.id, title: meta.title, ...res });
			} catch (error) {
				warn(`netease-red-theme: summarize ${entry.id} failed: ${String(error)}`);
			}
		});

		const titleMap = await readTitles(entries.map((e) => e.id));
		return { samples, summaries, titleMap, totalScannedSessions: entries.length };
	};

	const computeSnapshot = async () => {
		const config = getConfig();
		const now = Date.now();
		if (!config.statsEnabled) {
			const payload = { enabled: false, version: PLUGIN_VERSION, config, generatedAt: now };
			const json = JSON.stringify(payload);
			const etag = `W/"off-${config.capsuleEnabled ? 1 : 0}-${config.autoUpdateCheck ? 1 : 0}-${config.mergeSaveTokenPill ? 1 : 0}"`;
			return { payload, json, etag };
		}
		if (cached.payload !== null && !invalidated && now - cached.at < CACHE_TTL_MS) {
			return cached;
		}
		if (inflight) return inflight;

		inflight = (async () => {
			try {
				const t0 = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
				const { samples, summaries, titleMap, totalScannedSessions } = await gather();
				const t1 = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
				const agg = aggregate(now, samples, summaries, titleMap, totalScannedSessions, Math.max(0.1, t1 - t0));
				const totalSig = agg._allTotalTokens;
				delete agg._allTotalTokens;
				const payload = {
					enabled: true,
					version: PLUGIN_VERSION,
					config,
					generatedAt: now,
					...agg
				};
				const json = JSON.stringify(payload);
				const activeSig = payload.activeSession ? `${payload.activeSession.id}:${payload.activeSession.contextTokens}` : 'none';
				const etag = `W/"${totalSig}-${agg.meta.attributedSessions}-${activeSig}-${config.capsuleEnabled ? 1 : 0}-${config.autoUpdateCheck ? 1 : 0}-${config.mergeSaveTokenPill ? 1 : 0}"`;
				cached = { at: now, payload, json, etag };
				invalidated = false;
				return cached;
			} finally {
				inflight = null;
			}
		})();

		return inflight;
	};

	if (typeof webCtx.on === 'function') {
		webCtx.on('session/event', (ev) => {
			const type = ev && (ev.type || (ev.event && ev.event.type));
			if (!type || type === 'assistant/message' || type === 'session/created' || type === 'session/deleted') {
				invalidated = true;
			}
		});
	}

	if (scope && typeof scope.watch === 'function') {
		webCtx.effect(() => scope.watch(() => {
			invalidated = true;
		}), 'netease-red-theme: settings watch');
	}

	webCtx.effect(() => {
		const timer = setTimeout(() => {
			if (getConfig().statsEnabled) {
				computeSnapshot().catch(() => {});
			}
		}, 800);
		if (timer && typeof timer.unref === 'function') timer.unref();
		return () => clearTimeout(timer);
	}, 'netease-red-theme: background warm-up');

	webCtx.effect(() => webCtx.webServer.register({
		kind: 'exact',
		path: '/netease-red/stats',
		handler: async (req, res) => {
			try {
				if (req.method !== 'GET' && req.method !== 'HEAD') {
					res.writeHead(405, { 'content-type': 'application/json; charset=utf-8' });
					res.end(JSON.stringify({ error: 'method not allowed' }));
					return;
				}
				const snap = await computeSnapshot();
				const reqEtag = req.headers && req.headers['if-none-match'];
				if (reqEtag && reqEtag === snap.etag) {
					res.writeHead(304, { etag: snap.etag, 'cache-control': 'no-cache' });
					res.end();
					return;
				}
				res.writeHead(200, {
					'content-type': 'application/json; charset=utf-8',
					'cache-control': 'no-cache',
					etag: snap.etag
				});
				res.end(req.method === 'HEAD' ? '' : snap.json);
			} catch (error) {
				res.writeHead(500, { 'content-type': 'application/json; charset=utf-8' });
				res.end(JSON.stringify({ error: String(error) }));
			}
		}
	}), 'netease-red-theme: stats route');

	webCtx.effect(() => webCtx.webServer.register({
		kind: 'exact',
		path: '/netease-red/update-check',
		handler: async (req, res) => {
			try {
				if (req.method !== 'GET' && req.method !== 'HEAD') {
					res.writeHead(405, { 'content-type': 'application/json; charset=utf-8' });
					res.end(JSON.stringify({ error: 'method not allowed' }));
					return;
				}
				const urlStr = String(req.url || '');
				const forceHdr = req.headers && req.headers['x-ncm-force'];
				const force = forceHdr === '1' || urlStr.includes('force=1');
				const result = await checkUpdate(force);
				res.writeHead(200, {
					'content-type': 'application/json; charset=utf-8',
					'cache-control': 'no-store'
				});
				res.end(req.method === 'HEAD' ? '' : JSON.stringify(result));
			} catch (error) {
				res.writeHead(500, { 'content-type': 'application/json; charset=utf-8' });
				res.end(JSON.stringify({ error: String(error) }));
			}
		}
	}), 'netease-red-theme: update-check route');

	webCtx.effect(() => webCtx.webServer.register({
		kind: 'exact',
		path: '/netease-red/config',
		handler: async (req, res) => {
			const send = (status, body) => {
				res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
				res.end(JSON.stringify(body));
			};
			try {
				const conn = typeof getConnection === 'function' ? getConnection() : null;
				if (conn && typeof conn.requestRejection === 'function') {
					const rejected = conn.requestRejection(req);
					if (rejected) {
						send(403, { error: String(rejected) });
						return;
					}
				}
				if (req.method !== 'POST') {
					send(405, { error: 'method not allowed' });
					return;
				}
				let parsed;
				try {
					parsed = JSON.parse(await readBody(req));
				} catch {
					send(400, { error: 'invalid JSON body' });
					return;
				}
				if (parsed === null || typeof parsed !== 'object') {
					send(400, { error: 'body must be a JSON object' });
					return;
				}
				const current = getConfig();
				const next = { ...current };
				if (typeof parsed.statsEnabled === 'boolean') next.statsEnabled = parsed.statsEnabled;
				if (typeof parsed.capsuleEnabled === 'boolean') next.capsuleEnabled = parsed.capsuleEnabled;
				if (typeof parsed.autoUpdateCheck === 'boolean') next.autoUpdateCheck = parsed.autoUpdateCheck;
				if (typeof parsed.mergeSaveTokenPill === 'boolean') next.mergeSaveTokenPill = parsed.mergeSaveTokenPill;
				fallbackConfig = next;
				if (scope && typeof scope.update === 'function') {
					await scope.update(next);
				}
				invalidated = true;
				cached.payload = null;
				send(200, { ok: true, config: next });
			} catch (error) {
				send(500, { error: String(error) });
			}
		}
	}), 'netease-red-theme: config route');
}

export function apply(ctx) {
	let connectionRef = null;
	if (typeof ctx.inject === 'function') {
		ctx.inject(['connection'], (connCtx) => {
			connectionRef = connCtx.connection;
			connCtx.effect(() => () => { connectionRef = null; });
		});
		ctx.inject(['sessions', 'sessionPersistence', 'webServer', 'settings'], (webCtx) => {
			mountWebStats(webCtx, () => connectionRef);
		});
	} else if (ctx && ctx.webServer && typeof ctx.webServer.register === 'function') {
		mountWebStats(ctx, () => null);
	}
}
