/*
 * dsh-theme-netease-red — 插件详情页配置卡（plugins.bundle.config 槽位）
 *
 * 职责：
 * - 提供律动统计开关、全合一底栏胶囊开关、外观主题（红白/暗夜/跟随系统）、完成提示音试听与开关、
 *   版本检测/快捷更新链接复制与本地诊断日志导出
 */

function PluginBundleConfigCardInner(props) {
	var t = (props && typeof props.t === 'function') ? props.t : function (k) { return LOCALE_ZH[k] || k; };
	var cfgState = react.useState(function () {
		return (sharedPayload && sharedPayload.config) || DEFAULT_CONFIG;
	});
	var cfg = cfgState[0];
	var setCfg = cfgState[1];
	var busyState = react.useState(false);
	var busy = busyState[0];
	var setBusy = busyState[1];
	var updState = react.useState(null);
	var upd = updState[0];
	var setUpd = updState[1];
	var updBusyState = react.useState(false);
	var updBusy = updBusyState[0];
	var setUpdBusy = updBusyState[1];
	var copiedState = react.useState('');
	var copied = copiedState[0];
	var setCopied = copiedState[1];

	var checkUpd = function (force) {
		if (typeof fetch !== 'function') return;
		setUpdBusy(true);
		fetch('/netease-red/update-check', force ? { headers: { 'x-ncm-force': '1' } } : void 0)
			.then(function (r) { return r.ok ? r.json() : null; })
			.then(function (j) { if (j) setUpd(j); })
			.catch(function () {})
			.finally(function () { setUpdBusy(false); });
	};

	react.useEffect(function () {
		var alive = true;
		fetchStatsShared(false).then(function (json) {
			if (alive && json && json.config) setCfg(json.config);
		}).catch(function () {});
		checkUpd(false);
		return function () { alive = false; };
	}, []);

	var applyPatch = function (patch) {
		var next = Object.assign({}, cfg, patch);
		setCfg(next);
		setBusy(true);
		syncSaveTokenStrip(computeShouldHideSaveToken(next));
		syncOfficialContextPill(computeShouldHideOfficialCtx(next));
		syncThemeAppearance(next.appearance);
		ncmSoundEnabled = Boolean(next.soundEnabled);
		if (sharedPayload) sharedPayload = Object.assign({}, sharedPayload, { config: next });
		fetch('/netease-red/config', {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify(patch)
		})
			.then(function (r) { return r.ok ? r.json() : null; })
			.then(function (res) {
				if (res && res.config) {
					setCfg(res.config);
					if (sharedPayload) sharedPayload = Object.assign({}, sharedPayload, { config: res.config });
				}
				if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('ncm-stats-config-changed'));
			})
			.catch(function () {})
			.finally(function () { setBusy(false); });
	};

	var rowCss = {
		display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px',
		padding: '10px 0', borderBottom: '1px solid var(--dsw-alias-border-l1, #ECECEF)'
	};
	var toggleBtn = function (on, onClick) {
		return react.createElement('button', {
			type: 'button',
			disabled: busy,
			onClick: onClick,
			style: {
				minWidth: '58px', padding: '4px 12px', borderRadius: '999px', fontSize: '12px', fontWeight: '600',
				cursor: 'pointer', border: on ? '1px solid #EC4141' : '1px solid var(--dsw-alias-border-l2)',
				background: on ? '#EC4141' : 'var(--dsw-alias-bg-layer-2)',
				color: on ? '#FFFFFF' : 'var(--dsw-alias-label-secondary)'
			}
		}, on ? 'ON' : 'OFF');
	};

	return react.createElement('div', { style: { fontSize: '13px', color: 'var(--dsw-alias-label-primary)' } },
		react.createElement('div', { style: rowCss },
			react.createElement('div', null,
				react.createElement('div', { style: { fontWeight: '600' } }, t('cfgStatsLabel')),
				react.createElement('div', { style: { fontSize: '11.5px', color: 'var(--dsw-alias-label-tertiary)', marginTop: '2px' } }, t('cfgStatsDesc'))
			),
			toggleBtn(cfg.statsEnabled !== false, function () { applyPatch({ statsEnabled: cfg.statsEnabled === false }); })
		),
		react.createElement('div', { style: rowCss },
			react.createElement('div', null,
				react.createElement('div', { style: { fontWeight: '600' } }, t('cfgPillLabel')),
				react.createElement('div', { style: { fontSize: '11.5px', color: 'var(--dsw-alias-label-tertiary)', marginTop: '2px' } }, t('cfgPillDesc'))
			),
			toggleBtn(cfg.capsuleEnabled !== false, function () {
				var nextOn = cfg.capsuleEnabled === false;
				applyPatch({ capsuleEnabled: nextOn, mergeSaveTokenPill: nextOn });
			})
		),
		react.createElement('div', { style: rowCss },
			react.createElement('div', null,
				react.createElement('div', { style: { fontWeight: '600' } }, t('cfgAppearanceLabel')),
				react.createElement('div', { style: { fontSize: '11.5px', color: 'var(--dsw-alias-label-tertiary)', marginTop: '2px' } }, t('cfgAppearanceDesc'))
			),
			react.createElement(SegmentedControl, {
				value: (cfg.appearance === 'light' || cfg.appearance === 'dark') ? cfg.appearance : 'auto',
				options: [['light', t('themeLight')], ['dark', t('themeDark')], ['auto', t('themeAuto')]],
				onChange: function (v) { if (!busy) applyPatch({ appearance: v }); }
			})
		),
		react.createElement('div', { style: rowCss },
			react.createElement('div', null,
				react.createElement('div', { style: { fontWeight: '600' } }, t('cfgRefreshLabel')),
				react.createElement('div', { style: { fontSize: '11.5px', color: 'var(--dsw-alias-label-tertiary)', marginTop: '2px' } }, t('cfgRefreshDesc'))
			),
			react.createElement(SegmentedControl, {
				value: (typeof cfg.statsRefreshSec === 'number' && [60, 180, 300, 600, 1800, 0].indexOf(cfg.statsRefreshSec) >= 0) ? cfg.statsRefreshSec : DEFAULT_CONFIG.statsRefreshSec,
				options: [[60, t('refresh60s')], [180, t('refresh180s')], [300, t('refresh300s')], [600, t('refresh600s')], [1800, t('refresh1800s')], [0, t('refreshManual')]],
				onChange: function (v) { if (!busy) applyPatch({ statsRefreshSec: v }); }
			})
		),
		react.createElement('div', { style: rowCss },
			react.createElement('div', null,
				react.createElement('div', { style: { fontWeight: '600' } }, t('cfgSoundLabel')),
				react.createElement('div', { style: { fontSize: '11.5px', color: 'var(--dsw-alias-label-tertiary)', marginTop: '2px' } }, t('cfgSoundDesc'))
			),
			react.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: '8px' } },
				react.createElement('button', { type: 'button', style: S.btn, onClick: function () { playNcmCompletionChime(); } }, '♪ ' + t('soundTest')),
				toggleBtn(Boolean(cfg.soundEnabled), function () { applyPatch({ soundEnabled: !cfg.soundEnabled }); })
			)
		),
		react.createElement('div', { style: rowCss },
			react.createElement('div', null,
				react.createElement('div', { style: { fontWeight: '600' } }, t('cfgUpdLabel')),
				react.createElement('div', { style: { fontSize: '11.5px', color: 'var(--dsw-alias-label-tertiary)', marginTop: '2px' } }, t('cfgUpdDesc'))
			),
			toggleBtn(cfg.autoUpdateCheck !== false, function () { applyPatch({ autoUpdateCheck: cfg.autoUpdateCheck === false }); })
		),
		react.createElement('div', { style: rowCss },
			react.createElement('div', null,
				react.createElement('div', { style: { fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '8px' } },
					t('cfgUpdateRowLabel'),
					upd && upd.hasUpdate
						? react.createElement('span', { style: { padding: '1px 7px', borderRadius: '999px', background: 'rgba(236,65,65,0.14)', color: '#EC4141', fontSize: '11px' } }, t('newVersionLabel') + ' v' + upd.latestVersion)
						: (upd && !upd.error ? react.createElement('span', { style: { color: 'var(--ncm-gold, #C67D1A)', fontSize: '11.5px', fontWeight: '500' } }, '✓ v' + upd.currentVersion + ' ' + t('latestLabel')) : null)
				),
				react.createElement('div', { style: { fontSize: '11.5px', color: 'var(--dsw-alias-label-tertiary)', marginTop: '2px' } },
					upd && upd.hasUpdate ? upd.tgzUrl : 'GitHub Releases · fsk2142/dsh-theme-netease-red'
				)
			),
			react.createElement('div', { style: { display: 'inline-flex', flexWrap: 'wrap', gap: '6px' } },
				upd && upd.hasUpdate ? react.createElement('button', {
					type: 'button', style: S.btnRed,
					onClick: function () { if (typeof window !== 'undefined' && typeof window.open === 'function') window.open(upd.tgzUrl, '_blank'); }
				}, t('cfgDownloadTgz')) : null,
				react.createElement('button', {
					type: 'button', style: S.btn,
					onClick: function () {
						var link = (upd && upd.tgzUrl) || 'https://github.com/fsk2142/dsh-theme-netease-red/releases/latest/download/dsh-theme-netease-red.tgz';
						if (typeof navigator !== 'undefined' && navigator.clipboard) navigator.clipboard.writeText(link).catch(function () {});
						setCopied('tgz'); setTimeout(function () { setCopied(''); }, 1800);
					}
				}, copied === 'tgz' ? t('copied') : t('copyTgz')),
				react.createElement('button', {
					type: 'button', style: S.btn, disabled: updBusy,
					onClick: function () { checkUpd(true); }
				}, updBusy ? t('checkingUpdate') : t('checkUpdateNow'))
			)
		),
		react.createElement('div', { style: Object.assign({}, rowCss, { borderBottom: 'none' }) },
			react.createElement('div', null,
				react.createElement('div', { style: { fontWeight: '600' } }, t('cfgDiagLabel')),
				react.createElement('div', { style: { fontSize: '11.5px', color: 'var(--dsw-alias-label-tertiary)', marginTop: '2px' } }, t('cfgDiagDesc'))
			),
			react.createElement('button', { type: 'button', style: S.btn, onClick: function () { downloadDiagLog(null); } }, t('exportDiag'))
		)
	);
}

function PluginBundleConfigCard(props) {
	try { return PluginBundleConfigCardInner(props); } catch (_) { return null; }
}
