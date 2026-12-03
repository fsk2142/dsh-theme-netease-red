/*
 * dsh-theme-netease-red — 律动统计看板、热力图、趋势图、黑胶报告卡、SVG 图标与客户端装配入口
 */

function downloadDiagLog(lastErr) {
	if (typeof document === 'undefined' || typeof Blob === 'undefined' || typeof fetch !== 'function') return;
	fetch('/netease-red/diag', { headers: { accept: 'application/json' } })
		.then(function (r) { return r.ok ? r.json() : { error: 'HTTP ' + r.status }; })
		.catch(function (e) { return { error: String(e && e.message ? e.message : e) }; })
		.then(function (hostDiag) {
			var rootEl = document.documentElement;
			var clientDiag = {
				userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
				viewport: typeof window !== 'undefined' ? (window.innerWidth + 'x' + window.innerHeight) : '',
				rootFlags: {
					hideStStrip: rootEl ? rootEl.getAttribute('data-ncm-hide-st-strip') : null,
					hideOfficialCtx: rootEl ? rootEl.getAttribute('data-ncm-hide-official-ctx') : null,
					streaming: rootEl ? rootEl.getAttribute('data-ncm-streaming') : null
				},
				lastClientError: lastErr || null
			};
			var lines = [
				'=== dsh-theme-netease-red Diagnostic Log ===',
				JSON.stringify({ host: hostDiag, client: clientDiag }, null, 2)
			];
			var blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
			var url = URL.createObjectURL(blob);
			var a = document.createElement('a');
			a.href = url;
			a.download = 'dsh-netease-red-diag.log';
			document.body.appendChild(a);
			a.click();
			a.remove();
			setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
		});
}

function downloadCsv(daily182) {
	if (typeof document === 'undefined' || typeof Blob === 'undefined') return;
	var lines = ['Date,UncachedInput,CacheRead,CacheWrite,Output,Weighted,Total,Requests'];
	for (var i = 0; i < daily182.length; i++) {
		var d = daily182[i];
		if (d.requests === 0) continue;
		lines.push([d.date, d.uncachedInputTokens, d.cacheReadTokens, d.cacheWriteTokens, d.outputTokens, d.weightedTokens, d.totalTokens, d.requests].join(','));
	}
	var blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
	var url = URL.createObjectURL(blob);
	var a = document.createElement('a');
	a.href = url;
	a.download = 'dsh-token-analytics.csv';
	document.body.appendChild(a);
	a.click();
	a.remove();
	setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
}

var S = {
	root: { padding: '2px 0 28px', maxWidth: '940px' },
	headRow: { display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '4px' },
	title: { margin: 0, fontSize: '18px', fontWeight: '700', color: 'var(--dsw-alias-label-primary)' },
	metaBadge: { fontSize: '11.5px', padding: '2px 10px', borderRadius: '999px', border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-bg-layer-2)', color: 'var(--dsw-alias-label-tertiary)', fontVariantNumeric: 'tabular-nums' },
	desc: { margin: '0 0 14px', fontSize: '12.5px', color: 'var(--dsw-alias-label-tertiary)' },
	ctrlRow: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', marginBottom: '12px' },
	segBox: { display: 'inline-flex', alignItems: 'center', gap: '2px', padding: '3px', borderRadius: '9px', border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-bg-layer-2)' },
	segItem: function (active) {
		return {
			font: 'inherit', cursor: 'pointer', border: active ? '1px solid rgba(236,65,65,0.45)' : '1px solid transparent',
			borderRadius: '7px', padding: '4px 10px', fontSize: '12px', fontWeight: active ? '600' : '400',
			background: active ? 'var(--dsw-alias-bg-overlay, #FFFFFF)' : 'transparent',
			color: active ? '#EC4141' : 'var(--dsw-alias-label-secondary)'
		};
	},
	btn: { font: 'inherit', cursor: 'pointer', border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-bg-overlay, #FFFFFF)', color: 'var(--dsw-alias-label-primary)', borderRadius: '8px', padding: '5px 10px', fontSize: '12px' },
	btnRed: { font: 'inherit', cursor: 'pointer', border: '1px solid #EC4141', background: '#EC4141', color: '#FFFFFF', borderRadius: '8px', padding: '5px 10px', fontSize: '12px', fontWeight: '600' },
	filterBar: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', padding: '8px 12px', borderRadius: '10px', border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-bg-layer-2)', fontSize: '12px', color: 'var(--dsw-alias-label-tertiary)', marginBottom: '14px' },
	filterChip: { display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '2px 8px', borderRadius: '999px', background: 'rgba(236,65,65,0.12)', color: '#EC4141', fontWeight: '600', fontSize: '11.5px', cursor: 'pointer', border: 'none' },
	kpiGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px', marginBottom: '14px' },
	kpiCard: { position: 'relative', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: '11px', padding: '13px 15px', background: 'var(--dsw-alias-card-fill)' },
	hoverTip: {
		position: 'absolute', zIndex: 90, pointerEvents: 'none',
		padding: '10px 13px', borderRadius: '11px',
		border: '1px solid rgba(236,65,65,0.28)',
		background: 'var(--dsw-alias-bg-overlay, #FFFFFF)',
		boxShadow: '0 10px 28px rgba(0,0,0,0.16)',
		color: 'var(--dsw-alias-label-primary)',
		fontSize: '12px', lineHeight: '1.5', minWidth: '210px', maxWidth: '300px',
		fontVariantNumeric: 'tabular-nums'
	},
	kpiLabel: { fontSize: '12px', color: 'var(--dsw-alias-label-tertiary)', marginBottom: '6px' },
	kpiVal: { fontSize: '24px', fontWeight: '700', lineHeight: '1.2', fontVariantNumeric: 'tabular-nums', color: 'var(--dsw-alias-label-primary)', marginBottom: '6px' },
	kpiSub: { fontSize: '11.5px', color: 'var(--dsw-alias-label-tertiary)', lineHeight: '1.45', fontVariantNumeric: 'tabular-nums' },
	cardBox: { border: '1px solid var(--dsw-alias-border-l2)', borderRadius: '11px', padding: '14px 16px', background: 'var(--dsw-alias-card-fill)', marginBottom: '14px' },
	cardHead: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '4px' },
	cardTitle: { margin: 0, fontSize: '14px', fontWeight: '700', color: 'var(--dsw-alias-label-primary)' },
	cardSub: { margin: '0 0 12px', fontSize: '11.5px', color: 'var(--dsw-alias-label-tertiary)' }
};

function VinylDiscSvg(props) {
	var size = props && props.size ? props.size : 18;
	var spin = !props || props.spin !== false;
	var hasProgress = props && typeof props.progress === 'number' && isFinite(props.progress);
	var pct = hasProgress ? Math.max(0, Math.min(100, props.progress)) : 0;
	var ringColor = pct >= 90 ? '#C20C0C' : (pct >= 70 ? '#F59E0B' : '#EC4141');
	var ringR = 11;
	var ringC = 2 * Math.PI * ringR;
	var ringOff = ringC * (1 - pct / 100);
	var disc = react.createElement('svg', {
		width: String(size), height: String(size), viewBox: '0 0 24 24',
		className: spin ? 'ncm-vinyl-spin' : '',
		style: { display: 'block', flexShrink: 0 }
	},
		react.createElement('circle', { cx: '12', cy: '12', r: hasProgress ? '9.1' : '11', fill: '#1D1D22', stroke: hasProgress ? 'rgba(236,65,65,0.35)' : '#EC4141', strokeWidth: '1.1' }),
		react.createElement('circle', { cx: '12', cy: '12', r: hasProgress ? '6.6' : '8.2', fill: 'none', stroke: 'rgba(255,255,255,0.16)', strokeWidth: '0.7', strokeDasharray: '6 4' }),
		react.createElement('circle', { cx: '12', cy: '12', r: hasProgress ? '4.1' : '5', fill: '#EC4141' }),
		react.createElement('circle', { cx: '12', cy: '12', r: '1.5', fill: '#FFFFFF' })
	);
	if (!hasProgress) return disc;
	return react.createElement('span', {
		className: 'ncm-vinyl-ring-wrap',
		style: { position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: (size + 4) + 'px', height: (size + 4) + 'px', flexShrink: 0 }
	},
		disc,
		react.createElement('svg', {
			width: String(size + 4), height: String(size + 4), viewBox: '0 0 24 24',
			style: { position: 'absolute', inset: 0, transform: 'rotate(-90deg)', pointerEvents: 'none' }
		},
			react.createElement('circle', { cx: '12', cy: '12', r: String(ringR), fill: 'none', stroke: 'rgba(236,65,65,0.16)', strokeWidth: '1.7' }),
			react.createElement('circle', {
				cx: '12', cy: '12', r: String(ringR), fill: 'none', stroke: ringColor, strokeWidth: '1.8',
				strokeLinecap: 'round', strokeDasharray: ringC.toFixed(2), strokeDashoffset: ringOff.toFixed(2)
			})
		)
	);
}

function EqBarsSvg(props) {
	var size = props && props.size ? props.size : 14;
	return react.createElement('svg', { width: String(size), height: String(size), viewBox: '0 0 14 14', style: { display: 'block', flexShrink: 0 } },
		react.createElement('rect', { x: '1.5', y: '5', width: '2.4', height: '7.5', rx: '1.2', fill: '#EC4141', className: 'ncm-eq-bar' }),
		react.createElement('rect', { x: '5.8', y: '2', width: '2.4', height: '10.5', rx: '1.2', fill: '#EC4141', className: 'ncm-eq-bar ncm-eq-bar-2' }),
		react.createElement('rect', { x: '10.1', y: '4', width: '2.4', height: '8.5', rx: '1.2', fill: '#EC4141', className: 'ncm-eq-bar ncm-eq-bar-3' })
	);
}

function HeadphoneSvg() {
	return react.createElement('svg', { width: '15', height: '15', viewBox: '0 0 24 24', fill: 'none', stroke: '#EC4141', strokeWidth: '2', strokeLinecap: 'round', strokeLinejoin: 'round', style: { display: 'block', flexShrink: 0 } },
		react.createElement('path', { d: 'M3 18v-6a9 9 0 0 1 18 0v6' }),
		react.createElement('path', { d: 'M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z' })
	);
}

function GearSvg() {
	return react.createElement('svg', { width: '14', height: '14', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round', strokeLinejoin: 'round', style: { display: 'block' } },
		react.createElement('circle', { cx: '12', cy: '12', r: '3' }),
		react.createElement('path', { d: 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z' })
	);
}

function UpArrowSvg() {
	return react.createElement('svg', { width: '14', height: '14', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round', strokeLinejoin: 'round', style: { display: 'block' } },
		react.createElement('path', { d: 'M12 4L5.5 11.5H9.5V20H14.5V11.5H18.5L12 4Z' })
	);
}

function SpinnerCircleSvg() {
	return react.createElement('svg', {
		width: '14', height: '14', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
		strokeWidth: '2.2', strokeLinecap: 'round',
		className: 'ncm-vinyl-spin',
		style: { display: 'block', animationDuration: '0.85s' }
	},
		react.createElement('path', { d: 'M21 12a9 9 0 1 1-3.2-6.9' })
	);
}

function RefreshSvg(props) {
	var spinning = Boolean(props && props.spin);
	return react.createElement('svg', {
		width: '12', height: '12', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
		strokeWidth: '2.2', strokeLinecap: 'round', strokeLinejoin: 'round',
		className: spinning ? 'ncm-vinyl-spin' : '',
		style: { display: 'block', flexShrink: 0, animationDuration: '0.75s' }
	},
		react.createElement('path', { d: 'M21 12a9 9 0 1 1-2.64-6.36L21 8' }),
		react.createElement('polyline', { points: '21 3 21 8 16 8' })
	);
}

function SegmentedControl(props) {
	var items = (props && Array.isArray(props.items)) ? props.items : [];
	var value = props ? props.value : '';
	var onChange = props ? props.onChange : null;
	var boxRef = react.useRef ? react.useRef(null) : { current: null };
	var indState = react.useState({ left: 0, width: 0, ready: false });
	var ind = indState[0];
	var setInd = indState[1];

	if (react.useEffect) {
		react.useEffect(function () {
			var box = boxRef && boxRef.current;
			if (!box || typeof box.querySelector !== 'function') return;
			var measure = function () {
				try {
					var activeBtn = box.querySelector('[data-seg-active="1"]');
					if (activeBtn && typeof activeBtn.offsetLeft === 'number' && activeBtn.offsetWidth > 0) {
						setInd({ left: activeBtn.offsetLeft, width: activeBtn.offsetWidth, ready: true });
					}
				} catch (_) {}
			};
			measure();
			var t1 = setTimeout(measure, 60);
			return function () { clearTimeout(t1); };
		}, [value, items.length]);
	}

	return react.createElement('div', {
		ref: boxRef,
		style: Object.assign({}, S.segBox, { position: 'relative' })
	},
		ind.ready ? react.createElement('span', {
			'aria-hidden': 'true',
			style: {
				position: 'absolute',
				top: '3px',
				bottom: '3px',
				left: ind.left + 'px',
				width: ind.width + 'px',
				borderRadius: '7px',
				border: '1px solid rgba(236,65,65,0.45)',
				background: 'var(--dsw-alias-bg-overlay, #FFFFFF)',
				boxShadow: '0 1px 4px rgba(236,65,65,0.10)',
				pointerEvents: 'none',
				transition: 'left 0.24s cubic-bezier(0.22, 1, 0.36, 1), width 0.24s cubic-bezier(0.22, 1, 0.36, 1)',
				zIndex: 0
			}
		}) : null,
		items.map(function (p) {
			var active = value === p[0];
			var btnStyle = ind.ready
				? {
					position: 'relative', zIndex: 1, font: 'inherit', cursor: 'pointer',
					border: '1px solid transparent', borderRadius: '7px', padding: '4px 10px',
					fontSize: '12px', fontWeight: active ? '600' : '400', background: 'transparent',
					color: active ? '#EC4141' : 'var(--dsw-alias-label-secondary)',
					transition: 'color 0.18s ease'
				}
				: S.segItem(active);
			return react.createElement('button', {
				key: p[0],
				type: 'button',
				'data-seg-active': active ? '1' : '0',
				style: btnStyle,
				onClick: function () { if (typeof onChange === 'function') onChange(p[0]); }
			}, p[1]);
		})
	);
}

function SidebarRhythmIcon(props) {
	var size = (props && Number(props.size)) || 16;
	return react.createElement(VinylDiscSvg, { size: size, spin: Boolean(props && props.active) });
}

function computeListeningPersona(opts) {
	var t = (opts && typeof opts.t === 'function') ? opts.t : function (k) { return LOCALE_ZH[k] || k; };
	var peakHour = opts && typeof opts.peakHour === 'number' ? opts.peakHour : -1;
	var nightShare = opts && typeof opts.nightSharePct === 'number' ? opts.nightSharePct : 0;
	var hitRate = opts && typeof opts.hitRate === 'number' ? opts.hitRate : 0;
	var streak = opts && typeof opts.streak === 'number' ? opts.streak : 0;
	var calls = opts && typeof opts.calls === 'number' ? opts.calls : 0;
	if (nightShare >= 35 || (peakHour >= 0 && peakHour <= 4) || peakHour === 23) {
		return { title: t('personaNightTitle'), subtitle: t('personaNightSub') };
	}
	if (hitRate >= 85 && calls >= 20) {
		return { title: t('personaCacheTitle'), subtitle: t('personaCacheSub') };
	}
	if (streak >= 7) {
		return { title: t('personaStreakTitle'), subtitle: fmtTpl(t('personaStreakSub'), { n: streak }) };
	}
	if (calls >= 200) {
		return { title: t('personaDrummerTitle'), subtitle: t('personaDrummerSub') };
	}
	return { title: t('personaIndieTitle'), subtitle: t('personaIndieSub') };
}

function downloadVinylReportCard(summary) {
	try {
		if (typeof document === 'undefined') return false;
		var t = (summary && typeof summary.t === 'function') ? summary.t : function (k) { return LOCALE_ZH[k] || k; };
		var persona = computeListeningPersona(summary);
		var topModel = (summary && summary.topModel) || '—';
		var weightedTxt = (summary && summary.weightedText) || '0';
		var hitRateTxt = (summary && summary.hitRate !== void 0 ? summary.hitRate : 0) + '%';
		var activeTxt = fmtTpl(t('rcActiveFmt'), {
			days: (summary && summary.activeDays) ? summary.activeDays : 0,
			streak: (summary && summary.streak) ? summary.streak : 0
		});
		var peakTxt = (summary && summary.peakHour >= 0) ? (String(summary.peakHour).padStart(2, '0') + ':00') : '—';
		var hourlyTokens = (summary && Array.isArray(summary.hourlyTokens) && summary.hourlyTokens.length === 24) ? summary.hourlyTokens : new Array(24).fill(0);
		var maxH = 1;
		for (var hi = 0; hi < 24; hi++) if (hourlyTokens[hi] > maxH) maxH = hourlyTokens[hi];
		var dateStamp = (summary && summary.todayKey) || new Date().toISOString().slice(0, 10);
		var versionStr = (summary && summary.version) || PLUGIN_VERSION;

		var canvas = typeof document.createElement === 'function' ? document.createElement('canvas') : null;
		var ctx2d = canvas && typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
		if (ctx2d) {
			var W = 760, H = 1040;
			canvas.width = W;
			canvas.height = H;
			var bg = ctx2d.createLinearGradient(0, 0, W, H);
			bg.addColorStop(0, '#1B1114');
			bg.addColorStop(0.55, '#15151B');
			bg.addColorStop(1, '#260E12');
			ctx2d.fillStyle = bg;
			ctx2d.fillRect(0, 0, W, H);

			// 顶部黑胶唱片装饰
			var cx = W - 150, cy = 155;
			ctx2d.beginPath(); ctx2d.arc(cx, cy, 118, 0, Math.PI * 2); ctx2d.fillStyle = '#0F0F13'; ctx2d.fill();
			ctx2d.lineWidth = 3; ctx2d.strokeStyle = 'rgba(236,65,65,0.65)'; ctx2d.stroke();
			for (var rr = 96; rr >= 58; rr -= 12) {
				ctx2d.beginPath(); ctx2d.arc(cx, cy, rr, 0, Math.PI * 2);
				ctx2d.lineWidth = 1; ctx2d.strokeStyle = 'rgba(255,255,255,0.10)'; ctx2d.stroke();
			}
			ctx2d.beginPath(); ctx2d.arc(cx, cy, 42, 0, Math.PI * 2); ctx2d.fillStyle = '#EC4141'; ctx2d.fill();
			ctx2d.beginPath(); ctx2d.arc(cx, cy, 10, 0, Math.PI * 2); ctx2d.fillStyle = '#15151B'; ctx2d.fill();

			// 头部标题与人格标签
			ctx2d.fillStyle = '#EC4141';
			ctx2d.font = '700 20px system-ui, -apple-system, sans-serif';
			ctx2d.fillText(t('rcHeader'), 56, 86);
			ctx2d.fillStyle = '#FFFFFF';
			ctx2d.font = '800 44px system-ui, -apple-system, sans-serif';
			ctx2d.fillText(persona.title, 56, 150);
			ctx2d.fillStyle = 'rgba(255,255,255,0.72)';
			ctx2d.font = '400 20px system-ui, -apple-system, sans-serif';
			ctx2d.fillText(persona.subtitle, 56, 194);

			// 单曲循环曲目卡片
			ctx2d.fillStyle = 'rgba(255,255,255,0.06)';
			ctx2d.fillRect(56, 250, W - 112, 112);
			ctx2d.fillStyle = '#EC4141';
			ctx2d.fillRect(56, 250, 6, 112);
			ctx2d.fillStyle = 'rgba(255,255,255,0.6)';
			ctx2d.font = '500 17px system-ui, -apple-system, sans-serif';
			ctx2d.fillText(t('rcTopTrack'), 84, 290);
			ctx2d.fillStyle = '#FFFFFF';
			ctx2d.font = '700 30px system-ui, -apple-system, sans-serif';
			ctx2d.fillText(String(topModel).slice(0, 32), 84, 336);

			// 4 宫格核心指标
			var cards = [
				[t('rcCardWeighted'), weightedTxt],
				[t('rcCardHitRate'), hitRateTxt],
				[t('rcCardActive'), activeTxt],
				[t('rcCardPeak'), peakTxt]
			];
			for (var ci = 0; ci < cards.length; ci++) {
				var col = ci % 2, rowIdx = Math.floor(ci / 2);
				var bx = 56 + col * 334, by = 396 + rowIdx * 138;
				ctx2d.fillStyle = 'rgba(255,255,255,0.055)';
				ctx2d.fillRect(bx, by, 314, 118);
				ctx2d.fillStyle = 'rgba(255,255,255,0.58)';
				ctx2d.font = '500 16px system-ui, -apple-system, sans-serif';
				ctx2d.fillText(cards[ci][0], bx + 22, by + 40);
				ctx2d.fillStyle = ci === 0 ? '#FF6B6B' : '#FFFFFF';
				ctx2d.font = '700 28px system-ui, -apple-system, sans-serif';
				ctx2d.fillText(cards[ci][1], bx + 22, by + 88);
			}

			// 24 小时昼夜音浪条
			ctx2d.fillStyle = 'rgba(255,255,255,0.65)';
			ctx2d.font = '600 17px system-ui, -apple-system, sans-serif';
			ctx2d.fillText(t('rcHourlyTitle'), 56, 715);
			var chartX = 56, chartY = 740, chartW = W - 112, chartH = 165;
			var step = chartW / 24;
			for (var h = 0; h < 24; h++) {
				var ratio = hourlyTokens[h] / maxH;
				var bh = Math.max(6, Math.round(ratio * chartH));
				ctx2d.fillStyle = h === (summary && summary.peakHour) ? '#EC4141' : ((h >= 22 || h <= 4) ? 'rgba(236,65,65,0.55)' : 'rgba(255,255,255,0.28)');
				ctx2d.fillRect(chartX + h * step + 4, chartY + chartH - bh, Math.max(8, step - 8), bh);
				if (h % 6 === 0 || h === 23) {
					ctx2d.fillStyle = 'rgba(255,255,255,0.45)';
					ctx2d.font = '400 13px monospace';
					ctx2d.fillText(String(h).padStart(2, '0'), chartX + h * step + 4, chartY + chartH + 22);
				}
			}

			// 底部落款
			ctx2d.fillStyle = 'rgba(255,255,255,0.42)';
			ctx2d.font = '400 15px system-ui, -apple-system, sans-serif';
			ctx2d.fillText('DeepSeek Harness · dsh-theme-netease-red v' + versionStr + ' · ' + dateStamp, 56, H - 44);

			var url = canvas.toDataURL('image/png');
			var a = document.createElement('a');
			a.href = url;
			a.download = 'ncm-vinyl-report-' + dateStamp + '.png';
			a.click();
			return true;
		}
		return false;
	} catch (_) {
		return false;
	}
}

function HeatmapGrid(props) {
	var t = (props && typeof props.t === 'function') ? props.t : function (k) { return LOCALE_ZH[k] || k; };
	var days = props.days || [];
	var metric = props.metric;
	var selectedDate = props.selectedDate;
	var onSelectDate = props.onSelectDate;
	var hoverState = react.useState(null);
	var hovered = hoverState[0];
	var setHovered = hoverState[1];

	var maxV = 0;
	for (var i = 0; i < days.length; i++) {
		if (days[i].val > maxV) maxV = days[i].val;
	}

	var palette = [
		'var(--dsw-alias-bg-layer-3, #EFEFF2)',
		'rgba(236, 65, 65, 0.22)',
		'rgba(236, 65, 65, 0.45)',
		'rgba(236, 65, 65, 0.72)',
		'#EC4141'
	];

	function levelColor(v) {
		if (!v || maxV <= 0) return palette[0];
		var ratio = v / maxV;
		if (ratio < 0.18) return palette[1];
		if (ratio < 0.45) return palette[2];
		if (ratio < 0.75) return palette[3];
		return palette[4];
	}

	var weeks = [];
	var col = [];
	if (days.length > 0) {
		var firstDow = (new Date(days[0].ts).getDay() + 6) % 7;
		for (var pad = 0; pad < firstDow; pad++) col.push(null);
	}
	for (var j = 0; j < days.length; j++) {
		col.push(days[j]);
		if (col.length === 7) {
			weeks.push(col);
			col = [];
		}
	}
	if (col.length > 0) {
		while (col.length < 7) col.push(null);
		weeks.push(col);
	}

	var monthArr = String(t('monthNames') || '').split(',');
	var monthLabels = [];
	var lastMonth = -1;
	for (var w = 0; w < weeks.length; w++) {
		var firstDay = weeks[w].find(function (x) { return x !== null; });
		if (!firstDay) continue;
		var m = new Date(firstDay.ts).getMonth() + 1;
		if (m !== lastMonth) {
			lastMonth = m;
			monthLabels.push({ col: w, label: monthArr[m - 1] || String(m) });
		}
	}

	var isYearView = days.length > 200;
	var cell = isYearView ? 12 : 13, gap = isYearView ? 3 : 4, step = cell + gap, padL = 24, padT = 18;
	var svgW = padL + weeks.length * step + 4;
	var svgH = padT + 7 * step + 4;

	var rects = [];
	var hoveredRectEl = null;
	for (var wc = 0; wc < weeks.length; wc++) {
		for (var r = 0; r < 7; r++) {
			var item = weeks[wc][r];
			if (!item) continue;
			var isSel = selectedDate === item.date;
			var isHov = Boolean(hovered && hovered.date === item.date);
			var rx0 = padL + wc * step;
			var ry0 = padT + r * step;
			rects.push(react.createElement('rect', {
				key: item.date,
				x: rx0,
				y: ry0,
				width: cell,
				height: cell,
				rx: 3,
				fill: levelColor(item.val),
				stroke: isSel ? '#C20C0C' : 'transparent',
				strokeWidth: isSel ? 2 : 0,
				opacity: item.inWindow ? 1 : 0.35,
				style: { cursor: 'pointer' },
				onMouseEnter: (function (it) { return function () { setHovered(it); }; })(item),
				onMouseLeave: function () { setHovered(null); },
				onClick: (function (dStr) { return function () { onSelectDate(selectedDate === dStr ? '' : dStr); }; })(item.date)
			}));
			if (isHov) {
				hoveredRectEl = react.createElement('rect', {
					key: 'hov-' + item.date,
					x: rx0 - 2,
					y: ry0 - 2,
					width: cell + 4,
					height: cell + 4,
					rx: 4,
					fill: levelColor(item.val),
					stroke: 'var(--dsw-alias-label-primary, #1F1F26)',
					strokeWidth: 1.6,
					opacity: 1,
					style: { pointerEvents: 'none', filter: 'drop-shadow(0 2px 5px rgba(0,0,0,0.28))' }
				});
			}
		}
	}
	if (hoveredRectEl) rects.push(hoveredRectEl);

	return react.createElement('div', { style: { position: 'relative' } },
		hovered ? react.createElement('div', {
			className: 'ncm-hover-tip', style: Object.assign({}, S.hoverTip, { right: '0px', top: '-6px', transform: 'translateY(-100%)' })
		},
			react.createElement('div', { style: { fontWeight: '700', marginBottom: '4px', display: 'flex', justifyContent: 'space-between', gap: '12px' } },
				react.createElement('span', null, hovered.date),
				react.createElement('span', { style: { color: '#EC4141' } }, fmtMetric(hovered.val, metric))
			),
			react.createElement('div', { style: { fontSize: '11.5px', color: 'var(--ncm-gold, #C67D1A)', fontWeight: '600', marginBottom: '2px' } },
				fmtTpl(t('hoverBreakdownSub'), { unc: fmtTok(hovered.uncachedInputTokens), cr: fmtTok(hovered.cacheReadTokens), out: fmtTok(hovered.outputTokens) })
			),
			react.createElement('div', { style: { fontSize: '11px', color: 'var(--dsw-alias-label-tertiary)' } },
				fmtTpl(t('modelPlays'), { n: fmtInt(hovered.requests) })
			)
		) : null,
		react.createElement('div', { style: { overflowX: 'auto', padding: '4px 4px 6px' } },
			react.createElement('svg', { width: svgW, height: svgH, viewBox: '0 0 ' + svgW + ' ' + svgH, style: { display: 'block', maxWidth: '100%', height: 'auto', overflow: 'visible' } },
				monthLabels.map(function (ml) {
					return react.createElement('text', { key: ml.col, x: padL + ml.col * step, y: 12, fontSize: '10.5', fill: 'var(--dsw-alias-label-tertiary)' }, ml.label);
				}),
				[[0, t('wdMon')], [2, t('wdWed')], [4, t('wdFri')], [6, t('wdSun')]].map(function (pair) {
					return react.createElement('text', { key: pair[0], x: 2, y: padT + pair[0] * step + 10, fontSize: '10', fill: 'var(--dsw-alias-label-tertiary)' }, pair[1]);
				}),
				rects
			)
		),
		react.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginTop: '8px', fontSize: '11.5px', color: 'var(--dsw-alias-label-tertiary)' } },
			react.createElement('span', null,
				hovered
					? fmtTpl(t('hmHover'), { date: hovered.date, val: fmtMetric(hovered.val, metric), req: hovered.requests })
					: fmtTpl(t('hmSummary'), { streak: props.streakDays, avg: fmtMetric(props.avgPerActiveDay, metric) })
			),
			react.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '4px' } },
				t('hmLess'),
				palette.map(function (c, idx) {
					return react.createElement('span', { key: idx, style: { display: 'inline-block', width: '10px', height: '10px', borderRadius: '2px', background: c } });
				}),
				t('hmMore')
			)
		)
	);
}

function Trend14Chart(props) {
	var t = (props && typeof props.t === 'function') ? props.t : function (k) { return LOCALE_ZH[k] || k; };
	var daily = (props.days || []).slice(-14);
	var hoverState = react.useState(-1);
	var hoverIdx = hoverState[0];
	var setHoverIdx = hoverState[1];

	// 网易云黑胶红金双模式图表色（全部通过 dual() 令牌自动适配浅/暗模式，均达 WCAG 3:1+）
	var COL_CACHE = 'var(--ncm-chart-cache, #E03A3A)';
	var COL_CACHE_HOV = '#EC4141';
	var COL_UNC = 'var(--ncm-chart-uncached, #8B1A2B)';
	var COL_OUT = 'var(--ncm-chart-output, #B56A10)';

	var maxV = 1;
	for (var i = 0; i < daily.length; i++) {
		if (daily[i].totalTokens > maxV) maxV = daily[i].totalTokens;
	}
	var W = 680, H = 140, padL = 42, padR = 10, padT = 12, padB = 24;
	var plotW = W - padL - padR, plotH = H - padT - padB;
	var barStep = daily.length > 0 ? plotW / daily.length : plotW;
	var barW = Math.max(12, Math.min(26, barStep * 0.56));
	var hovItem = (hoverIdx >= 0 && daily[hoverIdx]) ? daily[hoverIdx] : null;
	var hovIn = hovItem ? (hovItem.uncachedInputTokens + hovItem.cacheReadTokens) : 0;
	var hovHit = hovIn > 0 ? ((hovItem.cacheReadTokens / hovIn) * 100).toFixed(2) : '0.00';

	var mkLegendItem = function (color, label) {
		return react.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '5px' } },
			react.createElement('span', { style: { display: 'inline-block', width: '9px', height: '9px', borderRadius: '2px', background: color } }),
			react.createElement('span', null, label)
		);
	};

	return react.createElement('div', { style: { position: 'relative' } },
		react.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', fontSize: '11.5px', color: 'var(--dsw-alias-label-tertiary)', marginBottom: '6px' } },
			react.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' } },
				mkLegendItem(COL_CACHE_HOV, t('legendCache')),
				mkLegendItem(COL_UNC, t('legendUncached')),
				mkLegendItem(COL_OUT, t('legendOutput'))
			),
			react.createElement('span', { style: { fontVariantNumeric: 'tabular-nums' } }, hovItem ? (hovItem.date + ' · ' + fmtTok(hovItem.totalTokens)) : ('Peak: ' + fmtTok(maxV)))
		),
		hovItem ? react.createElement('div', {
			className: 'ncm-hover-tip', style: Object.assign({}, S.hoverTip, hoverIdx >= 7 ? { left: '46px', top: '26px' } : { right: '10px', top: '26px' })
		},
			react.createElement('div', { style: { fontWeight: '700', marginBottom: '4px', display: 'flex', justifyContent: 'space-between', gap: '12px' } },
				react.createElement('span', null, hovItem.date),
				react.createElement('span', { style: { color: '#EC4141' } }, fmtTok(hovItem.totalTokens) + ' tok')
			),
			react.createElement('div', { style: { fontSize: '11.5px', color: '#EC4141', fontWeight: '600', marginBottom: '2px' } },
				fmtTpl(t('hoverBreakdownSub'), { unc: fmtTok(hovItem.uncachedInputTokens), cr: fmtTok(hovItem.cacheReadTokens), out: fmtTok(hovItem.outputTokens) })
			),
			react.createElement('div', { style: { fontSize: '11px', color: 'var(--dsw-alias-label-tertiary)' } },
				fmtTpl(t('modelPlays'), { n: fmtInt(hovItem.requests) }) + ' · ' + t('kpiHitRate') + ' ' + hovHit + '%'
			)
		) : null,
		react.createElement('svg', { viewBox: '0 0 ' + W + ' ' + H, style: { width: '100%', height: 'auto', display: 'block', overflow: 'visible' } },
			react.createElement('line', { x1: padL, y1: padT, x2: W - padR, y2: padT, stroke: 'var(--dsw-alias-border-l1)', strokeDasharray: '3 3' }),
			react.createElement('line', { x1: padL, y1: padT + plotH, x2: W - padR, y2: padT + plotH, stroke: 'var(--dsw-alias-border-l2)' }),
			react.createElement('text', { x: padL - 6, y: padT + 4, textAnchor: 'end', fontSize: '10', fill: 'var(--dsw-alias-label-tertiary)' }, fmtTok(maxV)),
			react.createElement('text', { x: padL - 6, y: padT + plotH + 3, textAnchor: 'end', fontSize: '10', fill: 'var(--dsw-alias-label-tertiary)' }, '0'),
			daily.map(function (d, idx) {
				var isHov = idx === hoverIdx;
				var isSel = props.selectedDate === d.date;
				var curW = isHov ? (barW + 6) : barW;
				var x = padL + idx * barStep + (barStep - curW) / 2;
				var hitX = padL + idx * barStep;
				var hOut = (d.outputTokens / maxV) * plotH;
				var hCache = (d.cacheReadTokens / maxV) * plotH;
				var hUnc = (d.uncachedInputTokens / maxV) * plotH;
				var yOut = padT + plotH - hOut;
				var yCache = yOut - hCache;
				var yUnc = yCache - hUnc;
				var dimOthers = hoverIdx >= 0 && !isHov;
				return react.createElement('g', {
					key: d.date,
					onMouseEnter: function () { setHoverIdx(idx); },
					onMouseLeave: function () { setHoverIdx(-1); },
					onClick: function () { props.onSelectDate(isSel ? '' : d.date); },
					style: { cursor: 'pointer', opacity: dimOthers ? 0.48 : 1, transition: 'opacity 0.14s ease', filter: isHov ? 'drop-shadow(0 3px 6px rgba(236,65,65,0.32))' : 'none' }
				},
					react.createElement('rect', { x: hitX, y: padT, width: barStep, height: plotH + padB, fill: 'transparent' }),
					hOut > 0 ? react.createElement('rect', { x: x, y: yOut, width: curW, height: Math.max(1.5, hOut), fill: COL_OUT, rx: 2, style: { transition: 'all 0.14s ease' } }) : null,
					hCache > 0 ? react.createElement('rect', { x: x, y: yCache, width: curW, height: Math.max(1.5, hCache), fill: (isHov || isSel) ? COL_CACHE_HOV : COL_CACHE, rx: 2, style: { transition: 'all 0.14s ease' } }) : null,
					hUnc > 0 ? react.createElement('rect', { x: x, y: yUnc, width: curW, height: Math.max(1.5, hUnc), fill: COL_UNC, rx: 2, style: { transition: 'all 0.14s ease' } }) : null,
					(idx % 2 === 0 || idx === daily.length - 1 || isHov || isSel)
						? react.createElement('text', { x: hitX + barStep / 2, y: H - 6, textAnchor: 'middle', fontSize: '10', fontWeight: (isHov || isSel) ? '700' : '400', fill: (isHov || isSel) ? '#EC4141' : 'var(--dsw-alias-label-tertiary)' }, d.date.slice(5))
						: null
				);
			})
		)
	);
}

function openPluginSettingsPage() {
	try {
		if (typeof document === 'undefined' || typeof document.querySelectorAll !== 'function') return;
		var navCandidates = document.querySelectorAll('[data-row-key], nav button, aside button, [class*="_panelRow"]');
		var clicked = false;
		for (var i = 0; i < navCandidates.length; i++) {
			var el = navCandidates[i];
			if (!el || typeof el.click !== 'function') continue;
			var rk = el.getAttribute ? String(el.getAttribute('data-row-key') || '') : '';
			var txt = String(el.textContent || '').trim();
			if (rk.indexOf('plugin') >= 0 || txt === '插件' || /^Plugins$/i.test(txt)) {
				el.click();
				clicked = true;
				break;
			}
		}
		if (!clicked) return;
		var attempts = 0;
		var tryOpenDetail = function () {
			attempts += 1;
			try {
				var rootScope = (typeof document.querySelector === 'function' && (document.querySelector('main') || document.querySelector('[class*="_main"]'))) || document;
				var items = rootScope.querySelectorAll('a, button, [role="button"], [role="listitem"], li, [class*="_card"], [class*="_row"], [class*="_item"], [data-bundle-id], [data-plugin-id]');
				var best = null;
				var bestLen = Infinity;
				for (var j = 0; j < items.length; j++) {
					var it = items[j];
					if (!it || typeof it.click !== 'function') continue;
					if (typeof it.closest === 'function' && (it.closest('aside') || it.closest('nav') || it.closest('[data-row-key^="session:"]'))) continue;
					if (it.getAttribute && (it.getAttribute('role') === 'switch' || it.getAttribute('type') === 'checkbox')) continue;
					var bid = it.getAttribute ? String(it.getAttribute('data-bundle-id') || it.getAttribute('data-plugin-id') || '') : '';
					var tx = String(it.textContent || '');
					if (bid === PLUGIN_ID || (tx.indexOf(PLUGIN_ID) >= 0 && tx.length < 1200)) {
						if (tx.length < bestLen) {
							best = it;
							bestLen = tx.length;
						}
					}
				}
				if (best) {
					var clickTarget = best;
					if (typeof best.querySelector === 'function') {
						var subAction = best.querySelector('a, button:not([role="switch"])');
						if (subAction && typeof subAction.click === 'function') {
							var sTxt = String(subAction.textContent || '').trim();
							if (!/卸载|禁用|删除|remove|uninstall|disable/i.test(sTxt)) {
								clickTarget = subAction;
							}
						}
					}
					if (typeof clickTarget.scrollIntoView === 'function') clickTarget.scrollIntoView({ behavior: 'smooth', block: 'center' });
					clickTarget.click();
					return;
				}
			} catch (_) {}
			if (attempts < 12) setTimeout(tryOpenDetail, 120);
		};
		setTimeout(tryOpenDetail, 120);
	} catch (_) {}
}

var GLOSSARY_KEYS = [
	['glossary1K', 'glossary1V'],
	['glossary2K', 'glossary2V'],
	['glossary3K', 'glossary3V'],
	['glossary4K', 'glossary4V'],
	['glossary5K', 'glossary5V'],
	['glossary6K', 'glossary6V'],
	['glossary7K', 'glossary7V']
];

function NetEaseStatsSectionInner(props) {
	var t = props.t;
	var dataState = react.useState(function () { return sharedPayload; });
	var data = dataState[0];
	var setData = dataState[1];
	var errState = react.useState(null);
	var err = errState[0];
	var setErr = errState[1];
	var metricState = react.useState('weighted');
	var metric = metricState[0];
	var setMetric = metricState[1];
	var winState = react.useState('6m');
	var winId = winState[0];
	var setWinId = winState[1];
	var chartTabState = react.useState('grid');
	var chartTab = chartTabState[0];
	var setChartTab = chartTabState[1];
	var modelTabState = react.useState('models');
	var modelTab = modelTabState[0];
	var setModelTab = modelTabState[1];
	var selDateState = react.useState('');
	var selDate = selDateState[0];
	var setSelDate = selDateState[1];
	var selModelState = react.useState('');
	var selModel = selModelState[0];
	var setSelModel = selModelState[1];
	var busyState = react.useState(false);
	var busy = busyState[0];
	var setBusy = busyState[1];
	var tickState = react.useState(0);
	var tick = tickState[0];
	var setTick = tickState[1];
	var updState = react.useState(null);
	var upd = updState[0];
	var setUpd = updState[1];
	var updBusyState = react.useState(false);
	var updBusy = updBusyState[0];
	var setUpdBusy = updBusyState[1];
	var kpiTipState = react.useState('');
	var kpiTip = kpiTipState[0];
	var setKpiTip = kpiTipState[1];
	var hoverHourState = react.useState(-1);
	var hoverHour = hoverHourState[0];
	var setHoverHour = hoverHourState[1];
	var hoverModelState = react.useState('');
	var hoverModel = hoverModelState[0];
	var setHoverModel = hoverModelState[1];
	var refreshingState = react.useState(false);
	var refreshing = refreshingState[0];
	var setRefreshing = refreshingState[1];
	var refreshedState = react.useState(false);
	var refreshedDone = refreshedState[0];
	var setRefreshedDone = refreshedState[1];

	var runUpdateCheck = function (force) {
		if (typeof fetch !== 'function') return;
		setUpdBusy(true);
		fetch('/netease-red/update-check', force ? { headers: { 'x-ncm-force': '1' } } : void 0)
			.then(function (r) { return r.ok ? r.json() : null; })
			.then(function (j) { if (j) setUpd(j); })
			.catch(function () {})
			.finally(function () { setUpdBusy(false); });
	};

	react.useEffect(function () { runUpdateCheck(false); }, []);

	var refreshSec = (data && data.config && typeof data.config.statsRefreshSec === 'number' && [60, 180, 300, 600, 1800, 0].indexOf(data.config.statsRefreshSec) >= 0)
		? data.config.statsRefreshSec
		: DEFAULT_CONFIG.statsRefreshSec;

	react.useEffect(function () {
		var alive = true;
		var load = function (force) {
			if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
			fetchStatsShared(Boolean(force))
				.then(function (json) {
					if (!alive || !json) return;
					setData(json);
					setErr(null);
					syncSaveTokenStrip(computeShouldHideSaveToken(json.config));
					if (json.config) {
						syncThemeAppearance(json.config.appearance);
						ncmSoundEnabled = Boolean(json.config.soundEnabled);
					}
				})
				.catch(function (e) { if (alive) setErr(String(e && e.message ? e.message : e)); });
		};
		load(tick > 0);
		var timer = refreshSec > 0 ? setInterval(function () { load(false); }, refreshSec * 1000) : null;
		var onVis = function () { if (typeof document !== 'undefined' && document.visibilityState === 'visible' && refreshSec > 0) load(false); };
		var onCfgChange = function () {
			if (alive && sharedPayload) setData(sharedPayload);
		};
		if (typeof document !== 'undefined') document.addEventListener('visibilitychange', onVis);
		if (typeof window !== 'undefined') window.addEventListener('ncm-stats-config-changed', onCfgChange);
		return function () {
			alive = false;
			if (timer) clearInterval(timer);
			if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', onVis);
			if (typeof window !== 'undefined') window.removeEventListener('ncm-stats-config-changed', onCfgChange);
		};
	}, [tick, refreshSec]);

	if (t === void 0) return null;

	var updateConfig = function (patch) {
		setBusy(true);
		var prevCfg = (data && data.config) || DEFAULT_CONFIG;
		var mergedCfg = Object.assign({}, prevCfg, patch);
		syncSaveTokenStrip(computeShouldHideSaveToken(mergedCfg));
		syncOfficialContextPill(computeShouldHideOfficialCtx(mergedCfg));
		if (data) {
			var nextData = Object.assign({}, data, { config: mergedCfg });
			sharedPayload = nextData;
			setData(nextData);
		}
		fetch('/netease-red/config', {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify(patch)
		})
			.then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
			.then(function (res) {
				var finalCfg = (res && res.config) || mergedCfg;
				syncSaveTokenStrip(computeShouldHideSaveToken(finalCfg));
				syncOfficialContextPill(computeShouldHideOfficialCtx(finalCfg));
				if (sharedPayload) {
					sharedPayload = Object.assign({}, sharedPayload, { config: finalCfg });
					setData(sharedPayload);
				}
				if (typeof patch.statsEnabled === 'boolean' && patch.statsEnabled !== prevCfg.statsEnabled) {
					sharedEtag = '';
					setTick(function (k) { return k + 1; });
				}
				if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('ncm-stats-config-changed'));
			})
			.catch(function (e) { setErr(String(e && e.message ? e.message : e)); })
			.finally(function () { setBusy(false); });
	};

	var meta = (data && data.meta) || { scannedSessions: 0, attributedSessions: 0, mainSessionCount: 0, subagentSessionCount: 0, totalRequests: 0, elapsedMs: 0 };

	var headerStreak = 0;
	if (data && Array.isArray(data.daily182)) {
		for (var hsi = data.daily182.length - 1; hsi >= 0; hsi--) {
			if (data.daily182[hsi] && data.daily182[hsi].requests > 0) headerStreak += 1;
			else if (hsi < data.daily182.length - 1) break;
		}
	}
	var iconBtnStyle = {
		width: '28px', height: '28px', borderRadius: '999px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
		border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-bg-overlay, #FFFFFF)',
		color: 'var(--dsw-alias-label-secondary)', cursor: 'pointer', fontSize: '13px', fontWeight: '700', padding: 0
	};
	var header = react.createElement('div', null,
		react.createElement('div', { style: Object.assign({}, S.headRow, { justifyContent: 'space-between' }) },
			react.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', flexWrap: 'wrap', gap: '10px' } },
				react.createElement(VinylDiscSvg, { size: 22, spin: true }),
				react.createElement('h2', { style: S.title }, t('title')),
				data && data.enabled !== false
					? react.createElement('span', { style: S.metaBadge }, fmtTpl(t('metaBadgeTpl'), { attributed: meta.attributedSessions, scanned: meta.scannedSessions, requests: fmtInt(meta.totalRequests), ms: meta.elapsedMs }))
					: null,
				headerStreak > 0 ? react.createElement('span', { style: { fontSize: '11.5px', padding: '2px 10px', borderRadius: '999px', background: 'rgba(236,65,65,0.12)', color: '#EC4141', fontWeight: '600', fontVariantNumeric: 'tabular-nums' } }, fmtTpl(t('streakBadge'), { n: headerStreak })) : null
			),
			react.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: '8px', position: 'relative' } },
				react.createElement('span', {
					onClick: (upd && upd.hasUpdate) ? openPluginSettingsPage : undefined,
					style: {
						display: 'inline-flex', alignItems: 'center', gap: '6px',
						fontSize: '11.5px', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap',
						cursor: (upd && upd.hasUpdate) ? 'pointer' : 'default'
					}
				},
					react.createElement('strong', { style: { color: '#EC4141', fontWeight: '700' } }, 'v' + ((data && data.version) || PLUGIN_VERSION)),
					(upd && upd.hasUpdate)
						? react.createElement('span', { style: { padding: '1px 7px', borderRadius: '999px', background: 'rgba(236,65,65,0.14)', color: '#EC4141', fontWeight: '600' } }, t('newVersionLabel') + ' v' + upd.latestVersion)
						: (upd && upd.enabled !== false && !upd.error
							? react.createElement('span', { style: { color: 'var(--ncm-gold, #B87014)', fontWeight: '500' } }, '✓ ' + t('latestLabel'))
							: null)
				),
				react.createElement('button', {
					type: 'button',
					disabled: updBusy,
					'aria-label': (upd && upd.hasUpdate) ? (t('newVersionLabel') + ' v' + upd.latestVersion) : t('checkUpdateNow'),
					title: updBusy ? t('checkingUpdate') : ((upd && upd.hasUpdate) ? (t('newVersionLabel') + ' v' + upd.latestVersion) : t('checkUpdateNow')),
					className: 'ncm-btn-interactive' + ((upd && upd.hasUpdate && !updBusy) ? ' ncm-update-arrow-hot' : ''),
					style: Object.assign({}, iconBtnStyle, (upd && upd.hasUpdate) ? { borderColor: '#EC4141', color: '#EC4141', background: 'rgba(236,65,65,0.10)' } : null),
					onClick: function () {
						if (upd && upd.hasUpdate) openPluginSettingsPage();
						else runUpdateCheck(true);
					}
				}, updBusy ? react.createElement(SpinnerCircleSvg) : react.createElement(UpArrowSvg)),
				react.createElement('button', {
					type: 'button',
					'aria-label': t('gearBtnTitle'),
					title: t('gearBtnTitle'),
					style: iconBtnStyle,
					onClick: openPluginSettingsPage
				}, react.createElement(GearSvg))
			)
		),
		react.createElement('p', { style: S.desc }, t('desc'))
	);

	if (err && !data) return react.createElement('div', { style: S.root }, header, react.createElement('p', { style: { color: '#EC4141', fontSize: '13px' } }, t('error') + ': ' + err));
	if (!data) return react.createElement('div', { style: S.root }, header, react.createElement('p', { style: S.desc }, t('loading')));
	if (data.enabled === false) {
		return react.createElement('div', { style: S.root }, header,
			react.createElement('div', { style: S.ctrlRow },
				react.createElement('button', { style: S.btnRed, disabled: busy, onClick: function () { updateConfig({ statsEnabled: true }); } }, t('enableStats'))
			),
			react.createElement('p', { style: S.desc }, t('disabledMsg'))
		);
	}

	var slices = Array.isArray(data.slices) ? data.slices : [];
	var daily182 = Array.isArray(data.daily182) ? data.daily182 : [];
	var daily365 = Array.isArray(data.daily365) && data.daily365.length > 0 ? data.daily365 : daily182;
	var activeDaily = winId === '1y' ? daily365 : daily182;
	var todayKey = data.todayKey || (activeDaily.length ? activeDaily[activeDaily.length - 1].date : '');
	var winDaysMap = { today: 1, '7d': 7, '30d': 30, '90d': 90, '6m': 182, '1y': 365 };
	var maxAgeDays = winDaysMap[winId] || 182;
	var allowedDateSet = {};
	var startIdx = Math.max(0, activeDaily.length - maxAgeDays);
	for (var ai = startIdx; ai < activeDaily.length; ai++) {
		allowedDateSet[activeDaily[ai].date] = true;
	}

	var inWindow = function (dateStr) {
		if (winId === 'today') return dateStr === todayKey;
		return Boolean(allowedDateSet[dateStr]);
	};

	var dayAggMap = {};
	for (var si = 0; si < slices.length; si++) {
		var sl = slices[si];
		if (selModel && sl.model !== selModel && sl.provider !== selModel) continue;
		var curD = dayAggMap[sl.date];
		if (!curD) {
			curD = { uncached: 0, cacheRead: 0, cacheWrite: 0, output: 0, requests: 0 };
			dayAggMap[sl.date] = curD;
		}
		curD.uncached += sl.uncached;
		curD.cacheRead += sl.cacheRead;
		curD.cacheWrite += sl.cacheWrite;
		curD.output += sl.output;
		curD.requests += sl.requests;
	}

	var heatmapDays = activeDaily.map(function (d) {
		var hit = dayAggMap[d.date] || { uncached: 0, cacheRead: 0, cacheWrite: 0, output: 0, requests: 0 };
		return {
			date: d.date,
			ts: d.ts,
			inWindow: inWindow(d.date),
			val: metricValue(hit, metric),
			uncachedInputTokens: hit.uncached,
			cacheReadTokens: hit.cacheRead,
			outputTokens: hit.output,
			totalTokens: hit.uncached + hit.cacheRead + hit.cacheWrite + hit.output,
			requests: hit.requests
		};
	});

	var streakDays = 0;
	for (var k = heatmapDays.length - 1; k >= 0; k--) {
		if (heatmapDays[k].requests > 0) streakDays += 1;
		else if (k < heatmapDays.length - 1) break;
	}

	var totUnc = 0, totCR = 0, totCW = 0, totOut = 0, totReas = 0, totReq = 0;
	var activeDaySet = {};
	var peakDay = { date: '—', val: 0 };
	var dayTotalsInFilter = {};
	var groupMap = {};

	for (var idx = 0; idx < slices.length; idx++) {
		var row = slices[idx];
		if (!inWindow(row.date)) continue;
		if (selDate && row.date !== selDate) continue;
		if (selModel && row.model !== selModel && row.provider !== selModel) continue;

		totUnc += row.uncached;
		totCR += row.cacheRead;
		totCW += row.cacheWrite;
		totOut += row.output;
		totReas += row.reasoning || 0;
		totReq += row.requests;
		if (row.requests > 0) activeDaySet[row.date] = true;

		var dv = (dayTotalsInFilter[row.date] || 0) + metricValue(row, metric);
		dayTotalsInFilter[row.date] = dv;
		if (dv > peakDay.val) peakDay = { date: row.date.slice(5), val: dv };

		var gKey = modelTab === 'providers' ? row.provider : row.model;
		var g = groupMap[gKey];
		if (!g) {
			g = { key: gKey, provider: row.provider, uncached: 0, cacheRead: 0, cacheWrite: 0, output: 0, requests: 0 };
			groupMap[gKey] = g;
		}
		g.uncached += row.uncached;
		g.cacheRead += row.cacheRead;
		g.cacheWrite += row.cacheWrite;
		g.output += row.output;
		g.requests += row.requests;
	}

	var totIn = totUnc + totCR + totCW;
	var avgHitRate = totIn > 0 ? (Math.round((totCR / totIn) * 10000) / 100) : 0;
	var mainVal = metricValue({ uncached: totUnc, cacheRead: totCR, cacheWrite: totCW, output: totOut, requests: totReq }, metric);
	var activeDaysCount = Object.keys(activeDaySet).length;
	var avgPerActiveDay = activeDaysCount > 0 ? Math.round(mainVal / activeDaysCount) : 0;

	var groupRows = Object.keys(groupMap).map(function (k) {
		var g = groupMap[k];
		var gIn = g.uncached + g.cacheRead + g.cacheWrite;
		var gVal = metricValue(g, metric);
		return {
			key: g.key,
			provider: g.provider,
			requests: g.requests,
			uncached: g.uncached,
			cacheRead: g.cacheRead,
			output: g.output,
			val: gVal,
			hitRate: gIn > 0 ? Math.round((g.cacheRead / gIn) * 100) : 0,
			share: mainVal > 0 ? (Math.round((gVal / mainVal) * 1000) / 10) : 0
		};
	}).sort(function (a, b) { return b.val - a.val; });

	var maxGroupVal = groupRows.length > 0 ? Math.max(1, groupRows[0].val) : 1;
	var mainLabelKey = metric === 'total' ? 'kpiMainTotal' : metric === 'net' ? 'kpiMainNet' : metric === 'calls' ? 'kpiMainCalls' : 'kpiMainWeighted';

	// 专辑收录范围随当前时间窗 / 日期 / 曲目筛选实时联动去重统计
	var scopeMainCount = meta.mainSessionCount;
	var scopeSubCount = meta.subagentSessionCount;
	var scopeTotalCount = meta.attributedSessions;
	if (Array.isArray(data.sessionScopes) && data.sessionScopes.length > 0) {
		scopeMainCount = 0;
		scopeSubCount = 0;
		for (var sci = 0; sci < data.sessionScopes.length; sci++) {
			var sc = data.sessionScopes[sci];
			if (!sc || !Array.isArray(sc.combos)) continue;
			var comboHit = false;
			for (var sdi = 0; sdi < sc.combos.length; sdi++) {
				var parts = String(sc.combos[sdi]).split('|');
				var dKey = parts[0] || '';
				var mKey = parts[1] || '';
				var pKey = parts[2] || '';
				if (!inWindow(dKey)) continue;
				if (selDate && dKey !== selDate) continue;
				if (selModel && mKey !== selModel && pKey !== selModel) continue;
				comboHit = true;
				break;
			}
			if (!comboHit) continue;
			if (sc.isSubagent) scopeSubCount += 1;
			else scopeMainCount += 1;
		}
		scopeTotalCount = scopeMainCount + scopeSubCount;
	}

	// 24 小时昼夜律动：基于 hourlySlices 按当前时间窗 / 日期 / 曲目 / 指标实时重算
	var hBuckets = [];
	for (var hbi = 0; hbi < 24; hbi++) {
		hBuckets.push({ hour: hbi, uncached: 0, cacheRead: 0, cacheWrite: 0, output: 0, requests: 0, val: 0, total: 0 });
	}
	var hasHourlySlices = Array.isArray(data.hourlySlices) && data.hourlySlices.length > 0;
	if (hasHourlySlices) {
		for (var hsi = 0; hsi < data.hourlySlices.length; hsi++) {
			var hsl = data.hourlySlices[hsi];
			if (!hsl || !inWindow(hsl.date)) continue;
			if (selDate && hsl.date !== selDate) continue;
			if (selModel && hsl.model !== selModel && hsl.provider !== selModel) continue;
			var hh = hsl.hour;
			if (hh < 0 || hh >= 24) continue;
			var hb = hBuckets[hh];
			hb.uncached += hsl.uncached || 0;
			hb.cacheRead += hsl.cacheRead || 0;
			hb.cacheWrite += hsl.cacheWrite || 0;
			hb.output += hsl.output || 0;
			hb.requests += hsl.requests || 0;
		}
	} else if (data && data.hourly && Array.isArray(data.hourly.tokens)) {
		for (var hfi = 0; hfi < 24; hfi++) {
			hBuckets[hfi].total = Number(data.hourly.tokens[hfi]) || 0;
			hBuckets[hfi].requests = (Array.isArray(data.hourly.requests) ? Number(data.hourly.requests[hfi]) : 0) || 0;
		}
	}
	var hPeakHour = -1;
	var hPeakVal = 0;
	var hTotalVal = 0;
	var hNightVal = 0;
	var hTokensArr = [];
	for (var hci = 0; hci < 24; hci++) {
		var bItem = hBuckets[hci];
		if (hasHourlySlices) {
			bItem.total = bItem.uncached + bItem.cacheRead + bItem.cacheWrite + bItem.output;
			bItem.val = metricValue(bItem, metric);
		} else {
			bItem.val = metric === 'calls' ? bItem.requests : bItem.total;
		}
		hTokensArr.push(bItem.val);
		hTotalVal += bItem.val;
		if (hci >= 22 || hci <= 4) hNightVal += bItem.val;
		if (bItem.val > hPeakVal) {
			hPeakVal = bItem.val;
			hPeakHour = hci;
		}
	}
	var hNightSharePct = hTotalVal > 0 ? Math.round((hNightVal / hTotalVal) * 100) : 0;

	var handleWinChange = function (nextWin) {
		setWinId(nextWin);
		if (selDate) {
			var nextDaily = nextWin === '1y' ? daily365 : daily182;
			var nextDays = winDaysMap[nextWin] || 182;
			var nextStart = Math.max(0, nextDaily.length - nextDays);
			var kept = false;
			if (nextWin === 'today') kept = selDate === todayKey;
			else {
				for (var ni = nextStart; ni < nextDaily.length; ni++) {
					if (nextDaily[ni].date === selDate) { kept = true; break; }
				}
			}
			if (!kept) setSelDate('');
		}
	};
	var handleManualRefresh = function () {
		if (refreshing) return;
		setRefreshing(true);
		setRefreshedDone(false);
		sharedEtag = '';
		var startedAt = Date.now();
		fetchStats(true).then(function (payload) {
			if (payload) setData(payload);
			var wait = Math.max(0, 380 - (Date.now() - startedAt));
			setTimeout(function () {
				setRefreshing(false);
				setRefreshedDone(true);
				setTimeout(function () { setRefreshedDone(false); }, 1300);
			}, wait);
		}).catch(function () {
			setRefreshing(false);
		});
	};
	var ctrlBar = react.createElement('div', { style: S.ctrlRow },
		react.createElement(SegmentedControl, {
			items: [['weighted', t('mWeighted')], ['total', t('mTotal')], ['net', t('mNet')], ['calls', t('mCalls')]],
			value: metric,
			onChange: setMetric
		}),
		react.createElement(SegmentedControl, {
			items: [['today', t('wToday')], ['7d', t('w7d')], ['30d', t('w30d')], ['90d', t('w90d')], ['6m', t('wHalfYear')], ['1y', t('wYear')]],
			value: winId,
			onChange: handleWinChange
		}),
		react.createElement('button', {
			type: 'button',
			disabled: refreshing,
			className: 'ncm-btn-interactive',
			style: Object.assign({}, S.btn, {
				display: 'inline-flex', alignItems: 'center', gap: '5px',
				borderColor: refreshing ? 'rgba(236,65,65,0.48)' : (refreshedDone ? 'var(--ncm-gold-border, rgba(184,112,20,0.42))' : undefined),
				color: refreshing ? '#EC4141' : (refreshedDone ? 'var(--ncm-gold, #B87014)' : S.btn.color)
			}),
			onClick: handleManualRefresh
		},
			refreshedDone ? null : react.createElement(RefreshSvg, { spin: refreshing }),
			refreshing ? t('refreshing') : (refreshedDone ? ('✓ ' + t('refreshed')) : t('refresh'))
		),
		react.createElement('button', { style: S.btn, onClick: function () { downloadCsv(activeDaily); } }, t('exportCsv')),
		react.createElement('button', {
			style: S.btnRed,
			onClick: function () {
				downloadVinylReportCard({
					t: t,
					version: (data && data.version) || PLUGIN_VERSION,
					todayKey: todayKey,
					topModel: groupRows.length > 0 ? groupRows[0].key : '—',
					weightedText: fmtMetric(mainVal, metric),
					hitRate: avgHitRate,
					activeDays: activeDaysCount,
					streak: headerStreak,
					calls: totReq,
					peakHour: hPeakHour,
					nightSharePct: hNightSharePct,
					hourlyTokens: hTokensArr
				});
			}
		}, '♪ ' + t('exportReportCard'))
	);

	var hasFilter = Boolean(selDate || selModel);
	var filterBar = react.createElement('div', { style: S.filterBar },
		react.createElement('span', null, t('filterPrefix')),
		!hasFilter ? react.createElement('span', null, t('filterEmpty')) : null,
		selDate ? react.createElement('button', { style: S.filterChip, onClick: function () { setSelDate(''); } }, fmtTpl(t('chipDate'), { v: selDate })) : null,
		selModel ? react.createElement('button', { style: S.filterChip, onClick: function () { setSelModel(''); } }, fmtTpl(t('chipModel'), { v: selModel })) : null,
		hasFilter ? react.createElement('button', { style: { marginLeft: 'auto', border: 'none', background: 'transparent', color: '#EC4141', cursor: 'pointer', fontSize: '12px' }, onClick: function () { setSelDate(''); setSelModel(''); } }, t('clearFilter')) : null
	);

	var mainFormulaKey = metric === 'total' ? 'kpiFormulaTotal' : metric === 'net' ? 'kpiFormulaNet' : metric === 'calls' ? 'kpiFormulaCalls' : 'kpiFormulaWeighted';
	var kpiCards = react.createElement('div', { style: S.kpiGrid },
		react.createElement('div', {
			className: 'ncm-kpi-card', style: S.kpiCard,
			onMouseEnter: function () { setKpiTip('main'); },
			onMouseLeave: function () { setKpiTip(''); }
		},
			react.createElement('div', { style: S.kpiLabel }, t(mainLabelKey)),
			kpiTip === 'main' ? react.createElement('div', {
				className: 'ncm-hover-tip', style: Object.assign({}, S.hoverTip, { left: '12px', top: 'calc(100% + 6px)', width: '290px' })
			},
				react.createElement('div', { style: { fontWeight: '700', marginBottom: '4px', display: 'flex', justifyContent: 'space-between', gap: '8px' } },
					react.createElement('span', null, t('kpiFormulaTitle')),
					react.createElement('span', { style: { color: '#EC4141' } }, fmtMetric(mainVal, metric))
				),
				react.createElement('div', { style: { color: 'var(--ncm-gold, #B87014)', fontWeight: '600', marginBottom: '4px' } }, t(mainFormulaKey)),
				react.createElement('div', { style: { fontSize: '11.5px', color: 'var(--dsw-alias-label-secondary)', marginBottom: '4px' } },
					fmtTpl(t('hoverBreakdownSub'), { unc: fmtTok(totUnc), cr: fmtTok(totCR), out: fmtTok(totOut) }) + ' · ' + fmtTpl(t('modelPlays'), { n: fmtInt(totReq) })
				),
				react.createElement('div', { style: { fontSize: '11px', color: 'var(--dsw-alias-label-tertiary)' } }, t('kpiFormulaDesc'))
			) : null,
			react.createElement('div', { style: S.kpiVal }, fmtMetric(mainVal, metric)),
			react.createElement('div', { style: S.kpiSub }, fmtTpl(t('kpiMainSub'), { unc: fmtTok(totUnc), cr: fmtTok(totCR), out: fmtTok(totOut) }))
		),
		react.createElement('div', {
			className: 'ncm-kpi-card', style: S.kpiCard,
			onMouseEnter: function () { setKpiTip('hit'); },
			onMouseLeave: function () { setKpiTip(''); }
		},
			react.createElement('div', { style: S.kpiLabel }, t('kpiHitRate')),
			kpiTip === 'hit' ? react.createElement('div', {
				className: 'ncm-hover-tip', style: Object.assign({}, S.hoverTip, { right: '12px', top: 'calc(100% + 6px)', width: '286px' })
			},
				react.createElement('div', { style: { fontWeight: '700', marginBottom: '4px', display: 'flex', justifyContent: 'space-between', gap: '8px' } },
					react.createElement('span', null, t('kpiHitFormulaTitle')),
					react.createElement('span', { style: { color: 'var(--ncm-gold, #B87014)' } }, avgHitRate.toFixed(2) + '%')
				),
				react.createElement('div', { style: { color: 'var(--ncm-gold, #B87014)', fontWeight: '600', marginBottom: '4px' } }, t('kpiHitFormulaEq')),
				react.createElement('div', { style: { fontSize: '11.5px', color: 'var(--dsw-alias-label-secondary)', marginBottom: '4px' } },
					fmtTok(totCR) + ' ÷ ' + fmtTok(totIn) + (totReas > 0 ? fmtTpl(t('kpiHitSubReas'), { n: fmtTok(totReas) }) : '')
				),
				react.createElement('div', { style: { fontSize: '11px', color: 'var(--dsw-alias-label-tertiary)' } }, t('kpiHitFormulaDesc'))
			) : null,
			react.createElement('div', { style: Object.assign({}, S.kpiVal, { color: 'var(--ncm-gold, #B87014)' }) }, avgHitRate.toFixed(2) + '%'),
			react.createElement('div', { style: S.kpiSub }, fmtTpl(t('kpiHitSubIn'), { n: fmtTok(totIn) }) + (totReas > 0 ? fmtTpl(t('kpiHitSubReas'), { n: fmtTok(totReas) }) : ''))
		),
		react.createElement('div', {
			className: 'ncm-kpi-card', style: S.kpiCard,
			onMouseEnter: function () { setKpiTip('active'); },
			onMouseLeave: function () { setKpiTip(''); }
		},
			react.createElement('div', { style: S.kpiLabel }, t('kpiActive')),
			kpiTip === 'active' ? react.createElement('div', {
				className: 'ncm-hover-tip', style: Object.assign({}, S.hoverTip, { left: '12px', top: 'calc(100% + 6px)', width: '280px' })
			},
				react.createElement('div', { style: { fontWeight: '700', marginBottom: '4px' } }, t('kpiActiveTipTitle')),
				react.createElement('div', { style: { color: 'var(--ncm-gold, #B87014)', fontWeight: '600', marginBottom: '4px' } },
					fmtTpl(t('kpiActiveTipEq'), { avg: fmtMetric(avgPerActiveDay, metric), streak: streakDays })
				),
				react.createElement('div', { style: { fontSize: '11px', color: 'var(--dsw-alias-label-tertiary)' } }, t('kpiActiveTipDesc'))
			) : null,
			react.createElement('div', { style: S.kpiVal }, fmtTpl(t('kpiDaysVal'), { n: activeDaysCount })),
			react.createElement('div', { style: S.kpiSub }, fmtTpl(t('kpiPeakSub'), { date: peakDay.date, val: fmtMetric(peakDay.val, metric) }))
		),
		react.createElement('div', {
			className: 'ncm-kpi-card', style: S.kpiCard,
			onMouseEnter: function () { setKpiTip('scope'); },
			onMouseLeave: function () { setKpiTip(''); }
		},
			react.createElement('div', { style: S.kpiLabel }, t('kpiScope')),
			kpiTip === 'scope' ? react.createElement('div', {
				className: 'ncm-hover-tip', style: Object.assign({}, S.hoverTip, { right: '12px', top: 'calc(100% + 6px)', width: '280px' })
			},
				react.createElement('div', { style: { fontWeight: '700', marginBottom: '4px' } }, t('kpiScopeTipTitle')),
				react.createElement('div', { style: { color: 'var(--ncm-gold, #B87014)', fontWeight: '600', marginBottom: '4px' } },
					fmtTpl(t('kpiScopeTipEq'), { main: scopeMainCount, sub: scopeSubCount, total: scopeTotalCount })
				),
				react.createElement('div', { style: { fontSize: '11px', color: 'var(--dsw-alias-label-tertiary)' } }, t('kpiScopeTipDesc'))
			) : null,
			react.createElement('div', { style: S.kpiVal }, fmtTpl(t('kpiMainAlbumVal'), { n: scopeMainCount })),
			react.createElement('div', { style: S.kpiSub }, fmtTpl(t('kpiScopeSub'), { total: scopeTotalCount, sub: scopeSubCount }))
		)
	);

	var dailyCard = react.createElement('div', { style: S.cardBox },
		react.createElement('div', { style: S.cardHead },
			react.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: '7px' } }, react.createElement(EqBarsSvg, { size: 14 }), react.createElement('h3', { style: S.cardTitle }, t('secDaily'))),
			react.createElement(SegmentedControl, {
				items: [['grid', t('tabGrid')], ['trend', t('tabTrend')]],
				value: chartTab,
				onChange: setChartTab
			})
		),
		react.createElement('p', { style: S.cardSub }, t('secDailyHint')),
		chartTab === 'grid'
			? react.createElement(HeatmapGrid, { t: t, days: heatmapDays, metric: metric, selectedDate: selDate, onSelectDate: setSelDate, streakDays: streakDays, avgPerActiveDay: avgPerActiveDay })
			: react.createElement(Trend14Chart, { t: t, days: heatmapDays, selectedDate: selDate, onSelectDate: setSelDate })
	);

	var modelCard = react.createElement('div', { style: S.cardBox },
		react.createElement('div', { style: S.cardHead },
			react.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: '7px' } }, react.createElement(HeadphoneSvg, null), react.createElement('h3', { style: S.cardTitle }, t('secModel'))),
			react.createElement(SegmentedControl, {
				items: [['models', t('tabModels')], ['providers', t('tabProviders')]],
				value: modelTab,
				onChange: setModelTab
			})
		),
		react.createElement('p', { style: S.cardSub }, t('secModelHint')),
		groupRows.length === 0
			? react.createElement('p', { style: S.desc }, t('noData'))
			: groupRows.map(function (g) {
				var barPct = Math.max(2, Math.round((g.val / maxGroupVal) * 100));
				var sumParts = Math.max(1, g.uncached + g.cacheRead + g.output);
				var pUnc = Math.round((g.uncached / sumParts) * 100);
				var pCR = Math.round((g.cacheRead / sumParts) * 100);
				var pOut = Math.max(0, 100 - pUnc - pCR);
				var isPicked = selModel === g.key;
				var isRowHover = hoverModel === g.key;
				return react.createElement('div', {
					key: g.key,
					onMouseEnter: function () { setHoverModel(g.key); },
					onMouseLeave: function () { setHoverModel(''); },
					onClick: function () { setSelModel(isPicked ? '' : g.key); },
					className: 'ncm-model-row', style: { position: 'relative', padding: '7px 8px', margin: '0 -8px 4px', borderRadius: '8px', cursor: 'pointer', background: isPicked ? 'rgba(236,65,65,0.08)' : (isRowHover ? 'var(--dsw-alias-bg-layer-2)' : 'transparent'), transition: 'background 0.14s ease' }
				},
					isRowHover ? react.createElement('div', {
						className: 'ncm-hover-tip', style: Object.assign({}, S.hoverTip, { right: '8px', bottom: 'calc(100% + 6px)' })
					},
						react.createElement('div', { style: { fontWeight: '700', marginBottom: '4px', display: 'flex', justifyContent: 'space-between', gap: '10px' } },
							react.createElement('span', null, g.key),
							react.createElement('span', { style: { color: '#EC4141' } }, fmtMetric(g.val, metric))
						),
						react.createElement('div', { style: { fontSize: '11.5px', color: 'var(--ncm-gold, #C67D1A)', fontWeight: '600', marginBottom: '2px' } },
							fmtTpl(t('hoverBreakdownSub'), { unc: fmtTok(g.uncached), cr: fmtTok(g.cacheRead), out: fmtTok(g.output) })
						),
						react.createElement('div', { style: { fontSize: '11px', color: 'var(--dsw-alias-label-tertiary)' } },
							fmtTpl(t('hoverSharePlays'), { share: g.share, req: fmtInt(g.requests) }) + ' · ' + g.hitRate + '%'
						)
					) : null,
					react.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '5px', fontSize: '12.5px' } },
						react.createElement('strong', { style: { color: isPicked ? '#EC4141' : 'var(--dsw-alias-label-primary)' } }, g.key),
						react.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: '10px', fontVariantNumeric: 'tabular-nums', fontSize: '12px', color: 'var(--dsw-alias-label-tertiary)' } },
							react.createElement('span', null, fmtTpl(t('modelPlays'), { n: fmtInt(g.requests) })),
							react.createElement('span', null, g.hitRate + '%'),
							react.createElement('strong', { style: { color: 'var(--dsw-alias-label-primary)' } }, fmtMetric(g.val, metric)),
							react.createElement('span', null, g.share + '%'),
							react.createElement('span', { style: { padding: '1px 7px', borderRadius: '6px', border: '1px solid var(--dsw-alias-border-l2)', fontSize: '11px' } }, g.provider)
						)
					),
					react.createElement('div', { style: { height: '6px', borderRadius: '99px', background: 'var(--dsw-alias-bg-layer-3, #EFEFF2)', overflow: 'hidden' } },
						react.createElement('div', { style: { height: '100%', width: barPct + '%', display: 'flex', borderRadius: '99px', overflow: 'hidden' } },
							pUnc > 0 ? react.createElement('div', { style: { width: pUnc + '%', background: 'var(--ncm-chart-uncached, #8B1A2B)' } }) : null,
							pCR > 0 ? react.createElement('div', { style: { width: pCR + '%', background: 'var(--ncm-chart-cache, #E03A3A)' } }) : null,
							pOut > 0 ? react.createElement('div', { style: { width: pOut + '%', background: 'var(--ncm-chart-output, #B56A10)' } }) : null
						)
					)
				);
			})
	);

	var updateBanner = (upd && upd.hasUpdate)
		? react.createElement('div', {
			style: {
				display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px',
				padding: '9px 14px', borderRadius: '10px', marginBottom: '12px',
				border: '1px solid rgba(236,65,65,0.35)', background: 'rgba(236,65,65,0.08)',
				color: '#EC4141', fontSize: '12.5px', fontWeight: '600'
			}
		}, fmtTpl(t('updateHintBanner'), { ver: upd.latestVersion }))
		: null;

	var hMax = Math.max(1, hPeakVal);
	var hoveredHItem = (hoverHour >= 0 && hoverHour < 24) ? hBuckets[hoverHour] : null;
	var hoveredHShare = (hoveredHItem && hTotalVal > 0) ? (Math.round((hoveredHItem.val / hTotalVal) * 1000) / 10) : 0;
	var hourlyCard = react.createElement('div', { style: Object.assign({}, S.cardBox, { position: 'relative' }) },
		react.createElement('div', { style: S.cardHead },
			react.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: '7px' } }, react.createElement(EqBarsSvg, { size: 14 }), react.createElement('h3', { style: S.cardTitle }, t('secHourly'))),
			react.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } },
				hPeakHour >= 0 ? react.createElement('span', { style: { padding: '2px 8px', borderRadius: '999px', background: 'rgba(236,65,65,0.12)', color: '#EC4141', fontSize: '11.5px', fontWeight: '600' } }, fmtTpl(t('peakHourBadge'), { h: String(hPeakHour).padStart(2, '0') })) : null,
				hNightSharePct > 0 ? react.createElement('span', { style: { padding: '2px 8px', borderRadius: '999px', background: 'var(--dsw-alias-bg-layer-2)', color: 'var(--dsw-alias-label-secondary)', fontSize: '11.5px' } }, fmtTpl(t('nightShareBadge'), { p: hNightSharePct })) : null
			)
		),
		react.createElement('p', { style: S.cardSub }, t('secHourlyHint')),
		hoveredHItem ? react.createElement('div', {
			className: 'ncm-hover-tip', style: Object.assign({}, S.hoverTip, hoverHour >= 12 ? { left: '16px', top: '44px' } : { right: '16px', top: '44px' })
		},
			react.createElement('div', { style: { fontWeight: '700', marginBottom: '4px', display: 'flex', justifyContent: 'space-between', gap: '12px' } },
				react.createElement('span', null, String(hoveredHItem.hour).padStart(2, '0') + ':00 – ' + String(hoveredHItem.hour).padStart(2, '0') + ':59'),
				react.createElement('span', { style: { color: '#EC4141' } }, fmtMetric(hoveredHItem.val, metric))
			),
			hasHourlySlices ? react.createElement('div', { style: { fontSize: '11.5px', color: 'var(--ncm-gold, #C67D1A)', fontWeight: '600', marginBottom: '2px' } },
				fmtTpl(t('hoverBreakdownSub'), { unc: fmtTok(hoveredHItem.uncached), cr: fmtTok(hoveredHItem.cacheRead), out: fmtTok(hoveredHItem.output) })
			) : null,
			react.createElement('div', { style: { fontSize: '11px', color: 'var(--dsw-alias-label-tertiary)' } },
				fmtTpl(t('hoverSharePlays'), { share: hoveredHShare, req: fmtInt(hoveredHItem.requests) })
			)
		) : null,
		react.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(24, minmax(0, 1fr))', gap: '4px', paddingTop: '6px' } },
			hBuckets.map(function (hb) {
				var h = hb.hour;
				var val = hb.val;
				var pctH = val > 0 ? Math.max(8, Math.round((val / hMax) * 100)) : 4;
				var isPeak = h === hPeakHour && val > 0;
				var isHov = h === hoverHour;
				var isNight = h >= 22 || h <= 4;
				var barBg = (isPeak || isHov) ? '#EC4141' : (val > 0 ? (isNight ? 'rgba(236,65,65,0.52)' : 'rgba(236,65,65,0.32)') : 'var(--dsw-alias-bg-layer-3, #ECECEF)');
				return react.createElement('div', {
					key: h,
					onMouseEnter: function () { setHoverHour(h); },
					onMouseLeave: function () { setHoverHour(-1); },
					style: { display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }
				},
					react.createElement('div', { style: { width: '100%', height: '68px', display: 'flex', alignItems: 'flex-end' } },
						react.createElement('div', { className: isPeak ? 'ncm-peak-bar' : '', style: { width: '100%', height: pctH + '%', minHeight: '3px', borderRadius: '4px 4px 1px 1px', background: barBg, transition: 'height 0.22s cubic-bezier(0.22, 1, 0.36, 1), background 0.14s ease, transform 0.14s ease', transform: isHov ? 'scaleY(1.04)' : 'none', transformOrigin: 'bottom center' } })
					),
					react.createElement('span', { style: { height: '16px', lineHeight: '16px', marginTop: '4px', fontSize: '9.5px', color: (isPeak || isHov) ? '#EC4141' : 'var(--dsw-alias-label-tertiary)', fontWeight: (isPeak || isHov) ? '700' : '400', fontVariantNumeric: 'tabular-nums' } }, (h % 3 === 0 || isPeak || isHov) ? String(h).padStart(2, '0') : ' ')
				);
			})
		)
	);

	var updateBar = react.createElement('div', {
		style: { display: 'flex', justifyContent: 'flex-end', marginTop: '4px' }
	},
		react.createElement('button', { className: 'ncm-btn-interactive', style: S.btn, onClick: function () { downloadDiagLog(err); } }, t('exportDiag'))
	);

	return react.createElement('div', {
		style: { width: '100%', height: '100%', overflowY: 'auto', padding: '24px 32px', boxSizing: 'border-box' }
	},
		react.createElement('div', { style: Object.assign({}, S.root, { margin: '0 auto' }) },
			updateBanner, header, ctrlBar, filterBar, kpiCards, dailyCard, hourlyCard, modelCard, updateBar
		)
	);
}

function NetEaseStatsSection(props) {
	try {
		return NetEaseStatsSectionInner(props);
	} catch (err) {
		var tFn = (props && typeof props.t === 'function') ? props.t : function (k) { return LOCALE_ZH[k] || k; };
		return react && typeof react.createElement === 'function'
			? react.createElement('div', { style: { padding: '12px', fontSize: '13px', color: '#EC4141' } }, tFn('renderError') + String(err))
			: null;
	}
}

var inject = ['theme'];

function apply(ctx) {
	ctx.effect(function () {
		try { return ctx.theme.overrideTokens('netease-red-skin', NCM_THEME_TOKENS); } catch (_) {}
	}, PLUGIN_ID + ': netease-red token layer');

	ctx.effect(function () {
		if (typeof document === 'undefined' || !document.head) return;
		var tag = document.createElement('style');
		tag.dataset.plugin = PLUGIN_ID;
		tag.textContent = NCM_GLOBAL_CSS;
		document.head.appendChild(tag);

		syncSaveTokenStrip(computeShouldHideSaveToken(sharedPayload && sharedPayload.config));
		syncOfficialContextPill(computeShouldHideOfficialCtx(sharedPayload && sharedPayload.config));
		if (sharedPayload && sharedPayload.config) syncThemeAppearance(sharedPayload.config.appearance);
		var unmountEqDock = mountEqDock();
		var stopDomEnhancer = installNcmDomEnhancer();
		return function () {
			stopDomEnhancer();
			unmountEqDock();
			cleanupAllMiniEq();
			syncThemeAppearance('auto');
			ncmWasStreaming = false;
			ncmActiveSessionIds = [];
			syncSaveTokenStrip(false);
			syncOfficialContextPill(false);
			syncStreamingState(false);
			tag.remove();
		};
	}, PLUGIN_ID + ': global css & top bar');

	var mountSettings = function (sCtx) {
		try {
			if (!sCtx || !sCtx.slots || !sCtx.locale) return;
			sCtx.effect(function () {
				return sCtx.locale.register(NS, { zh: LOCALE_ZH, en: LOCALE_EN });
			}, PLUGIN_ID + ': locale dictionaries');

			var t = sCtx.locale.bind(NS);
			sCtx.slots.inject('sidebar.panellist', function () {
				return sCtx.slots.register({
					name: 'sidebar.panellist',
					id: 'netease-red-rhythm',
					order: 35,
					label: function () { return t('nav'); },
					locale: NS
				}, SidebarRhythmIcon);
			});
			sCtx.slots.inject('main', function () {
				return sCtx.slots.register({
					name: 'main',
					key: 'netease-red-rhythm',
					locale: NS,
					inject: function () { return { t: t }; }
				}, NetEaseStatsSection);
			});
			sCtx.slots.inject('plugins.bundle.config', function () {
				return sCtx.slots.register({
					name: 'plugins.bundle.config',
					key: PLUGIN_ID,
					locale: NS,
					inject: function () { return { t: t }; }
				}, PluginBundleConfigCard);
			});
			sCtx.slots.inject('conversation.composer.dock', function () {
				return sCtx.slots.register({
					name: 'conversation.composer.dock',
					id: 'netease-red-telemetry',
					order: 4,
					label: function () { return t('nav'); },
					locale: NS,
					inject: function () { return { t: t }; }
				}, ComposerTelemetryPill);
			});
		} catch (_) {}
	};

	if (typeof ctx.inject === 'function') {
		ctx.inject(['slots', 'locale'], mountSettings);
	} else {
		mountSettings(ctx);
	}
}

exports.apply = apply;
exports.inject = inject;
exports.NCM_THEME_TOKENS = NCM_THEME_TOKENS;
