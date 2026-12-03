/*
 * dsh-theme-netease-red — 客户端 DOM 视觉增强器
 *
 * 职责：
 * - 胶囊显隐与 Token Saver / 官方上下文环收纳同步
 * - 42 柱频谱 EQ Dock 挂载与位置避让（自动避开插话排队栏）
 * - 外观主题（经典红白 / 黑胶暗夜 / 跟随宿主）同步与 Web Audio 完成提示音
 * - 侧栏 3 柱迷你音轨、播放/停止按钮、工作区黑胶图标、文案零闪烁源头拦截与卸载还原
 */

/** 只有「收纳开关开启」且「本插件胶囊可见」时才隐藏 save-token 原生胶囊 */
function computeShouldHideSaveToken(cfg) {
	if (!cfg) return true;
	return cfg.mergeSaveTokenPill !== false && cfg.capsuleEnabled !== false && cfg.statsEnabled !== false;
}

function syncSaveTokenStrip(hide) {
	try {
		if (typeof document === 'undefined' || !document.documentElement) return;
		if (hide) document.documentElement.setAttribute('data-ncm-hide-st-strip', '1');
		else document.documentElement.removeAttribute('data-ncm-hide-st-strip');
	} catch (_) {}
}

function computeShouldHideOfficialCtx(cfg) {
	if (!cfg) return true;
	return cfg.capsuleEnabled !== false && cfg.statsEnabled !== false;
}

function syncOfficialContextPill(hide) {
	try {
		if (typeof document === 'undefined' || !document.documentElement) return;
		if (hide) document.documentElement.setAttribute('data-ncm-hide-official-ctx', '1');
		else document.documentElement.removeAttribute('data-ncm-hide-official-ctx');
	} catch (_) {}
}

var ncmEqDockEl = null;
var ncmEqLastGeom = '';

function positionEqDock(force) {
	try {
		if (!ncmEqDockEl || typeof document === 'undefined' || typeof document.querySelector !== 'function') return;
		if (!force && !ncmWasStreaming) return;
		var card = document.querySelector('[data-composer-card]');
		if (!card || typeof card.getBoundingClientRect !== 'function') {
			ncmEqDockEl.style.display = 'none';
			ncmEqLastGeom = '';
			return;
		}
		var rect = card.getBoundingClientRect();
		if (rect.width < 120 || rect.height < 20 || (typeof rect.bottom === 'number' && rect.bottom <= 0)) {
			ncmEqDockEl.style.display = 'none';
			ncmEqLastGeom = '';
			return;
		}
		ncmEqDockEl.style.display = '';
		var l = Math.round(rect.left);
		var w = Math.round(rect.width);
		var anchorTop = rect.top;
		var containers = [];
		var seat = typeof card.closest === 'function' ? card.closest('[data-composer-seat]') : null;
		if (seat) containers.push(seat);
		if (card.parentElement && card.parentElement !== seat) containers.push(card.parentElement);
		for (var ci = 0; ci < containers.length; ci++) {
			var cNode = containers[ci];
			if (!cNode || !cNode.children) continue;
			for (var si = 0; si < cNode.children.length; si++) {
				var sib = cNode.children[si];
				if (!sib || sib === card || typeof sib.getBoundingClientRect !== 'function') continue;
				if (typeof sib.contains === 'function' && sib.contains(card)) continue;
				var sibCls = String(sib.className || '');
				if (sibCls.indexOf('ncm-capsule-popover') >= 0 || sibCls.indexOf('ncm-dock-wrap') >= 0 || sibCls.indexOf('ncm-eq-dock') >= 0) continue;
				if (typeof sib.getAttribute === 'function' && sib.getAttribute('data-plugin') === PLUGIN_ID) continue;
				var sr = sib.getBoundingClientRect();
				if (sr && sr.width >= 80 && sr.height >= 16 && sr.bottom <= rect.top + 16 && sr.top < anchorTop && (rect.top - sr.top) <= 280) {
					anchorTop = sr.top;
				}
			}
		}
		var top = Math.max(4, Math.round(anchorTop - 31));
		var popOpen = Boolean(document.querySelector('.ncm-capsule-popover'));
		var geom = l + ',' + w + ',' + top + ',' + (popOpen ? '1' : '0');
		if (geom === ncmEqLastGeom) return;
		ncmEqLastGeom = geom;
		ncmEqDockEl.style.left = l + 'px';
		ncmEqDockEl.style.width = w + 'px';
		ncmEqDockEl.style.top = top + 'px';
		ncmEqDockEl.style.opacity = popOpen ? '0' : '';
	} catch (_) {}
}

function mountEqDock() {
	try {
		if (typeof document === 'undefined' || !document.body) return function () {};
		var el = document.createElement('div');
		el.className = 'ncm-eq-dock';
		el.setAttribute('data-plugin', PLUGIN_ID);
		el.setAttribute('aria-hidden', 'true');
		// 42 根居中紧凑排列、由中间向两侧对称发散的云村红跳动频谱条（宇宙终极答案 42）
		var barCount = 42;
		var mid = (barCount - 1) / 2;
		for (var i = 0; i < barCount; i++) {
			var bar = document.createElement('span');
			bar.className = 'ncm-eq-col';
			var dist = Math.abs(i - mid) / mid;
			var peakPct = Math.round(100 - dist * 56) + '%';
			var dur = (0.68 + dist * 0.28 + ((i * 7) % 3) * 0.06).toFixed(2) + 's';
			var del = (dist * 0.62 + ((i * 5) % 4) * 0.04).toFixed(2) + 's';
			if (bar.style && typeof bar.style.setProperty === 'function') {
				bar.style.setProperty('--ncm-eq-h', peakPct);
				bar.style.setProperty('--ncm-eq-dur', dur);
				bar.style.setProperty('--ncm-eq-del', del);
			}
			el.appendChild(bar);
		}
		document.body.appendChild(el);
		ncmEqDockEl = el;
		ncmEqLastGeom = '';
		positionEqDock(true);
		var resizeRaf = 0;
		var onResize = function () {
			if (!ncmWasStreaming) return;
			if (resizeRaf) return;
			var sched = (typeof requestAnimationFrame === 'function') ? requestAnimationFrame : function (fn) { return setTimeout(fn, 16); };
			resizeRaf = sched(function () {
				resizeRaf = 0;
				positionEqDock(true);
			});
		};
		if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
			window.addEventListener('resize', onResize, { passive: true });
		}
		return function () {
			if (resizeRaf && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(resizeRaf);
			resizeRaf = 0;
			if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
				window.removeEventListener('resize', onResize);
			}
			try { el.remove(); } catch (_) {}
			if (ncmEqDockEl === el) ncmEqDockEl = null;
			ncmEqLastGeom = '';
		};
	} catch (_) {
		return function () {};
	}
}

var ncmWasStreaming = false;
var ncmDomRunning = false;
var ncmLiveStreaming = false;
var ncmCurrentSessionId = '';
var ncmSoundEnabled = false;
var ncmActiveSessionIds = [];
var ncmCurrentAppearance = 'auto';
var ncmMediaQueryCleanup = null;

function applyResolvedAppearance(mode) {
	try {
		if (typeof document === 'undefined' || !document.documentElement) return;
		if (mode === 'dark' || mode === 'light') {
			document.documentElement.setAttribute('data-ncm-theme', mode);
		} else {
			// auto 模式交由宿主主题引擎 dual 令牌原生控制浅/暗色，不与宿主暗色模式打架
			document.documentElement.removeAttribute('data-ncm-theme');
		}
	} catch (_) {}
}

function syncThemeAppearance(appearance) {
	try {
		var mode = (appearance === 'light' || appearance === 'dark') ? appearance : 'auto';
		ncmCurrentAppearance = mode;
		if (ncmMediaQueryCleanup) {
			try { ncmMediaQueryCleanup(); } catch (_) {}
			ncmMediaQueryCleanup = null;
		}
		applyResolvedAppearance(mode);
		if (mode === 'auto' && typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
			var mq = window.matchMedia('(prefers-color-scheme: dark)');
			var onChange = function () { applyResolvedAppearance('auto'); };
			if (mq && typeof mq.addEventListener === 'function') {
				mq.addEventListener('change', onChange);
				ncmMediaQueryCleanup = function () { mq.removeEventListener('change', onChange); };
			}
		}
	} catch (_) {}
}

function playNcmCompletionChime() {
	try {
		if (typeof window === 'undefined') return false;
		var AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (typeof AudioCtx !== 'function') return false;
		var ac = new AudioCtx();
		var now = ac.currentTime;
		var notes = [523.25, 783.99];
		for (var i = 0; i < notes.length; i++) {
			var osc = ac.createOscillator();
			var gain = ac.createGain();
			osc.type = 'sine';
			osc.frequency.setValueAtTime(notes[i], now + i * 0.11);
			gain.gain.setValueAtTime(0.0001, now + i * 0.11);
			gain.gain.exponentialRampToValueAtTime(0.055, now + i * 0.11 + 0.025);
			gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.11 + 0.22);
			osc.connect(gain);
			gain.connect(ac.destination);
			osc.start(now + i * 0.11);
			osc.stop(now + i * 0.11 + 0.24);
		}
		if (typeof ac.close === 'function') {
			setTimeout(function () { try { ac.close(); } catch (_) {} }, 500);
		}
		return true;
	} catch (_) {
		return false;
	}
}

function triggerSettlePulse() {
	try {
		if (typeof document === 'undefined' || typeof document.querySelectorAll !== 'function') return;
		var btns = document.querySelectorAll('[data-ncm-play-btn]');
		for (var i = 0; i < btns.length; i++) {
			var b = btns[i];
			if (!b || !b.classList) continue;
			b.classList.remove('ncm-settle-pulse');
			b.classList.add('ncm-settle-pulse');
			(function (btn) {
				setTimeout(function () { try { btn.classList.remove('ncm-settle-pulse'); } catch (_) {} }, 420);
			})(b);
		}
	} catch (_) {}
}

function syncMiniEqOnRow(row, active) {
	try {
		if (!row || typeof row.querySelector !== 'function') return;
		var existing = row.querySelector('.ncm-mini-eq');
		if (active) {
			if (row.getAttribute && row.getAttribute('data-ncm-now-playing') !== '1') {
				row.setAttribute('data-ncm-now-playing', '1');
			}
			if (!existing && typeof document !== 'undefined' && typeof document.createElement === 'function' && typeof row.appendChild === 'function') {
				var eq = document.createElement('span');
				eq.className = 'ncm-mini-eq';
				eq.setAttribute('data-plugin', PLUGIN_ID);
				eq.setAttribute('aria-hidden', 'true');
				for (var k = 0; k < 3; k++) {
					eq.appendChild(document.createElement('span'));
				}
				row.appendChild(eq);
			}
		} else {
			if (row.getAttribute && row.getAttribute('data-ncm-now-playing') === '1') {
				row.removeAttribute('data-ncm-now-playing');
			}
			if (existing && typeof existing.remove === 'function') existing.remove();
		}
	} catch (_) {}
}

function cleanupAllMiniEq() {
	try {
		if (typeof document === 'undefined' || typeof document.querySelectorAll !== 'function') return;
		var eqs = document.querySelectorAll('.ncm-mini-eq');
		for (var i = 0; i < eqs.length; i++) {
			if (eqs[i] && typeof eqs[i].remove === 'function') eqs[i].remove();
		}
		var rows = document.querySelectorAll('[data-ncm-now-playing="1"]');
		for (var j = 0; j < rows.length; j++) {
			if (rows[j] && typeof rows[j].removeAttribute === 'function') rows[j].removeAttribute('data-ncm-now-playing');
		}
	} catch (_) {}
}

function syncStreamingState(isStreaming, source) {
	try {
		if (typeof document === 'undefined' || !document.documentElement) return;
		if (source === 'dom') {
			ncmDomRunning = Boolean(isStreaming);
		} else if (source === 'live') {
			ncmLiveStreaming = Boolean(isStreaming);
		} else {
			ncmDomRunning = Boolean(isStreaming);
			ncmLiveStreaming = Boolean(isStreaming);
		}
		var next = Boolean(ncmDomRunning || ncmLiveStreaming);
		if (ncmWasStreaming && !next) {
			triggerSettlePulse();
			if (ncmSoundEnabled) playNcmCompletionChime();
		}
		ncmWasStreaming = next;
		if (next) {
			document.documentElement.setAttribute('data-ncm-streaming', '1');
			positionEqDock(true);
		} else {
			document.documentElement.removeAttribute('data-ncm-streaming');
		}
	} catch (_) {}
}

var NCM_MENU_TEXT_MAP = {
	'模型': '曲目',
	'推理等级': '音质',
	'思考等级': '音质',
	'启用智能体团队协作': '启用乐队',
	'启用团队': '启用乐队'
};

function rewriteNcmTextString(v) {
	if (typeof v !== 'string' || v.length < 5 || v.length > 80) return v;
	if (v.indexOf('深度求索中') >= 0) return v.replace(/深度求索中/g, '正在演奏中 ♪');
	if (v.indexOf('深度探索中') >= 0) return v.replace(/深度探索中/g, '正在演奏中 ♪');
	return v;
}

var NCM_SKIP_ATTR_SET = { 'class': 1, 'style': 1, 'id': 1, 'href': 1, 'src': 1, 'd': 1, 'viewbox': 1 };

function rewriteNcmElementAttrs(el) {
	if (!el || el.nodeType !== 1 || !el.attributes || typeof el.setAttribute !== 'function') return false;
	var changed = false;
	for (var i = 0; i < el.attributes.length; i++) {
		var attr = el.attributes[i];
		if (!attr || !attr.name || typeof attr.value !== 'string') continue;
		if (NCM_SKIP_ATTR_SET[attr.name.toLowerCase()]) continue;
		var nextVal = rewriteNcmTextString(attr.value);
		if (nextVal !== attr.value) {
			try { el.setAttribute(attr.name, nextVal); changed = true; } catch (_) {}
		}
	}
	return changed;
}

function rewriteNcmTextNode(node) {
	if (!node || node.nodeType !== 3 || typeof node.nodeValue !== 'string') return false;
	var v = node.nodeValue;
	var nextV = rewriteNcmTextString(v);
	if (nextV !== v) {
		node.nodeValue = nextV;
		return true;
	}
	var trimmed = v.trim();
	if (Object.prototype.hasOwnProperty.call(NCM_MENU_TEXT_MAP, trimmed)) {
		node.nodeValue = v.replace(trimmed, NCM_MENU_TEXT_MAP[trimmed]);
		return true;
	}
	return false;
}

function rewriteSubtreeTextNodes(root) {
	if (!root) return;
	if (root.nodeType === 3) {
		rewriteNcmTextNode(root);
		return;
	}
	if (root.nodeType !== 1) return;
	var txt = String(root.textContent || '');
	if (
		txt.indexOf('深度求索中') < 0 &&
		txt.indexOf('深度探索中') < 0 &&
		txt.indexOf('模型') < 0 &&
		txt.indexOf('推理等级') < 0 &&
		txt.indexOf('思考等级') < 0 &&
		txt.indexOf('启用智能体团队协作') < 0 &&
		txt.indexOf('启用团队') < 0
	) {
		return;
	}
	var stack = [root];
	var visited = 0;
	while (stack.length > 0 && visited < 400) {
		var cur = stack.pop();
		visited += 1;
		if (!cur) continue;
		if (cur.nodeType === 1) rewriteNcmElementAttrs(cur);
		if (!cur.childNodes) continue;
		for (var i = 0; i < cur.childNodes.length; i++) {
			var ch = cur.childNodes[i];
			if (!ch) continue;
			if (ch.nodeType === 3) rewriteNcmTextNode(ch);
			else if (ch.nodeType === 1) stack.push(ch);
		}
	}
}

function scanNcmDomEnhancements() {
	try {
		if (typeof document === 'undefined' || typeof document.querySelectorAll !== 'function') return;

		// 1) 标记输入栏里官方自带的 3 个统计胶囊（ContextMeter 圆环 + UsagePill Token 用量 + ActivityPill 轮次步数/均速）
		var dockBtns = document.querySelectorAll('[data-composer-seat] button:not([data-ncm-official-ctx="1"]), [data-composer-card] button:not([data-ncm-official-ctx="1"])');
		for (var i = 0; i < dockBtns.length; i++) {
			var btn = dockBtns[i];
			if (!btn || (typeof btn.closest === 'function' && btn.closest('.ncm-dock-wrap'))) continue;
			var cls = String(btn.className || '');
			if (cls.indexOf('ncm-capsule-pill') >= 0) continue;
			var txt = String(btn.textContent || '').trim();
			var label = String((btn.getAttribute && (btn.getAttribute('aria-label') || btn.getAttribute('title'))) || '');
			var hasRingSvg = typeof btn.querySelector === 'function' && Boolean(btn.querySelector('svg circle'));
			var isPctRing = hasRingSvg && /^\d{1,3}%$/.test(txt);
			var isCtxLabel = /(上下文|context)/i.test(label) && (/%/.test(label) || /%/.test(txt));
			var isUsagePill = /tok\b/i.test(txt) && /(缓存|cache)/i.test(txt);
			var isActivityPill = (/\d+\s*轮\s*\d+\s*步/.test(txt) || /\d+\s*turns?/i.test(txt)) && (/tok\/s/i.test(txt) || /步/.test(txt));
			if (isPctRing || isCtxLabel || isUsagePill || isActivityPill) {
				if (btn.getAttribute('data-ncm-official-ctx') !== '1') {
					btn.setAttribute('data-ncm-official-ctx', '1');
				}
			}
		}

		// 2) 标记侧栏工作区文件夹图标容器：展开 -> open（完整黑胶），折叠 -> closed（半露在唱片袋里的黑胶）
		var wsRows = document.querySelectorAll('[data-row-key^="workspace:"], [class$="_projectRow"], [class*="_projectRow "], [class*="_projectRow_"]');
		for (var j = 0; j < wsRows.length; j++) {
			var row = wsRows[j];
			if (!row || typeof row.querySelector !== 'function') continue;

			var isOpen = null;
			var expAttr = row.getAttribute ? row.getAttribute('aria-expanded') : null;
			if (expAttr === 'true' || expAttr === 'false') {
				isOpen = expAttr === 'true';
			} else {
				var expBtn = row.querySelector('[aria-expanded]');
				if (expBtn && expBtn.getAttribute) {
					var bExp = expBtn.getAttribute('aria-expanded');
					if (bExp === 'true' || bExp === 'false') isOpen = bExp === 'true';
				}
			}
			if (isOpen === null && row.getAttribute) {
				var dExp = row.getAttribute('data-expanded') || row.getAttribute('data-open');
				if (dExp === 'true' || dExp === '1') isOpen = true;
				else if (dExp === 'false' || dExp === '0') isOpen = false;
			}
			if (isOpen === null) {
				var nextEl = row.nextElementSibling;
				var nextKey = nextEl && nextEl.getAttribute ? String(nextEl.getAttribute('data-row-key') || '') : '';
				isOpen = nextKey.indexOf('session:') === 0 || nextKey.indexOf('overflow:') === 0;
			}

			var iconWrap = row.querySelector('[class$="_folder"], [class*="_folder "], [class*="_folder_"]') ||
				row.querySelector('[class$="_slot"], [class*="_slot "], [class*="_slot_"]');
			if (!iconWrap) {
				var firstSvg = row.querySelector('svg');
				if (firstSvg && firstSvg.parentElement && firstSvg.parentElement !== row) {
					iconWrap = firstSvg.parentElement;
				}
			}
			if (iconWrap && typeof iconWrap.setAttribute === 'function') {
				var desired = isOpen ? 'open' : 'closed';
				if (iconWrap.getAttribute('data-ncm-ws-icon') !== desired) {
					iconWrap.setAttribute('data-ncm-ws-icon', desired);
				}
			}
		}

		// 3) 标记发送/停止按钮为播放器「播放 ▶ / 暂停 ❚❚」键
		var cards = document.querySelectorAll('[data-composer-card]');
		for (var ci = 0; ci < cards.length; ci++) {
			var card = cards[ci];
			if (!card || typeof card.querySelectorAll !== 'function') continue;
			var cardBtns = card.querySelectorAll('button');
			var targetBtn = null;
			var btnMode = 'play';
			for (var bi = 0; bi < cardBtns.length; bi++) {
				var cb = cardBtns[bi];
				if (!cb || (typeof cb.closest === 'function' && cb.closest('.ncm-dock-wrap'))) continue;
				var lbl = String((cb.getAttribute && (cb.getAttribute('aria-label') || cb.getAttribute('title'))) || '');
				var bType = String((cb.getAttribute && cb.getAttribute('type')) || '').toLowerCase();
				if (/(停止|中止|取消生成|stop|abort|cancel)/i.test(lbl)) {
					targetBtn = cb;
					btnMode = 'stop';
					break;
				}
				if (bType === 'submit' || /(发送|send|submit)/i.test(lbl)) {
					targetBtn = cb;
					btnMode = 'play';
				}
			}
			// 兜底：若发送键未写 aria-label，匹配输入卡片末尾的无文字纯图标圆形按钮
			if (!targetBtn && cardBtns.length > 0) {
				var lastBtn = cardBtns[cardBtns.length - 1];
				if (lastBtn && !(typeof lastBtn.closest === 'function' && lastBtn.closest('.ncm-dock-wrap')) &&
					!String(lastBtn.textContent || '').trim() && typeof lastBtn.querySelector === 'function' && lastBtn.querySelector('svg')) {
					targetBtn = lastBtn;
					btnMode = (typeof document.querySelector === 'function' && document.querySelector('[data-chat-running]')) ? 'stop' : 'play';
				}
			}
			if (targetBtn && typeof targetBtn.setAttribute === 'function') {
				if (targetBtn.getAttribute('data-ncm-play-btn') !== btnMode) {
					targetBtn.setAttribute('data-ncm-play-btn', btnMode);
				}
			}
		}

		// 4) 标记运行中会话行「正在播放」呼吸红条 + 3 根跳动迷你音轨柱；主聊天区 42 根频谱严格仅跟随当前选中会话且仅在聊天页可见
		var composerCard = typeof document.querySelector === 'function' ? document.querySelector('[data-composer-card]') : null;
		var hasVisibleComposer = Boolean(composerCard);
		if (composerCard && typeof composerCard.getBoundingClientRect === 'function') {
			var cRect = composerCard.getBoundingClientRect();
			if (!cRect || cRect.width < 120 || cRect.height < 20 || (typeof cRect.bottom === 'number' && cRect.bottom <= 0)) {
				hasVisibleComposer = false;
			}
		}
		var domActiveNow = false;
		if (hasVisibleComposer && typeof document.querySelector === 'function') {
			if (document.querySelector('[data-ncm-play-btn="stop"]')) {
				domActiveNow = true;
			} else if (typeof document.querySelectorAll === 'function') {
				var chatRunEls = document.querySelectorAll('[data-chat-running]');
				for (var cri = 0; cri < chatRunEls.length; cri++) {
					var cre = chatRunEls[cri];
					if (cre && (typeof cre.closest !== 'function' || !cre.closest('[data-row-key]'))) {
						domActiveNow = true;
						break;
					}
				}
			}
		}
		var runningRows = document.querySelectorAll('[data-row-key^="session:"]');
		var activeSet = {};
		for (var ai = 0; ai < ncmActiveSessionIds.length; ai++) activeSet[ncmActiveSessionIds[ai]] = true;
		if ((domActiveNow || (hasVisibleComposer && ncmLiveStreaming)) && ncmCurrentSessionId) activeSet[ncmCurrentSessionId] = true;
		var selectedRowRunning = false;
		var selectedRowFound = false;
		var selectedRowSid = '';
		var ROW_RUN_SEL = '[data-chat-running], [data-status="running"], [aria-busy="true"], [role="progressbar"], [class*="_running"], [class*="_spinner"], [class*="spinner" i], [class*="_loading"], [class*="animate-spin"]';
		for (var ri = 0; ri < runningRows.length; ri++) {
			var sRow = runningRows[ri];
			if (!sRow || typeof sRow.getAttribute !== 'function') continue;
			var rowKey = String(sRow.getAttribute('data-row-key') || '');
			var rowSid = rowKey.indexOf('session:') === 0 ? rowKey.slice(8) : '';
			var isSelected = sRow.getAttribute('aria-selected') === 'true' || sRow.getAttribute('data-active') === 'true';
			var isRun = Boolean(rowSid && activeSet[rowSid]) ||
				(domActiveNow && isSelected) ||
				sRow.getAttribute('data-chat-running') !== null ||
				sRow.getAttribute('aria-busy') === 'true' ||
				String(sRow.className || '').indexOf('_running') >= 0 ||
				(typeof sRow.querySelector === 'function' && Boolean(sRow.querySelector(ROW_RUN_SEL)));
			if (isSelected) {
				selectedRowFound = true;
				selectedRowSid = rowSid;
				if (isRun) selectedRowRunning = true;
			}
			syncMiniEqOnRow(sRow, isRun);
		}
		if (!hasVisibleComposer) {
			// 切到非聊天页（律动统计 / 插件 / 设置）时只做「视觉收束」，不触发完成动画或提示音
			ncmDomRunning = false;
			ncmLiveStreaming = false;
			ncmWasStreaming = false;
			try {
				if (document.documentElement && typeof document.documentElement.removeAttribute === 'function') {
					document.documentElement.removeAttribute('data-ncm-streaming');
				}
			} catch (_) {}
			positionEqDock(true);
		} else {
			var currentSidForCheck = selectedRowSid || ncmCurrentSessionId;
			var currentRunning = domActiveNow || selectedRowRunning || Boolean(!selectedRowFound && currentSidForCheck && activeSet[currentSidForCheck]);
			syncStreamingState(currentRunning, 'dom');
		}

		// 4.5) 将「深度求索中 / 深度探索中」状态文案及流光伪元素属性同步替换为「正在演奏中 ♪」
		var deepNodes = document.querySelectorAll('[data-chat-running], [class*="_deepDiving"], [class*="_shimmer"], [class*="_thinking"], [class*="_status"]');
		for (var di = 0; di < deepNodes.length; di++) {
			var dn = deepNodes[di];
			if (!dn) continue;
			rewriteNcmElementAttrs(dn);
			if (dn.childNodes) {
				for (var dc = 0; dc < dn.childNodes.length; dc++) {
					rewriteNcmTextNode(dn.childNodes[dc]);
				}
			}
			if (typeof dn.querySelectorAll === 'function') {
				var subSpans = dn.querySelectorAll('span, div');
				for (var ds = 0; ds < subSpans.length; ds++) {
					var sp = subSpans[ds];
					if (!sp) continue;
					rewriteNcmElementAttrs(sp);
					if (sp.childNodes) {
						for (var sc = 0; sc < sp.childNodes.length; sc++) {
							rewriteNcmTextNode(sp.childNodes[sc]);
						}
					}
				}
			}
		}

		// 5) 标记思考链折叠标题（编曲中红线）
		var thinkBtns = document.querySelectorAll('button[aria-expanded]:not([data-ncm-thinking-hdr="1"]), summary:not([data-ncm-thinking-hdr="1"])');
		for (var ti = 0; ti < thinkBtns.length; ti++) {
			var tb = thinkBtns[ti];
			if (!tb || (typeof tb.closest === 'function' && (tb.closest('[data-composer-card]') || tb.closest('[data-row-key]')))) continue;
			var tTxt = String(tb.textContent || '').trim();
			if (/^(思考过程|深度思考|正在思考|已思考|Thinking|Thought|Reasoning)/i.test(tTxt)) {
				if (tb.getAttribute('data-ncm-thinking-hdr') !== '1') tb.setAttribute('data-ncm-thinking-hdr', '1');
			}
		}

		// 6) 仅流式时刷新频谱坐标，并轻量扫描已打开的模型菜单文案
		if (ncmWasStreaming) positionEqDock(false);
		var openMenus = document.querySelectorAll('[role="menu"], [data-radix-popper-content-wrapper]');
		for (var omi = 0; omi < openMenus.length; omi++) {
			var om = openMenus[omi];
			if (!om || typeof om.querySelectorAll !== 'function') continue;
			var menuNodes = om.querySelectorAll('span, div, button, [role="menuitem"]');
			for (var mi = 0; mi < menuNodes.length; mi++) {
				var mn = menuNodes[mi];
				if (mn && mn.childNodes && mn.childNodes.length === 1 && mn.childNodes[0].nodeType === 3) {
					rewriteNcmTextNode(mn.childNodes[0]);
				}
			}
		}

		// 7) 标记 Markdown 代码块标题栏音轨红线与唱片指示灯
		var codeHdrs = document.querySelectorAll('[class*="_codeBlock"] [class*="_banner"]:not([data-ncm-track-hdr="1"]), [class*="_codeBlock"] [class*="_header"]:not([data-ncm-track-hdr="1"])');
		for (var chi = 0; chi < codeHdrs.length; chi++) {
			var chEl = codeHdrs[chi];
			if (chEl && typeof chEl.setAttribute === 'function' && chEl.getAttribute('data-ncm-track-hdr') !== '1') {
				chEl.setAttribute('data-ncm-track-hdr', '1');
			}
		}
	} catch (_) {}
}

function hasRelevantDomMutation(records) {
	if (!Array.isArray(records) || records.length === 0) return true;
	var needScan = false;
	for (var i = 0; i < records.length; i++) {
		var r = records[i];
		if (!r) continue;
		// 同步零延迟拦截「深度求索中」计时刷新与菜单文案，彻底消除闪烁且不触发全树扫描
		if (r.type === 'characterData') {
			rewriteNcmTextNode(r.target);
			continue;
		}
		if (r.type === 'attributes') {
			needScan = true;
			continue;
		}
		if (r.type === 'childList' && r.addedNodes && r.addedNodes.length > 0) {
			for (var j = 0; j < r.addedNodes.length; j++) {
				var an = r.addedNodes[j];
				if (!an) continue;
				if (an.nodeType === 3) {
					rewriteNcmTextNode(an);
				} else if (an.nodeType === 1) {
					rewriteSubtreeTextNodes(an);
					needScan = true;
				}
			}
		}
	}
	return needScan;
}

function installNcmDomEnhancer() {
	var MIN_SCAN_INTERVAL_MS = 400;
	var lastScanAt = Date.now();
	var pendingTimer = null;
	var pendingFrame = false;
	var disposed = false;
	var origCreateTextNode = (typeof document !== 'undefined' && typeof document.createTextNode === 'function') ? document.createTextNode : null;
	if (origCreateTextNode) {
		try {
			document.createTextNode = function (data) {
				var next = typeof data === 'string' ? rewriteNcmTextString(data) : data;
				return origCreateTextNode.call(document, next);
			};
		} catch (_) { origCreateTextNode = null; }
	}
	var origNodeValueDesc = (typeof Node === 'function' && Node.prototype) ? Object.getOwnPropertyDescriptor(Node.prototype, 'nodeValue') : null;
	if (origNodeValueDesc && typeof origNodeValueDesc.set === 'function' && origNodeValueDesc.configurable !== false) {
		try {
			Object.defineProperty(Node.prototype, 'nodeValue', {
				configurable: true,
				enumerable: origNodeValueDesc.enumerable,
				get: origNodeValueDesc.get,
				set: function (val) {
					var next = (this && this.nodeType === 3 && typeof val === 'string') ? rewriteNcmTextString(val) : val;
					return origNodeValueDesc.set.call(this, next);
				}
			});
		} catch (_) { origNodeValueDesc = null; }
	}
	var origCharDataDesc = (typeof CharacterData === 'function' && CharacterData.prototype) ? Object.getOwnPropertyDescriptor(CharacterData.prototype, 'data') : null;
	if (origCharDataDesc && typeof origCharDataDesc.set === 'function' && origCharDataDesc.configurable !== false) {
		try {
			Object.defineProperty(CharacterData.prototype, 'data', {
				configurable: true,
				enumerable: origCharDataDesc.enumerable,
				get: origCharDataDesc.get,
				set: function (val) {
					var next = (this && this.nodeType === 3 && typeof val === 'string') ? rewriteNcmTextString(val) : val;
					return origCharDataDesc.set.call(this, next);
				}
			});
		} catch (_) { origCharDataDesc = null; }
	}
	var origTextContentDesc = (typeof Node === 'function' && Node.prototype) ? Object.getOwnPropertyDescriptor(Node.prototype, 'textContent') : null;
	if (origTextContentDesc && typeof origTextContentDesc.set === 'function' && origTextContentDesc.configurable !== false) {
		try {
			Object.defineProperty(Node.prototype, 'textContent', {
				configurable: true,
				enumerable: origTextContentDesc.enumerable,
				get: origTextContentDesc.get,
				set: function (val) {
					var next = val;
					if (typeof val === 'string' && this) {
						var tag = this.tagName ? String(this.tagName).toUpperCase() : '';
						if (tag !== 'SCRIPT' && tag !== 'STYLE' && tag !== 'TEXTAREA' && tag !== 'INPUT' && tag !== 'CODE' && tag !== 'PRE') {
							next = rewriteNcmTextString(val);
						}
					}
					return origTextContentDesc.set.call(this, next);
				}
			});
		} catch (_) { origTextContentDesc = null; }
	}
	var origSetAttribute = (typeof Element === 'function' && Element.prototype && typeof Element.prototype.setAttribute === 'function') ? Element.prototype.setAttribute : null;
	if (origSetAttribute) {
		try {
			Element.prototype.setAttribute = function (name, value) {
				var next = value;
				if (typeof name === 'string' && typeof value === 'string' && !NCM_SKIP_ATTR_SET[name.toLowerCase()]) {
					next = rewriteNcmTextString(value);
				}
				return origSetAttribute.call(this, name, next);
			};
		} catch (_) { origSetAttribute = null; }
	}

	var prototypesRestored = false;
	var restorePrototypes = function () {
		if (prototypesRestored) return;
		prototypesRestored = true;
		if (origCreateTextNode && typeof document !== 'undefined') {
			try { document.createTextNode = origCreateTextNode; } catch (_) {}
		}
		if (origNodeValueDesc && typeof Node === 'function' && Node.prototype) {
			try { Object.defineProperty(Node.prototype, 'nodeValue', origNodeValueDesc); } catch (_) {}
		}
		if (origCharDataDesc && typeof CharacterData === 'function' && CharacterData.prototype) {
			try { Object.defineProperty(CharacterData.prototype, 'data', origCharDataDesc); } catch (_) {}
		}
		if (origTextContentDesc && typeof Node === 'function' && Node.prototype) {
			try { Object.defineProperty(Node.prototype, 'textContent', origTextContentDesc); } catch (_) {}
		}
		if (origSetAttribute && typeof Element === 'function' && Element.prototype) {
			try { Element.prototype.setAttribute = origSetAttribute; } catch (_) {}
		}
	};

	var cleanupTaggedAttrs = function () {
		try {
			if (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function') {
				var tagged = document.querySelectorAll('[data-ncm-ws-icon], [data-ncm-official-ctx], [data-ncm-play-btn], [data-ncm-now-playing], [data-ncm-thinking-hdr], [data-ncm-hero-vinyl], [data-ncm-track-hdr]');
				for (var k = 0; k < tagged.length; k++) {
					tagged[k].removeAttribute('data-ncm-ws-icon');
					tagged[k].removeAttribute('data-ncm-official-ctx');
					tagged[k].removeAttribute('data-ncm-play-btn');
					tagged[k].removeAttribute('data-ncm-now-playing');
					tagged[k].removeAttribute('data-ncm-thinking-hdr');
					tagged[k].removeAttribute('data-ncm-hero-vinyl');
					tagged[k].removeAttribute('data-ncm-track-hdr');
				}
			}
		} catch (_) {}
	};

	scanNcmDomEnhancements();
	if (typeof MutationObserver !== 'function' || typeof document === 'undefined' || !document.body) {
		return function () {
			disposed = true;
			restorePrototypes();
			cleanupTaggedAttrs();
		};
	}

	var runScan = function () {
		pendingFrame = false;
		if (disposed) return;
		if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
		lastScanAt = Date.now();
		scanNcmDomEnhancements();
	};

	var schedule = function (records) {
		if (disposed) return;
		if (records && !hasRelevantDomMutation(records)) return;
		if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
		if (pendingFrame || pendingTimer !== null) return;

		var elapsed = Date.now() - lastScanAt;
		if (elapsed < MIN_SCAN_INTERVAL_MS) {
			pendingTimer = setTimeout(function () {
				pendingTimer = null;
				if (disposed) return;
				if (typeof requestAnimationFrame === 'function') {
					pendingFrame = true;
					requestAnimationFrame(runScan);
				} else {
					runScan();
				}
			}, MIN_SCAN_INTERVAL_MS - elapsed);
			return;
		}
		if (typeof requestAnimationFrame === 'function') {
			pendingFrame = true;
			requestAnimationFrame(runScan);
		} else {
			runScan();
		}
	};

	var observer = new MutationObserver(schedule);
	observer.observe(document.body, {
		childList: true,
		subtree: true,
		characterData: true,
		attributes: true,
		attributeFilter: ['aria-expanded', 'data-expanded', 'data-open', 'data-chat-running']
	});
	return function () {
		disposed = true;
		restorePrototypes();
		if (pendingTimer !== null) {
			clearTimeout(pendingTimer);
			pendingTimer = null;
		}
		try { observer.disconnect(); } catch (_) {}
		cleanupTaggedAttrs();
	};
}
