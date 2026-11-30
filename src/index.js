/**
 * dsh-theme-netease-red — 宿主侧插件（Node.js / Cordis，高隔离防冲突 + 自动更新检测版）
 *
 * 新增自动更新检测：
 * - 设置项 `autoUpdateCheck`（默认 true，可在设置页随时一键关闭）
 * - `GET /netease-red/update-check`：查询 GitHub Releases 最新版本（6 小时内存缓存，?force=1 强制刷新，5s 超时防卡死）
 */

export const name = 'netease-red-theme';

const PLUGIN_VERSION = '0.1.1';
const GITHUB_REPO = 'fsk2142/dsh-theme-netease-red';
const RELEASE_API_URL = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;
const RELEASE_TGZ_URL = `https://github.com/${GITHUB_REPO}/releases/latest/download/dsh-theme-netease-red.tgz`;
const RELEASE_PAGE_URL = `https://github.com/${GITHUB_REPO}/releases`;
const UPDATE_CACHE_TTL_MS = 6 * 3600 * 1000;

const DAY_MS = 86400000;
const CACHE_TTL_MS = 10000;
const DISK_CONCURRENCY = 6;

function nonNeg(value) {
	return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : 0;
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

function windowDefs(now) {
	const today = new Date(now);
	today.setHours(0, 0, 0, 0);
	return [
		{ id: 'all', from: 0 },
		{ id: 'today', from: today.getTime() },
		{ id: '3d', from: now - 3 * DAY_MS },
		{ id: '7d', from: now - 7 * DAY_MS },
		{ id: '15d', from: now - 15 * DAY_MS },
		{ id: '30d', from: now - 30 * DAY_MS },
		{ id: '180d', from: now - 180 * DAY_MS }
	];
}

function resolveModelName(ev, fallbackModel) {
	const d = ev && ev.data ? ev.data : {};
	const candidate =
		d.model ||
		d.modelId ||
		(d.usage && (d.usage.model || d.usage.modelId)) ||
		(d.provider && d.modelName ? `${d.provider}/${d.modelName}` : '') ||
		fallbackModel;
	return typeof candidate === 'string' && candidate.trim() ? candidate.trim() : 'unknown';
}

function snapshotStamp(header) {
	if (!header || typeof header !== 'object') return '';
	const parts = [
		header.updatedAt,
		header.lastModified,
		header.mtime,
		header.eventCount,
		header.size,
		header.revision,
		header.version
	];
	const sig = parts.filter((x) => x !== void 0 && x !== null).join(':');
	return sig || 'static';
}

function collectSessionSamples(sessionMeta, events) {
	const lastByStep = new Map();
	let latestModel = sessionMeta.model || '';
	let lastContextInput = 0;
	let lastEventTime = 0;

	if (!Array.isArray(events)) {
		return { samples: [], lastContextInput: 0, lastEventTime: 0, latestModel: latestModel || 'unknown' };
	}

	for (const ev of events) {
		if (!ev || typeof ev !== 'object') continue;
		if (ev.type === 'session/config' || ev.type === 'session/created' || ev.type === 'model/selected') {
			const m = ev.data && (ev.data.model || ev.data.modelId);
			if (typeof m === 'string' && m.trim()) latestModel = m.trim();
		}
		if (ev.type !== 'assistant/message') continue;
		const usage = ev.data && ev.data.usage;
		if (typeof usage !== 'object' || usage === null) continue;

		const input = usage.inputTokens;
		const output = usage.outputTokens;
		if (typeof input !== 'number' || !Number.isFinite(input) || input < 0) continue;
		if (typeof output !== 'number' || !Number.isFinite(output) || output < 0) continue;

		const model = resolveModelName(ev, latestModel);
		if (model !== 'unknown') latestModel = model;

		const turn = ev.data && ev.data.turn !== void 0 ? ev.data.turn : '0';
		const step = ev.data && ev.data.step !== void 0 ? ev.data.step : String(lastByStep.size);
		const time = typeof ev.time === 'number' && Number.isFinite(ev.time) ? ev.time : Date.now();

		lastByStep.set(`${String(turn)}:${String(step)}`, {
			sessionId: sessionMeta.id,
			sessionTitle: sessionMeta.title,
			isSubagent: sessionMeta.isSubagent,
			model,
			time,
			usage
		});

		if (time >= lastEventTime) {
			lastEventTime = time;
			lastContextInput = input + nonNeg(usage.cacheWriteTokens);
		}
	}

	return {
		samples: [...lastByStep.values()],
		lastContextInput,
		lastEventTime,
		latestModel: latestModel || 'unknown'
	};
}

function aggregate(now, allSamples, sessionSummaries) {
	const windows = windowDefs(now).map((w) => ({
		...w,
		uncached: 0,
		cacheRead: 0,
		cacheWrite: 0,
		output: 0,
		reasoning: 0,
		requests: 0,
		cacheHitRequests: 0
	}));

	const dailyMap = new Map();
	const todayStart = new Date(now);
	todayStart.setHours(0, 0, 0, 0);
	for (let i = 13; i >= 0; i--) {
		const key = localDayKey(todayStart.getTime() - i * DAY_MS);
		dailyMap.set(key, {
			date: key,
			uncachedInputTokens: 0,
			cacheReadTokens: 0,
			cacheWriteTokens: 0,
			outputTokens: 0,
			totalTokens: 0,
			requests: 0
		});
	}

	const modelMap = new Map();
	const sessionMap = new Map();
	let allTotalTokens = 0;

	for (const sample of allSamples) {
		const cacheRead = nonNeg(sample.usage.cacheReadTokens);
		const cacheWrite = nonNeg(sample.usage.cacheWriteTokens);
		const uncached = Math.max(0, sample.usage.inputTokens - cacheRead);
		const output = Math.max(0, sample.usage.outputTokens);
		const reasoning = nonNeg(sample.usage.reasoningTokens);
		const input = uncached + cacheRead + cacheWrite;
		const total = input + output;
		allTotalTokens += total;

		for (const w of windows) {
			if (sample.time < w.from) continue;
			w.uncached += uncached;
			w.cacheRead += cacheRead;
			w.cacheWrite += cacheWrite;
			w.output += output;
			w.reasoning += reasoning;
			w.requests += 1;
			if (cacheRead > 0) w.cacheHitRequests += 1;
		}

		const dayBucket = dailyMap.get(localDayKey(sample.time));
		if (dayBucket) {
			dayBucket.uncachedInputTokens += uncached;
			dayBucket.cacheReadTokens += cacheRead;
			dayBucket.cacheWriteTokens += cacheWrite;
			dayBucket.outputTokens += output;
			dayBucket.totalTokens += total;
			dayBucket.requests += 1;
		}

		let mRow = modelMap.get(sample.model);
		if (!mRow) {
			mRow = {
				model: sample.model,
				uncachedInputTokens: 0,
				cacheReadTokens: 0,
				cacheWriteTokens: 0,
				outputTokens: 0,
				inputTokens: 0,
				totalTokens: 0,
				requests: 0
			};
			modelMap.set(sample.model, mRow);
		}
		mRow.uncachedInputTokens += uncached;
		mRow.cacheReadTokens += cacheRead;
		mRow.cacheWriteTokens += cacheWrite;
		mRow.outputTokens += output;
		mRow.inputTokens += input;
		mRow.totalTokens += total;
		mRow.requests += 1;

		let sRow = sessionMap.get(sample.sessionId);
		if (!sRow) {
			sRow = {
				id: sample.sessionId,
				title: sample.sessionTitle || sample.sessionId.slice(0, 12),
				model: sample.model,
				isSubagent: Boolean(sample.isSubagent),
				inputTokens: 0,
				outputTokens: 0,
				cacheReadTokens: 0,
				totalTokens: 0,
				requests: 0,
				lastTime: sample.time
			};
			sessionMap.set(sample.sessionId, sRow);
		}
		sRow.inputTokens += input;
		sRow.outputTokens += output;
		sRow.cacheReadTokens += cacheRead;
		sRow.totalTokens += total;
		sRow.requests += 1;
		if (sample.time >= sRow.lastTime) {
			sRow.lastTime = sample.time;
			sRow.model = sample.model;
		}
	}

	const formattedWindows = windows.map((w) => {
		const input = w.uncached + w.cacheRead + w.cacheWrite;
		return {
			id: w.id,
			from: w.from,
			to: now,
			totalTokens: input + w.output,
			inputTokens: input,
			outputTokens: w.output,
			uncachedInputTokens: w.uncached,
			cacheReadTokens: w.cacheRead,
			cacheWriteTokens: w.cacheWrite,
			reasoningTokens: w.reasoning,
			requests: w.requests,
			cacheHitRequests: w.cacheHitRequests,
			cacheHitPercent: input > 0 ? Math.round((w.cacheRead / input) * 100) : 0
		};
	});

	const models = [...modelMap.values()]
		.sort((a, b) => b.totalTokens - a.totalTokens)
		.map((m) => ({
			...m,
			cacheHitPercent: m.inputTokens > 0 ? Math.round((m.cacheReadTokens / m.inputTokens) * 100) : 0,
			sharePercent: allTotalTokens > 0 ? Math.round((m.totalTokens / allTotalTokens) * 1000) / 10 : 0
		}));

	const sessionsList = [...sessionMap.values()].map((s) => ({
		...s,
		cacheHitPercent: s.inputTokens > 0 ? Math.round((s.cacheReadTokens / s.inputTokens) * 100) : 0
	}));

	const topSessions = [...sessionsList]
		.sort((a, b) => b.totalTokens - a.totalTokens)
		.slice(0, 12);

	let mainSessionCount = 0;
	let subagentSessionCount = 0;
	let mainSessionTokens = 0;
	let subagentSessionTokens = 0;
	for (const s of sessionsList) {
		if (s.isSubagent) {
			subagentSessionCount += 1;
			subagentSessionTokens += s.totalTokens;
		} else {
			mainSessionCount += 1;
			mainSessionTokens += s.totalTokens;
		}
	}

	let activeSession = null;
	if (sessionSummaries.length > 0) {
		let latest = null;
		for (const item of sessionSummaries) {
			if (!latest || item.lastEventTime > latest.lastEventTime) latest = item;
		}
		if (latest && latest.lastEventTime > 0) {
			const agg = sessionMap.get(latest.id);
			activeSession = {
				id: latest.id,
				title: latest.title,
				model: latest.latestModel,
				contextTokens: latest.lastContextInput,
				totalTokens: agg ? agg.totalTokens : 0,
				outputTokens: agg ? agg.outputTokens : 0,
				cacheHitPercent: agg ? agg.cacheHitPercent : 0,
				requests: agg ? agg.requests : 0,
				lastEventTime: latest.lastEventTime
			};
		}
	}

	return {
		windows: formattedWindows,
		daily: [...dailyMap.values()],
		models,
		topSessions,
		sessionSplit: {
			totalSessions: sessionsList.length,
			mainSessionCount,
			subagentSessionCount,
			mainSessionTokens,
			subagentSessionTokens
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
			contextWindowLimit: { type: 'number', default: 128000 }
		},
		meta: {}
	};
	const schema = (value) => {
		const s = value !== null && typeof value === 'object' && !Array.isArray(value) ? value : {};
		const limitRaw = Number(s.contextWindowLimit);
		const contextWindowLimit = Number.isFinite(limitRaw) && limitRaw >= 8192 && limitRaw <= 2000000 ? Math.round(limitRaw) : 128000;
		return {
			statsEnabled: s.statsEnabled === void 0 ? true : Boolean(s.statsEnabled),
			capsuleEnabled: s.capsuleEnabled === void 0 ? true : Boolean(s.capsuleEnabled),
			autoUpdateCheck: s.autoUpdateCheck === void 0 ? true : Boolean(s.autoUpdateCheck),
			contextWindowLimit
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
	const diskSessionCache = new Map();

	let updateCache = { at: 0, result: null };
	let updateInflight = null;

	let fallbackConfig = {
		statsEnabled: true,
		capsuleEnabled: true,
		autoUpdateCheck: true,
		contextWindowLimit: 128000
	};
	let scope = null;

	try {
		if (webCtx.settings && typeof webCtx.settings.register === 'function') {
			scope = webCtx.settings.register('netease-red-theme', makeSettingsSchema());
		}
	} catch (err) {
		if (webCtx.logger && typeof webCtx.logger.warn === 'function') {
			webCtx.logger.warn(`netease-red-theme: settings register fallback: ${String(err)}`);
		}
	}

	const getConfig = () => {
		try {
			const cfg = (scope && typeof scope.get === 'function' ? scope.get() : fallbackConfig) || fallbackConfig;
			return {
				statsEnabled: cfg.statsEnabled !== false,
				capsuleEnabled: cfg.capsuleEnabled !== false,
				autoUpdateCheck: cfg.autoUpdateCheck !== false,
				contextWindowLimit: typeof cfg.contextWindowLimit === 'number' && cfg.contextWindowLimit >= 8192 ? cfg.contextWindowLimit : 128000
			};
		} catch {
			return { ...fallbackConfig };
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
		const liveIds = new Set();

		try {
			const live = webCtx.sessions && typeof webCtx.sessions.list === 'function' ? webCtx.sessions.list() : [];
			for (const session of live) {
				if (!session || !session.id) continue;
				liveIds.add(session.id);
				const meta = {
					id: session.id,
					title: session.title || session.name || session.id.slice(0, 12),
					model: session.model || '',
					isSubagent: Boolean(session.parentId || session.parentSessionId || session.kind === 'subagent')
				};
				const res = collectSessionSamples(meta, session.events);
				samples.push(...res.samples);
				summaries.push({ id: meta.id, title: meta.title, ...res });
				diskSessionCache.delete(session.id);
			}
		} catch (error) {
			if (webCtx.logger && typeof webCtx.logger.warn === 'function') {
				webCtx.logger.warn(`netease-red-theme: sessions.list failed: ${String(error)}`);
			}
		}

		let snapshots = [];
		try {
			if (webCtx.sessionPersistence && typeof webCtx.sessionPersistence.listSnapshots === 'function') {
				snapshots = await webCtx.sessionPersistence.listSnapshots();
			}
		} catch (error) {
			if (webCtx.logger && typeof webCtx.logger.warn === 'function') {
				webCtx.logger.warn(`netease-red-theme: listSnapshots failed: ${String(error)}`);
			}
		}

		const presentDiskIds = new Set();
		const toInspect = [];

		for (const snapshot of snapshots) {
			const header = snapshot && snapshot.header ? snapshot.header : snapshot;
			if (!header || !header.id || liveIds.has(header.id)) continue;
			presentDiskIds.add(header.id);
			const stamp = snapshotStamp(header);
			const hit = diskSessionCache.get(header.id);
			if (hit && hit.stamp === stamp) {
				samples.push(...hit.res.samples);
				summaries.push({ id: hit.meta.id, title: hit.meta.title, ...hit.res });
			} else {
				toInspect.push({ header, stamp });
			}
		}

		for (const key of diskSessionCache.keys()) {
			if (!presentDiskIds.has(key) && !liveIds.has(key)) {
				diskSessionCache.delete(key);
			}
		}

		if (webCtx.sessionPersistence && typeof webCtx.sessionPersistence.inspect === 'function') {
			await mapConcurrent(toInspect, DISK_CONCURRENCY, async ({ header, stamp }) => {
				try {
					const inspection = await webCtx.sessionPersistence.inspect(header.id);
					const meta = {
						id: header.id,
						title: header.title || header.name || header.id.slice(0, 12),
						model: header.model || '',
						isSubagent: Boolean(header.parentId || header.parentSessionId || header.kind === 'subagent')
					};
					const res = collectSessionSamples(meta, inspection && inspection.events);
					diskSessionCache.set(header.id, { stamp, meta, res });
					samples.push(...res.samples);
					summaries.push({ id: meta.id, title: meta.title, ...res });
				} catch (error) {
					if (webCtx.logger && typeof webCtx.logger.warn === 'function') {
						webCtx.logger.warn(`netease-red-theme: inspect ${header.id} failed: ${String(error)}`);
					}
				}
			});
		}

		return { samples, summaries };
	};

	const computeSnapshot = async () => {
		const config = getConfig();
		const now = Date.now();
		if (!config.statsEnabled) {
			const payload = { enabled: false, version: PLUGIN_VERSION, config, generatedAt: now };
			const json = JSON.stringify(payload);
			const etag = `W/"off-${config.capsuleEnabled ? 1 : 0}-${config.autoUpdateCheck ? 1 : 0}-${config.contextWindowLimit}"`;
			return { payload, json, etag };
		}
		if (cached.payload !== null && !invalidated && now - cached.at < CACHE_TTL_MS) {
			return cached;
		}
		if (inflight) return inflight;

		inflight = (async () => {
			try {
				const { samples, summaries } = await gather();
				const agg = aggregate(now, samples, summaries);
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
				const etag = `W/"${totalSig}-${agg.sessionSplit.totalSessions}-${activeSig}-${config.capsuleEnabled ? 1 : 0}-${config.autoUpdateCheck ? 1 : 0}-${config.contextWindowLimit}"`;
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
				if (typeof parsed.contextWindowLimit === 'number' && Number.isFinite(parsed.contextWindowLimit)) {
					next.contextWindowLimit = Math.max(8192, Math.min(2000000, Math.round(parsed.contextWindowLimit)));
				}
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
		// 可选注入 connection（仅用于 POST 配置路由的 Host/Origin 安全围栏）
		ctx.inject(['connection'], (connCtx) => {
			connectionRef = connCtx.connection;
			connCtx.effect(() => () => { connectionRef = null; });
		});
		// 完整注入四个核心服务，严格遵守 Cordis 4.x 属性访问契约（杜绝 cannot get property without inject 报错）
		ctx.inject(['sessions', 'sessionPersistence', 'webServer', 'settings'], (webCtx) => {
			mountWebStats(webCtx, () => connectionRef);
		});
	} else if (ctx && ctx.webServer && typeof ctx.webServer.register === 'function') {
		mountWebStats(ctx, () => null);
	}
}
