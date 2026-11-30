/**
 * dsh-theme-netease-red — 宿主侧插件（v0.1.7 全面修复版）
 *
 * 修复清单：
 * - 日历日推进构建 182 天桶（修复夏令时 DST 下少一天的问题）
 * - lastEventTime 对所有事件更新 + 轻量 `/netease-red/live` 实时流式端点（按 sessionId 精确查询，不串会话）
 * - 实时追踪 `assistant/delta` / `assistant/thinking` / `llm/first-token` 精确记录 TTFT 与流式耗时，严格区分流式速度与端到端速度
 * - slices 与 daily182 严格统一为近 182 天口径
 * - extractContextWindowFromEvent 仅认明确字段（去除 limit/window/capacity 误匹配）
 * - isNewerVersion 完整支持 SemVer prerelease 比较
 * - readTitles 分批拉取全部会话标题（不截断前 60 条）
 * - 所有路由（/stats /live /update-check /config）统一接入 connection.requestRejection 安全围栏
 * - 移除 /stats 响应中的冗余 sessionsById / topSessions / today，体积大幅瘦身
 * - readBody 超限时主动 destroy 请求防止悬挂连接
 */

export const name = 'netease-red-theme';

const PLUGIN_VERSION = '0.1.7';
const GITHUB_REPO = 'fsk2142/dsh-theme-netease-red';
const RELEASE_API_URL = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;
const RELEASE_TGZ_URL = `https://github.com/${GITHUB_REPO}/releases/latest/download/dsh-theme-netease-red.tgz`;
const RELEASE_PAGE_URL = `https://github.com/${GITHUB_REPO}/releases`;
const UPDATE_CACHE_TTL_MS = 6 * 3600 * 1000;

const CACHE_TTL_MS = 8000;
const LIST_TTL_MS = 15000;
const DISK_CONCURRENCY = 6;
const TITLE_BATCH_SIZE = 60;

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

function calcWeighted(uncached, cacheRead, cacheWrite, output) {
	return Math.round(uncached + cacheRead * 0.1 + cacheWrite * 1.25 + output * 4);
}

/** 完整 SemVer 2.0.0 解析与比较（支持 prerelease 段） */
export function parseSemver(v) {
	const cleaned = String(v || '').trim().replace(/^v/i, '').split('+')[0];
	const m = cleaned.match(/^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$/);
	if (!m) return null;
	const pre = m[4] ? m[4].split('.').map((p) => (/^\d+$/.test(p) ? Number(p) : p)) : [];
	return { major: Number(m[1]), minor: Number(m[2]), patch: Number(m[3]), pre };
}

export function isNewerVersion(latest, current) {
	const a = parseSemver(latest);
	const b = parseSemver(current);
	if (!a || !b) return false;
	if (a.major !== b.major) return a.major > b.major;
	if (a.minor !== b.minor) return a.minor > b.minor;
	if (a.patch !== b.patch) return a.patch > b.patch;
	// 正式版 > 预发布版
	if (a.pre.length === 0 && b.pre.length === 0) return false;
	if (a.pre.length === 0) return true;
	if (b.pre.length === 0) return false;
	const len = Math.max(a.pre.length, b.pre.length);
	for (let i = 0; i < len; i++) {
		if (i >= a.pre.length) return false;
		if (i >= b.pre.length) return true;
		const ai = a.pre[i];
		const bi = b.pre[i];
		if (ai === bi) continue;
		const aNum = typeof ai === 'number';
		const bNum = typeof bi === 'number';
		if (aNum && bNum) return ai > bi;
		if (aNum !== bNum) return !aNum; // SemVer: 字符串标识优先级高于数字标识
		return String(ai) > String(bi);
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

/** 仅提取明确指向模型上下文容量的字段，避免通用名 limit/window/capacity 误匹配 */
export function extractContextWindowFromEvent(ev) {
	const d = ev && ev.data;
	if (!d || typeof d !== 'object') return 0;
	const candidates = [
		d.contextWindow,
		d.contextLength,
		d.maxContextTokens,
		d.maxInputTokens,
		d.context && d.context.contextWindow,
		d.context && d.context.contextLength,
		d.modelInfo && d.modelInfo.contextWindow,
		d.usage && d.usage.contextWindow
	];
	for (const v of candidates) {
		const n = Number(v);
		if (Number.isFinite(n) && n >= 4096 && n <= 10000000) return Math.round(n);
	}
	return 0;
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

function collectSessionSamples(sessionMeta, events, liveStreamState) {
	const samples = [];
	let latestModel = sessionMeta.model || '';
	let lastContextInput = 0;
	let lastContextWindow = 0;
	let lastEventTime = Number(sessionMeta.createdAt) || 0;

	if (!Array.isArray(events)) {
		return {
			samples: [],
			lastContextInput: 0,
			lastContextWindow: 0,
			lastEventTime,
			latestModel: latestModel || 'unknown',
			telemetry: null
		};
	}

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
		// 修复 P0-2：对所有事件更新 lastEventTime，避免新建会话被旧会话抢占
		if (evTime > lastEventTime) lastEventTime = evTime;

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

		lastContextInput = cacheMiss + cacheRead + cacheWrite;
	}

	// 融合实时流式追踪器（修复 P0-3 与流式/端到端速度相同的问题）
	const live = liveStreamState || null;
	const isStreaming = Boolean(live && live.streaming);
	let telemetry = null;

	if (samples.length > 0 || isStreaming) {
		const nowTs = Date.now();
		let totalMs = currentTurnExplicitTotalMs;
		let ttftMs = currentTurnExplicitTtftMs;
		let streamMs = currentTurnExplicitStreamMs;
		let effectiveOutput = currentTurnOutput;

		if (isStreaming && live) {
			const startRef = live.turnStartTs || currentTurnStartTs || nowTs;
			totalMs = Math.max(0, nowTs - startRef);
			if (live.firstTokenTs > startRef) {
				ttftMs = live.firstTokenTs - startRef;
				streamMs = Math.max(0, nowTs - live.firstTokenTs);
			} else {
				ttftMs = 0;
				streamMs = 0;
			}
			// 流式期间尚未落盘 usage 时，按字符数轻量估算已输出 token（约 2.8 字符/token）
			if (live.deltaChars > 0) {
				effectiveOutput = Math.max(effectiveOutput, Math.round(live.deltaChars / 2.8));
			}
		} else {
			if (totalMs === 0 && currentTurnEndTs > currentTurnStartTs && currentTurnStartTs > 0) {
				totalMs = currentTurnEndTs - currentTurnStartTs;
			}
			// 优先采用事件显式 TTFT，其次采用实时追踪器记录的真实 TTFT，再其次采用事件日志里的 firstTokenTs
			if (ttftMs === 0 && live && live.lastCompletedTtftMs > 0) {
				ttftMs = live.lastCompletedTtftMs;
			}
			if (ttftMs === 0 && currentTurnFirstTokTs > currentTurnStartTs && currentTurnStartTs > 0) {
				ttftMs = currentTurnFirstTokTs - currentTurnStartTs;
			}
			if (streamMs === 0 && live && live.lastCompletedStreamMs > 0) {
				streamMs = live.lastCompletedStreamMs;
			}
			if (streamMs === 0 && ttftMs > 0 && totalMs > ttftMs) {
				streamMs = totalMs - ttftMs;
			}
		}

		const e2eTokPerSec = totalMs >= 50 && effectiveOutput > 0
			? Math.round((effectiveOutput / (totalMs / 1000)) * 10) / 10
			: 0;
		// 仅当具备独立 streamMs（区别于 totalMs）时才计算独立流式速度，否则置 0 显示「—」，避免与端到端速度重复
		const hasDistinctStream = streamMs >= 50 && (ttftMs > 0 || (totalMs > 0 && Math.abs(totalMs - streamMs) >= 50));
		const streamTokPerSec = hasDistinctStream && effectiveOutput > 0
			? Math.round((effectiveOutput / (streamMs / 1000)) * 10) / 10
			: 0;

		const turnInput = currentTurnUncached + currentTurnCacheRead + currentTurnCacheWrite;
		const turnCacheHitPercent = turnInput > 0 ? Math.round((currentTurnCacheRead / turnInput) * 1000) / 10 : 0;
		const turnNetDelta = Math.max(0, lastContextInput - prevTurnEndContext) || (currentTurnUncached + currentTurnOutput);
		const ratio = estimateReasoningRatio(lastAssistantEv, currentTurnOutput, currentTurnReasoning);

		telemetry = {
			streaming: isStreaming,
			turnIndex: Math.max(1, userTurnCount),
			turnSteps: currentTurnSteps,
			totalTurns: Math.max(1, userTurnCount),
			totalCalls: samples.length,
			totalMs: Math.round(totalMs),
			ttftMs: Math.round(ttftMs),
			streamMs: Math.round(hasDistinctStream ? streamMs : 0),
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

/** 按日历日推进构建精确 N 天桶（彻底免疫夏令时 DST 23h/25h 漂移） */
export function buildDailyDays(now, days) {
	const d0 = new Date(now);
	const y = d0.getFullYear();
	const m = d0.getMonth();
	const day = d0.getDate();
	const map = new Map();
	for (let i = days - 1; i >= 0; i--) {
		const cur = new Date(y, m, day - i, 0, 0, 0, 0);
		const key = localDayKey(cur.getTime());
		map.set(key, {
			date: key,
			ts: cur.getTime(),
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
	return map;
}

export function buildDaily182(now) {
	return buildDailyDays(now, 182);
}

export function buildDaily365(now) {
	return buildDailyDays(now, 365);
}

export function aggregate(now, allSamples, sessionSummaries, titleMap, totalScannedSessions, elapsedMs) {
	const daily365Map = buildDaily365(now);
	const daily182Map = buildDaily182(now);
	const todayKey = localDayKey(now);

	const sliceMap = new Map();
	const sessionMap = new Map();
	let allTotalTokens = 0;

	const addToBucket = (bucket, s, total, net, weighted) => {
		bucket.uncachedInputTokens += s.cacheMiss;
		bucket.cacheReadTokens += s.cacheRead;
		bucket.cacheWriteTokens += s.cacheWrite;
		bucket.outputTokens += s.output;
		bucket.reasoningTokens += s.reasoning;
		bucket.totalTokens += total;
		bucket.netTokens += net;
		bucket.weightedTokens += weighted;
		bucket.requests += 1;
	};

	for (const s of allSamples) {
		// slices 与 daily365 严格统一为近一年（365 天）口径，daily182 同步精确维护近半年（182 天）桶
		const dayBucket = daily365Map.get(s.day);
		if (!dayBucket) continue;

		const input = s.cacheMiss + s.cacheRead + s.cacheWrite;
		const total = input + s.output;
		const net = s.cacheMiss + s.output;
		const weighted = calcWeighted(s.cacheMiss, s.cacheRead, s.cacheWrite, s.output);
		allTotalTokens += total;

		addToBucket(dayBucket, s, total, net, weighted);
		const bucket182 = daily182Map.get(s.day);
		if (bucket182) addToBucket(bucket182, s, total, net, weighted);

		const sk = `${s.day}|${s.model}|${s.provider}`;
		let sl = sliceMap.get(sk);
		if (!sl) {
			sl = {
				date: s.day,
				ts: dayBucket.ts,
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

		let sRow = sessionMap.get(s.sessionId);
		if (!sRow) {
			const resolvedTitle = (titleMap && titleMap.get(s.sessionId)) || s.sessionTitle || s.sessionId.slice(0, 12);
			sRow = {
				id: s.sessionId,
				title: resolvedTitle,
				model: s.model,
				isSubagent: Boolean(s.isSubagent),
				inputTokens: 0,
				cacheRead: 0,
				requests: 0,
				lastTime: s.time
			};
			sessionMap.set(s.sessionId, sRow);
		}
		sRow.inputTokens += input;
		sRow.cacheRead += s.cacheRead;
		sRow.requests += 1;
		if (s.time >= sRow.lastTime) {
			sRow.lastTime = s.time;
			sRow.model = s.model;
		}
	}

	let mainSessionCount = 0;
	let subagentSessionCount = 0;
	for (const s of sessionMap.values()) {
		if (s.isSubagent) subagentSessionCount += 1;
		else mainSessionCount += 1;
	}

	return {
		todayKey,
		daily182: [...daily182Map.values()],
		daily365: [...daily365Map.values()],
		slices: [...sliceMap.values()],
		meta: {
			scannedSessions: totalScannedSessions,
			attributedSessions: sessionMap.size,
			mainSessionCount,
			subagentSessionCount,
			totalRequests: [...sliceMap.values()].reduce((acc, x) => acc + x.requests, 0),
			elapsedMs: Math.round(elapsedMs * 100) / 100
		},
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

/** 修复 P2-17：超过 64KB 时主动 destroy 请求，避免悬挂连接 */
export function readBody(req) {
	return new Promise((resolve, reject) => {
		const chunks = [];
		let total = 0;
		let settled = false;
		const fail = (err) => {
			if (settled) return;
			settled = true;
			try {
				if (typeof req.destroy === 'function') req.destroy();
			} catch {}
			reject(err);
		};
		req.on('data', (chunk) => {
			if (settled) return;
			total += chunk.length;
			if (total > 65536) {
				fail(new Error('payload too large'));
				return;
			}
			chunks.push(chunk);
		});
		req.on('end', () => {
			if (settled) return;
			settled = true;
			resolve(Buffer.concat(chunks).toString('utf8'));
		});
		req.on('error', fail);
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

/** 修复 P1-9：分批拉取全部会话标题，不再截断前 60 条 */
export async function readAllTitles(query, ids) {
	const titleMap = new Map();
	if (!query || typeof query.readTitleSnapshots !== 'function' || !Array.isArray(ids) || ids.length === 0) {
		return titleMap;
	}
	for (let i = 0; i < ids.length; i += TITLE_BATCH_SIZE) {
		const batch = ids.slice(i, i + TITLE_BATCH_SIZE);
		try {
			const rows = await query.readTitleSnapshots(batch);
			if (Array.isArray(rows)) {
				for (const item of rows) {
					if (item && item.id && item.title) titleMap.set(String(item.id), String(item.title));
				}
			}
		} catch {}
	}
	return titleMap;
}

function mountWebStats(webCtx, getConnection) {
	let cached = { at: 0, json: null, etag: '', payload: null };
	let invalidated = true;
	let inflight = null;
	let listMemo = { at: 0, value: null };
	const sessionFoldCache = new Map();
	// 实时流式遥测追踪器：sessionId -> { streaming, turnStartTs, firstTokenTs, deltaChars, lastCompletedTtftMs, lastCompletedStreamMs }
	const liveStreamMap = new Map();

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
			if (webCtx.logger && typeof webCtx.logger.warn === 'function') webCtx.logger.warn(msg);
		} catch {}
	};

	const checkSecurity = (req, res) => {
		const conn = typeof getConnection === 'function' ? getConnection() : null;
		if (conn && typeof conn.requestRejection === 'function') {
			const rejected = conn.requestRejection(req);
			if (rejected) {
				res.writeHead(403, { 'content-type': 'application/json; charset=utf-8' });
				res.end(JSON.stringify({ error: String(rejected) }));
				return false;
			}
		}
		return true;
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
			if (typeof sp.list === 'function') value = await sp.list();
			else if (typeof sp.listSnapshots === 'function') value = await sp.listSnapshots();
			listMemo = { at: now, value: Array.isArray(value) ? value : [] };
			return listMemo.value;
		} catch (error) {
			warn(`netease-red-theme: sessionPersistence list failed: ${String(error)}`);
			return listMemo.value || [];
		}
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
					if (!resp.ok) throw new Error(resp.status === 404 ? '尚未发布 Release' : `HTTP ${resp.status}`);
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
				const st = liveStreamMap.get(entry.id) || null;
				const cacheKey = liveSession
					? `live:${liveSession.seq !== void 0 ? liveSession.seq : Date.now()}:${st && st.streaming ? st.deltaChars : 0}`
					: `rev:${entry.revision}`;

				const hit = sessionFoldCache.get(entry.id);
				if (hit && hit.key === cacheKey) {
					samples.push(...hit.res.samples);
					summaries.push({ id: hit.meta.id, title: hit.meta.title, ...hit.res });
					return;
				}

				let events = [];
				if (liveSession) {
					if (typeof liveSession.snapshotEvents === 'function') events = liveSession.snapshotEvents();
					else if (Array.isArray(liveSession.events)) events = liveSession.events;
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
				const res = collectSessionSamples(meta, events, st);
				sessionFoldCache.set(entry.id, { key: cacheKey, meta, res });
				samples.push(...res.samples);
				summaries.push({ id: meta.id, title: meta.title, ...res });
			} catch (error) {
				warn(`netease-red-theme: summarize ${entry.id} failed: ${String(error)}`);
			}
		});

		const query = typeof webCtx.get === 'function' ? webCtx.get('sessionQuery') : null;
		const titleMap = await readAllTitles(query, entries.map((e) => e.id));
		return { samples, summaries, titleMap, totalScannedSessions: entries.length };
	};

	/** 轻量单会话实时遥测端点（只读目标 sessionId，响应体 < 500B，流式期间毫秒级刷新） */
	const buildLiveSessionPayload = async (sessionId) => {
		const config = getConfig();
		if (!config.statsEnabled) return { enabled: false, config, session: null };
		if (!sessionId) return { enabled: true, config, session: null };

		let targetLive = null;
		try {
			const live = webCtx.sessions && typeof webCtx.sessions.list === 'function' ? webCtx.sessions.list() : [];
			targetLive = live.find((s) => s && String(s.id) === sessionId) || null;
		} catch {}

		let events = [];
		let header = (targetLive && targetLive.header) || targetLive || {};
		if (targetLive) {
			events = typeof targetLive.snapshotEvents === 'function'
				? targetLive.snapshotEvents()
				: (Array.isArray(targetLive.events) ? targetLive.events : []);
		} else {
			try {
				events = await readPersistedEvents(sessionId);
			} catch {
				return { enabled: true, config, session: null };
			}
		}

		const st = liveStreamMap.get(sessionId) || null;
		const meta = {
			id: sessionId,
			title: header.title || header.name || sessionId.slice(0, 12),
			model: header.model || '',
			createdAt: Number(header.createdAt) || 0,
			isSubagent: Boolean(header.parentId || header.parentSession || header.parentSessionId || header.origin === 'subagent')
		};
		const res = collectSessionSamples(meta, events, st);
		if (res.samples.length === 0 && !(st && st.streaming)) {
			return {
				enabled: true,
				config,
				session: {
					id: sessionId,
					model: res.latestModel,
					hasUsage: false,
					contextTokens: res.lastContextInput,
					contextLimit: res.lastContextWindow || inferContextWindow(res.latestModel),
					cacheHitPercent: 0,
					telemetry: null
				}
			};
		}

		let totIn = 0, totCR = 0;
		for (const s of res.samples) {
			totIn += s.cacheMiss + s.cacheRead + s.cacheWrite;
			totCR += s.cacheRead;
		}
		const avgCache = totIn > 0 ? Math.round((totCR / totIn) * 1000) / 10 : 0;

		return {
			enabled: true,
			config,
			session: {
				id: sessionId,
				model: res.latestModel,
				hasUsage: res.samples.length > 0 || Boolean(st && st.streaming),
				contextTokens: res.lastContextInput,
				contextLimit: res.lastContextWindow || inferContextWindow(res.latestModel),
				cacheHitPercent: avgCache,
				telemetry: res.telemetry
			}
		};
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
				let liveDeltaSig = 0;
				for (const v of liveStreamMap.values()) {
					if (v.streaming) liveDeltaSig += v.deltaChars + 1;
				}
				const etag = `W/"${totalSig}-${agg.meta.attributedSessions}-${liveDeltaSig}-${config.capsuleEnabled ? 1 : 0}-${config.autoUpdateCheck ? 1 : 0}-${config.mergeSaveTokenPill ? 1 : 0}"`;
				cached = { at: now, payload, json, etag };
				invalidated = false;
				return cached;
			} finally {
				inflight = null;
			}
		})();

		return inflight;
	};

	// 修复 P0-3：完整监听流式事件，实时追踪 TTFT / streamMs / deltaChars 并触发失效
	if (typeof webCtx.on === 'function') {
		webCtx.on('session/event', (payload) => {
			const ev = (payload && payload.event) || payload;
			const type = ev && ev.type;
			const sid = String((payload && (payload.sessionId || payload.id)) || (ev && (ev.sessionId || (ev.data && ev.data.sessionId))) || '');
			const nowTs = Date.now();

			if (sid) {
				let st = liveStreamMap.get(sid);
				if (!st) {
					st = { streaming: false, turnStartTs: 0, firstTokenTs: 0, deltaChars: 0, lastCompletedTtftMs: 0, lastCompletedStreamMs: 0 };
					liveStreamMap.set(sid, st);
				}
				if (type === 'user/message') {
					st.streaming = true;
					st.turnStartTs = nowTs;
					st.firstTokenTs = 0;
					st.deltaChars = 0;
					st.lastCompletedTtftMs = 0;
					st.lastCompletedStreamMs = 0;
				} else if (type === 'assistant/delta' || type === 'assistant/thinking' || type === 'llm/first-token') {
					if (!st.streaming) {
						st.streaming = true;
						if (!st.turnStartTs) st.turnStartTs = nowTs;
					}
					if (!st.firstTokenTs) st.firstTokenTs = nowTs;
					const text = ev && ev.data && (ev.data.delta || ev.data.text || ev.data.content || ev.data.thinking);
					if (typeof text === 'string') st.deltaChars += text.length;
					else st.deltaChars += 4;
				} else if (type === 'assistant/message') {
					if (st.turnStartTs > 0 && st.firstTokenTs > st.turnStartTs) {
						st.lastCompletedTtftMs = st.firstTokenTs - st.turnStartTs;
						st.lastCompletedStreamMs = Math.max(0, nowTs - st.firstTokenTs);
					}
					st.streaming = false;
				}
			}

			if (!type || type === 'assistant/message' || type === 'assistant/delta' || type === 'assistant/thinking' || type === 'llm/first-token' || type === 'user/message' || type === 'session/created' || type === 'session/deleted') {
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
			if (getConfig().statsEnabled) computeSnapshot().catch(() => {});
		}, 800);
		if (timer && typeof timer.unref === 'function') timer.unref();
		return () => clearTimeout(timer);
	}, 'netease-red-theme: background warm-up');

	// 路由 1：看板聚合统计（接入 requestRejection 安全围栏）
	webCtx.effect(() => webCtx.webServer.register({
		kind: 'exact',
		path: '/netease-red/stats',
		handler: async (req, res) => {
			try {
				if (!checkSecurity(req, res)) return;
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

	// 路由 2：轻量单会话实时遥测（供底栏胶囊高速轮询，<500B，不串会话）
	webCtx.effect(() => webCtx.webServer.register({
		kind: 'exact',
		path: '/netease-red/live',
		handler: async (req, res) => {
			try {
				if (!checkSecurity(req, res)) return;
				if (req.method !== 'GET' && req.method !== 'HEAD') {
					res.writeHead(405, { 'content-type': 'application/json; charset=utf-8' });
					res.end(JSON.stringify({ error: 'method not allowed' }));
					return;
				}
				const hdrSid = req.headers && req.headers['x-ncm-session-id'];
				let sid = typeof hdrSid === 'string' ? hdrSid.trim() : '';
				if (!sid && req.url && String(req.url).includes('sessionId=')) {
					const m = String(req.url).match(/[?&]sessionId=([^&]+)/);
					if (m) sid = decodeURIComponent(m[1]);
				}
				const payload = await buildLiveSessionPayload(sid);
				res.writeHead(200, {
					'content-type': 'application/json; charset=utf-8',
					'cache-control': 'no-store'
				});
				res.end(req.method === 'HEAD' ? '' : JSON.stringify(payload));
			} catch (error) {
				res.writeHead(500, { 'content-type': 'application/json; charset=utf-8' });
				res.end(JSON.stringify({ error: String(error) }));
			}
		}
	}), 'netease-red-theme: live route');

	// 路由 3：更新检测（接入 requestRejection 安全围栏）
	webCtx.effect(() => webCtx.webServer.register({
		kind: 'exact',
		path: '/netease-red/update-check',
		handler: async (req, res) => {
			try {
				if (!checkSecurity(req, res)) return;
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

	// 路由 4：配置写入（接入 requestRejection 安全围栏）
	webCtx.effect(() => webCtx.webServer.register({
		kind: 'exact',
		path: '/netease-red/config',
		handler: async (req, res) => {
			const send = (status, body) => {
				res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
				res.end(JSON.stringify(body));
			};
			try {
				if (!checkSecurity(req, res)) return;
				if (req.method !== 'POST') {
					send(405, { error: 'method not allowed' });
					return;
				}
				let parsed;
				try {
					parsed = JSON.parse(await readBody(req));
				} catch (err) {
					const isTooLarge = String(err && err.message).includes('too large');
					send(isTooLarge ? 413 : 400, { error: isTooLarge ? 'payload too large' : 'invalid JSON body' });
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
