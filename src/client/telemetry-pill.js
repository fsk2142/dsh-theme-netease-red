/*
 * dsh-theme-netease-red — 客户端共享数据请求、本地缓存与底栏全合一遥测胶囊
 *
 * 职责：
 * - localStorage 缓存读写（含旧版 v1/v2 键清理）与 ETag 去重
 * - /netease-red/stats、/netease-red/live 与 /save-token/api/dashboard 共享请求层
 * - 挂载于 conversation.composer.dock 的 ComposerTelemetryPill 组件与悬停/固定明细弹卡
 */

function readLocalCache() {
	try {
		if (typeof localStorage === 'undefined') return null;
		if (typeof localStorage.removeItem === 'function') {
			localStorage.removeItem('ncm_red_stats_cache_v1');
			localStorage.removeItem('ncm_red_stats_cache_v2');
		}
		var raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return null;
		var parsed = JSON.parse(raw);
		if (parsed && typeof parsed === 'object' && Array.isArray(parsed.daily182) && Array.isArray(parsed.slices)) return parsed;
	} catch (_) {}
	return null;
}

var lastWrittenEtag = '';
function writeLocalCache(payload, etag) {
	try {
		if (typeof localStorage === 'undefined' || !payload) return;
		if (etag && etag === lastWrittenEtag) return;
		lastWrittenEtag = etag || String(payload.generatedAt || '');
		var writeNow = function () {
			try {
				// 剥离重型明细数组，仅缓存首屏秒开所需轻量快照，避免阻塞主线程与超限
				var slim = Object.assign({}, payload);
				delete slim.hourlySlices;
				delete slim.allTimeHourlySlices;
				delete slim.sessionScopes;
				delete slim.allTimeSessionScopes;
				delete slim.allTimeSlices;
				localStorage.setItem(STORAGE_KEY, JSON.stringify(slim));
			} catch (_) {}
		};
		if (typeof requestIdleCallback === 'function') {
			requestIdleCallback(writeNow, { timeout: 1500 });
		} else {
			setTimeout(writeNow, 0);
		}
	} catch (_) {}
}

var saveTokenAvailable = null;
var saveTokenData = null;

function fetchSaveTokenSummary() {
	if (saveTokenAvailable === false || typeof fetch !== 'function') return Promise.resolve(null);
	return fetch('/save-token/api/dashboard', { headers: { accept: 'application/json' } })
		.then(function (r) {
			if (r.status === 404 || r.status === 405) {
				saveTokenAvailable = false;
				return null;
			}
			if (!r.ok) return saveTokenData;
			return r.json().then(function (d) {
				saveTokenAvailable = true;
				var totals = (d && d.totals) || {};
				var comp = (d && d.compression) || {};
				saveTokenData = {
					avoidedTokens: Number(totals.avoidedTokens) || 0,
					compressed: Number(comp.count) || 0,
					lossless: Number(comp.losslessEncodes) || 0,
					requests: Number(totals.requests) || 0
				};
				return saveTokenData;
			});
		})
		.catch(function () { return saveTokenData; });
}

var sharedEtag = '';
var sharedPayload = readLocalCache();
var sharedInflight = null;

function fetchStatsShared(force) {
	if (typeof fetch !== 'function') return Promise.resolve(sharedPayload);
	if (sharedInflight && !force) return sharedInflight;
	var headers = {};
	if (!force && sharedEtag) headers['if-none-match'] = sharedEtag;
	sharedInflight = fetch('/netease-red/stats', { headers: headers })
		.then(function (res) {
			if (res.status === 304 && sharedPayload) return sharedPayload;
			if (!res.ok) throw new Error('HTTP ' + res.status);
			var etag = res.headers && typeof res.headers.get === 'function' ? res.headers.get('etag') : '';
			return res.json().then(function (json) {
				if (etag) sharedEtag = etag;
				sharedPayload = json;
				writeLocalCache(json, etag);
				return json;
			});
		})
		.finally(function () {
			sharedInflight = null;
		});
	return sharedInflight;
}

function fetchLiveSession(sessionId) {
	if (typeof fetch !== 'function') return Promise.resolve(null);
	var headers = { accept: 'application/json' };
	if (sessionId) headers['x-ncm-session-id'] = sessionId;
	return fetch('/netease-red/live', { headers: headers })
		.then(function (res) { return res.ok ? res.json() : null; })
		.catch(function () { return null; });
}

function ComposerTelemetryPillInner(props) {
	var t = (props && typeof props.t === 'function') ? props.t : function (k) { return LOCALE_ZH[k] || k; };
	var sessionId = props && props.sessionId ? String(props.sessionId) : '';
	var liveState = react.useState(null);
	var liveResp = liveState[0];
	var setLiveResp = liveState[1];
	var pinnedState = react.useState(false);
	var pinned = pinnedState[0];
	var setPinned = pinnedState[1];
	var hoveredState = react.useState(false);
	var hovered = hoveredState[0];
	var setHovered = hoveredState[1];
	var wrapRef = react.useRef ? react.useRef(null) : { current: null };
	var leaveTimerRef = react.useRef ? react.useRef(null) : { current: null };
	var stState = react.useState(function () { return saveTokenData; });
	var stInfo = stState[0];
	var setStInfo = stState[1];

	react.useEffect(function () {
		var alive = true;
		var currentMs = 12000;
		var timer = null;
		// 仅在 sessionId 变化时清空旧会话显示，绝不因流式状态变化反复清空或重跑 effect
		ncmCurrentSessionId = sessionId;
		syncStreamingState(false);
		scanNcmDomEnhancements();
		var switchHealTimer = setTimeout(function () { if (alive) scanNcmDomEnhancements(); }, 120);
		setLiveResp(null);
		var pull = function () {
			if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
			fetchLiveSession(sessionId).then(function (json) {
				if (!alive || !json) return;
				setLiveResp(json);
				if (json.config) {
					ncmSoundEnabled = Boolean(json.config.soundEnabled);
					syncThemeAppearance(json.config.appearance);
				}
				var streaming = Boolean(json.session && json.session.telemetry && json.session.telemetry.streaming);
				var hasComposerNow = typeof document !== 'undefined' && typeof document.querySelector === 'function' && Boolean(document.querySelector('[data-composer-card]'));
				syncStreamingState(hasComposerNow && streaming, 'live');
				if (Array.isArray(json.activeSessionIds)) {
					var prevKey = ncmActiveSessionIds.join(',');
					var nextKey = json.activeSessionIds.join(',');
					ncmActiveSessionIds = json.activeSessionIds;
					if (nextKey !== prevKey || ncmActiveSessionIds.length > 0) {
						scanNcmDomEnhancements();
					}
				}
				var nextMs = streaming ? 1500 : 12000;
				if (nextMs !== currentMs) {
					if (timer !== null) clearInterval(timer);
					currentMs = nextMs;
					timer = setInterval(pull, currentMs);
				}
				var shouldHide = computeShouldHideSaveToken(json.config);
				syncSaveTokenStrip(shouldHide);
				syncOfficialContextPill(computeShouldHideOfficialCtx(json.config));
				if (shouldHide) {
					fetchSaveTokenSummary().then(function (st) { if (alive && st) setStInfo(st); });
				}
			});
		};
		timer = setInterval(pull, currentMs);
		pull();
		var onCfg = function () { pull(); };
		var onVis = function () { if (typeof document !== 'undefined' && document.visibilityState === 'visible') pull(); };
		if (typeof window !== 'undefined') window.addEventListener('ncm-stats-config-changed', onCfg);
		if (typeof document !== 'undefined') document.addEventListener('visibilitychange', onVis);
		return function () {
			alive = false;
			clearTimeout(switchHealTimer);
			if (timer !== null) clearInterval(timer);
			if (typeof window !== 'undefined') window.removeEventListener('ncm-stats-config-changed', onCfg);
			if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', onVis);
		};
	}, [sessionId]);

	react.useEffect(function () {
		if (!pinned || typeof document === 'undefined') return;
		var onDocClick = function (e) {
			if (wrapRef.current && typeof wrapRef.current.contains === 'function' && !wrapRef.current.contains(e.target)) {
				setPinned(false);
			}
		};
		document.addEventListener('click', onDocClick);
		return function () { document.removeEventListener('click', onDocClick); };
	}, [pinned]);

	var cfg = (liveResp && liveResp.config) || (sharedPayload && sharedPayload.config) || DEFAULT_CONFIG;
	var shouldHideSt = computeShouldHideSaveToken(cfg);
	if ((liveResp && liveResp.enabled === false) || cfg.statsEnabled === false || cfg.capsuleEnabled === false) {
		syncSaveTokenStrip(false);
		syncOfficialContextPill(false);
		return null;
	}

	var curSess = (liveResp && liveResp.session) || null;
	var hasUsage = Boolean(curSess && curSess.hasUsage);
	var limit = (curSess && curSess.contextLimit) || 128000;
	var ctxTokens = hasUsage ? (curSess.contextTokens || 0) : 0;
	var ctxPct = limit > 0 ? Math.min(100, Math.round((ctxTokens / limit) * 100)) : 0;
	var avgCache = hasUsage ? Number(curSess.cacheHitPercent || 0) : 0;
	var tel = (hasUsage && curSess.telemetry) || null;

	var showPop = pinned || hovered;
	var rowStyle = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '7px', fontSize: '12px' };
	var labelStyle = { color: 'var(--dsw-alias-label-tertiary, #737373)', whiteSpace: 'nowrap' };
	var valStyle = { fontFamily: 'var(--ds-font-family-code, monospace)', fontVariantNumeric: 'tabular-nums', color: 'var(--dsw-alias-label-primary, #262626)', fontWeight: '600', whiteSpace: 'nowrap' };

	var popoverNode = showPop ? react.createElement('div', {
		className: 'ncm-capsule-popover',
		onClick: function (e) { e.stopPropagation(); }
	},
		react.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '8px', marginBottom: '9px', borderBottom: '1px solid var(--dsw-alias-border-l1, #ECECEF)' } },
			react.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: '7px' } },
				react.createElement(VinylDiscSvg, { size: 16, spin: true }),
				react.createElement('strong', { style: { fontSize: '13.5px', color: 'var(--dsw-alias-label-primary)' } }, t('popCurrentTurn')),
				tel && tel.streaming ? react.createElement('span', { style: { padding: '1px 6px', borderRadius: '99px', fontSize: '10.5px', background: 'rgba(236,65,65,0.14)', color: '#EC4141', fontWeight: '600' } }, t('popStreamingBadge')) : null
			),
			react.createElement('span', { style: { fontSize: '12px', color: 'var(--dsw-alias-label-tertiary)', fontVariantNumeric: 'tabular-nums' } },
				tel
					? fmtTpl(t('popTurnMeta'), { turn: tel.turnIndex, steps: tel.turnSteps, sec: tel.totalMs > 0 ? Math.round(tel.totalMs / 1000) + 's' : '—' })
					: t('popWaitingTurn')
			)
		),
		react.createElement('div', { style: rowStyle },
			react.createElement('span', { style: labelStyle }, t('popSpeed')),
			react.createElement('span', { style: valStyle }, t('popStreamSpeed') + ' ' + fmtSpeed(tel && tel.streamTokPerSec) + '  |  ' + t('popE2eSpeed') + ' ' + fmtSpeed(tel && tel.e2eTokPerSec))
		),
		react.createElement('div', { style: rowStyle },
			react.createElement('span', { style: labelStyle }, t('popLatency')),
			react.createElement('span', { style: valStyle }, 'TTFT ' + fmtSec(tel && tel.ttftMs) + '  |  ' + t('popStreamDur') + ' ' + fmtSec(tel && tel.streamMs) + '  |  ' + t('popTotalDur') + ' ' + fmtSec(tel && tel.totalMs))
		),
		react.createElement('div', { style: rowStyle },
			react.createElement('span', { style: labelStyle }, t('popNetDelta')),
			react.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: '8px' } },
				react.createElement('span', { style: valStyle }, tel ? ('+' + fmtTok(tel.turnNetDelta)) : '—'),
				react.createElement('span', {
					style: {
						padding: '1px 8px', borderRadius: '6px', fontSize: '11.5px', fontWeight: '600',
						border: '1px solid ' + ((tel && tel.turnCacheHitPercent >= 50) ? 'var(--ncm-gold-border, rgba(198,125,26,0.34))' : 'rgba(236,65,65,0.35)'),
						background: (tel && tel.turnCacheHitPercent >= 50) ? 'var(--ncm-gold-soft, rgba(198,125,26,0.13))' : 'rgba(236,65,65,0.12)',
						color: (tel && tel.turnCacheHitPercent >= 50) ? 'var(--ncm-gold, #C67D1A)' : '#EC4141',
						fontVariantNumeric: 'tabular-nums'
					}
				}, t('popCacheRate') + ' ' + (tel ? tel.turnCacheHitPercent.toFixed(2) : '0.00') + '%')
			)
		),
		react.createElement('div', { style: Object.assign({}, rowStyle, { marginBottom: '10px' }) },
			react.createElement('span', { style: labelStyle }, t('popOutputRatio')),
			react.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '11.5px', fontVariantNumeric: 'tabular-nums' } },
				react.createElement('span', { style: { color: '#EC4141', fontWeight: '600' } }, t('popReasoning') + ' ' + (tel ? tel.reasoningPercent : 0) + '%'),
				react.createElement('div', { style: { width: '92px', height: '7px', borderRadius: '99px', background: 'var(--dsw-alias-bg-layer-3, #EFEFF2)', overflow: 'hidden', display: 'flex' } },
					tel && tel.reasoningPercent > 0 ? react.createElement('div', { style: { width: tel.reasoningPercent + '%', background: '#EC4141' } }) : null,
					react.createElement('div', { style: { width: (tel ? tel.contentPercent : 100) + '%', background: 'var(--ncm-gold, #D98A2B)' } })
				),
				react.createElement('span', { style: { color: 'var(--ncm-gold, #D98A2B)', fontWeight: '600' } }, t('popContent') + ' ' + (tel ? tel.contentPercent : 100) + '%')
			)
		),
		(shouldHideSt && stInfo)
			? react.createElement('div', { style: Object.assign({}, rowStyle, { marginBottom: '10px' }) },
				react.createElement('span', { style: labelStyle }, t('popSaverEngine')),
				react.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: '8px' } },
					react.createElement('span', { style: Object.assign({}, valStyle, { color: 'var(--ncm-gold, #C67D1A)' }) }, fmtTpl(t('popSavedText'), { n: fmtTok(stInfo.avoidedTokens) })),
					react.createElement('span', { style: { padding: '1px 7px', borderRadius: '6px', fontSize: '11px', background: 'var(--ncm-gold-soft, rgba(198,125,26,0.13))', color: 'var(--ncm-gold, #C67D1A)', fontWeight: '600' } }, fmtTpl(t('popCompressedText'), { n: fmtInt(stInfo.compressed) }))
				)
			)
			: null,
		react.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderTop: '1px solid var(--dsw-alias-border-l1, #ECECEF)', borderBottom: '1px solid var(--dsw-alias-border-l1, #ECECEF)', marginBottom: '8px' } },
			react.createElement('strong', { style: { fontSize: '13px', color: 'var(--dsw-alias-label-primary)' } }, t('popTokenUsage')),
			react.createElement('strong', { style: valStyle }, curSess && curSess.totalTokens > 0 ? (fmtInt(curSess.totalTokens) + ' tok') : '—')
		),
		react.createElement('div', { style: rowStyle },
			react.createElement('span', { style: labelStyle }, t('popCacheHit')),
			react.createElement('span', { style: Object.assign({}, valStyle, { color: avgCache >= 50 ? 'var(--ncm-gold, #C67D1A)' : '#EC4141' }) }, avgCache.toFixed(2) + '%')
		),
		react.createElement('div', { style: rowStyle },
			react.createElement('span', { style: labelStyle }, t('popUncachedIn')),
			react.createElement('span', { style: valStyle }, curSess ? (fmtInt(curSess.uncachedInputTokens || 0) + ' tok') : '—')
		),
		react.createElement('div', { style: rowStyle },
			react.createElement('span', { style: labelStyle }, t('popCacheRead')),
			react.createElement('span', { style: valStyle }, curSess ? (fmtInt(curSess.cacheReadTokens || 0) + ' tok') : '—')
		),
		react.createElement('div', { style: Object.assign({}, rowStyle, { marginBottom: '9px' }) },
			react.createElement('span', { style: labelStyle }, t('popOutputTok')),
			react.createElement('span', { style: valStyle }, curSess ? (fmtInt(curSess.outputTokens || 0) + ' tok') : '—')
		),
		react.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', paddingTop: '8px', borderTop: '1px solid var(--dsw-alias-border-l1, #ECECEF)', fontSize: '12px', fontVariantNumeric: 'tabular-nums' } },
			react.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: '8px' } },
				react.createElement('div', { className: 'ncm-playhead-bar', style: { width: '76px', height: '6px', borderRadius: '99px', background: 'var(--dsw-alias-bg-layer-3, #EFEFF2)', border: '1px solid var(--dsw-alias-border-l2)' } },
					react.createElement('div', { style: { position: 'relative', height: '100%', width: Math.max(ctxTokens > 0 ? 6 : 0, ctxPct) + '%', background: 'linear-gradient(90deg, #C20C0C, #EC4141)', borderRadius: '99px' } },
						ctxTokens > 0 ? react.createElement('span', { className: 'ncm-playhead-dot' }) : null
					)
				),
				react.createElement('strong', { style: { color: 'var(--ncm-gold, #C67D1A)', whiteSpace: 'nowrap', flexShrink: 0 } }, fmtTok(ctxTokens) + '/' + fmtTok(limit) + ' (' + ctxPct + '%)')
			),
			react.createElement('span', { style: { color: 'var(--dsw-alias-label-tertiary)' } },
				fmtTpl(t('popTurnsCalls'), { turns: tel ? tel.totalTurns : 0, calls: tel ? tel.totalCalls : 0 }) +
				(tel && tel.sessionAvgTokPerSec > 0 ? (' · ' + fmtTpl(t('popSessionAvgSpeed'), { v: fmtSpeed(tel.sessionAvgTokPerSec) })) : '')
			)
		)
	) : null;

	var displaySpeed = tel && (tel.streamTokPerSec || tel.e2eTokPerSec);
	var sessAvgSpeed = tel && tel.sessionAvgTokPerSec > 0 ? tel.sessionAvgTokPerSec : 0;
	var sessTotalTok = curSess && curSess.totalTokens > 0 ? curSess.totalTokens : 0;

	return react.createElement('div', {
		className: 'ncm-dock-wrap',
		ref: wrapRef,
		'data-plugin': PLUGIN_ID,
		onMouseEnter: function () {
			if (leaveTimerRef.current) { clearTimeout(leaveTimerRef.current); leaveTimerRef.current = null; }
			setHovered(true);
		},
		onMouseLeave: function () {
			if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
			leaveTimerRef.current = setTimeout(function () { setHovered(false); leaveTimerRef.current = null; }, 140);
		}
	},
		popoverNode,
		react.createElement('button', {
			type: 'button',
			className: 'ncm-capsule-pill',
			title: t('pillTitle') + (hasUsage && ctxPct >= 85 ? t('pillDiscFullHint') : ''),
			onClick: function (e) {
				e.stopPropagation();
				setPinned(function (v) { return !v; });
				fetchLiveSession(sessionId).then(function (j) { if (j) setLiveResp(j); });
			}
		},
			react.createElement(VinylDiscSvg, { size: 14, spin: Boolean(tel && tel.streaming), progress: hasUsage ? ctxPct : 0 }),
			hasUsage
				? react.createElement('span', { style: { fontWeight: '600', color: '#EC4141' } }, ctxPct + '%')
				: react.createElement('span', { style: { color: 'var(--dsw-alias-label-tertiary)' } }, t('pillWaiting')),
			hasUsage && displaySpeed ? react.createElement('span', { className: 'ncm-capsule-sep' }, '·') : null,
			hasUsage && displaySpeed ? react.createElement('span', null, displaySpeed.toFixed(0) + ' tok/s') : null,
			hasUsage && tel ? react.createElement('span', { className: 'ncm-capsule-sep' }, '·') : null,
			hasUsage && tel ? react.createElement('span', null, fmtTpl(t('pillTurnsSteps'), { turns: tel.totalTurns, steps: tel.totalSteps || tel.totalCalls })) : null,
			hasUsage && sessAvgSpeed ? react.createElement('span', { className: 'ncm-capsule-sep' }, '·') : null,
			hasUsage && sessAvgSpeed ? react.createElement('span', null, fmtTpl(t('pillAvgSpeed'), { v: sessAvgSpeed.toFixed(0) })) : null,
			hasUsage && sessTotalTok ? react.createElement('span', { className: 'ncm-capsule-sep' }, '·') : null,
			hasUsage && sessTotalTok ? react.createElement('span', null, fmtTok(sessTotalTok) + ' tok') : null,
			hasUsage ? react.createElement('span', { className: 'ncm-capsule-sep' }, '·') : null,
			hasUsage ? react.createElement('span', null, t('pillCache') + ' ' + avgCache.toFixed(2) + '%') : null,
			(shouldHideSt && stInfo && stInfo.avoidedTokens > 0) ? react.createElement('span', { className: 'ncm-capsule-sep' }, '·') : null,
			(shouldHideSt && stInfo && stInfo.avoidedTokens > 0) ? react.createElement('span', { style: { color: 'var(--ncm-gold, #C67D1A)', fontWeight: '600' } }, t('pillSaved') + ' ' + fmtTok(stInfo.avoidedTokens)) : null
		)
	);
}

function ComposerTelemetryPill(props) {
	try {
		return ComposerTelemetryPillInner(props);
	} catch (_) {
		return null;
	}
}
