window.__ModuleLoader__.load({id:"dsh-theme-netease-red",factory:(require)=>{var module={exports:{}};var exports=module.exports;Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});
var NCM_FONT_UI = "'Segoe UI Variable Text', 'Microsoft YaHei UI', 'Microsoft YaHei', 'PingFang SC', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif";
var NCM_FONT_CODE = "'Cascadia Mono', 'JetBrains Mono', 'Sarasa Mono Slab SC', Consolas, 'Microsoft YaHei UI', monospace";
function dual(light, dark) {
return { light: light, dark: dark };
}
var NCM_THEME_TOKENS = {
'--dsw-font-family': dual(NCM_FONT_UI, NCM_FONT_UI),
'--ds-font-family-code': dual(NCM_FONT_CODE, NCM_FONT_CODE),
'--dsw-alias-bg-base': dual('#FFFFFF', '#19191C'),
'--dsw-alias-bg-layer-1': dual('#FFFFFF', '#1D1D21'),
'--dsw-alias-bg-layer-2': dual('#F9F9FA', '#222227'),
'--dsw-alias-bg-layer-3': dual('#F5F5F7', '#27272D'),
'--dsw-alias-bg-layer-4': dual('#EFEFF2', '#2E2E36'),
'--dsw-alias-bg-overlay': dual('#FFFFFF', '#24242A'),
'--dsw-alias-bg-module-platform': dual('#F7F7F9', '#232329'),
'--dsw-alias-bg-skeleton': dual('rgba(236, 65, 65, 0.06)', 'rgba(236, 65, 65, 0.10)'),
'--dsw-alias-bg-document-preview': dual('#F6F6F8', '#202025'),
'--dsw-alias-card-fill': dual('#FAFAFB', '#232329'),
'--dsw-alias-card-fill-hover': dual('#F3F3F6', '#2B2B33'),
'--dsw-alias-card-tile-fill': dual('rgba(255, 255, 255, 0.85)', 'rgba(35, 35, 41, 0.82)'),
'--dsw-alias-border-l1': dual('#ECECEF', '#2D2D35'),
'--dsw-alias-border-l2': dual('#E2E2E7', '#363640'),
'--dsw-alias-border-l3': dual('#D4D4DC', '#444450'),
'--dsw-alias-border-l4': dual('#C2C2CC', '#525260'),
'--dsw-alias-separator-primary': dual('#EBEBEF', '#2E2E36'),
'--dsw-alias-brand-primary': dual('#EC4141', '#EC4141'),
'--dsw-alias-button-primary-fill': dual('#EC4141', '#EC4141'),
'--dsw-alias-button-primary-hover': dual('#D73535', '#F25555'),
'--dsw-alias-button-info-fill': dual('#EC4141', '#EC4141'),
'--dsw-alias-button-info-hover': dual('#D73535', '#F25555'),
'--dsw-alias-state-business-primary': dual('#EC4141', '#FF5C5C'),
'--dsw-alias-state-business-tertiary': dual('#FDECEC', 'rgba(236, 65, 65, 0.18)'),
'--dsw-alias-link': dual('#D33A31', '#FF6B6B'),
'--dsw-alias-label-deep-diving': dual('#D33A31', '#FF6464'),
'--dsw-alias-label-deep-diving-shimmer': dual('#F8A3A3', '#FF9B9B'),
'--dsw-alias-label-shimmer': dual('rgba(236, 65, 65, 0.42)', 'rgba(255, 100, 100, 0.48)'),
'--dsw-alias-label-primary': dual('#262626', '#EFEFF2'),
'--dsw-alias-label-secondary': dual('#434343', '#C9C9D2'),
'--dsw-alias-label-tertiary': dual('#595959', '#9F9FAB'),
'--dsw-alias-label-caption': dual('#737373', '#858594'),
'--dsw-alias-label-dimmed': dual('#8C8C8C', '#6E6E7D'),
'--dsw-alias-label-primary-bluish': dual('#262626', '#EFEFF2'),
'--dsw-alias-label-primary-dimmed': dual('#3B3B3B', '#D4D4DC'),
'--dsw-alias-menu-icon': dual('#4A4A4A', '#C4C4CE'),
'--dsw-alias-interactive-bg-hover': dual('rgba(236, 65, 65, 0.06)', 'rgba(255, 255, 255, 0.06)'),
'--dsw-alias-interactive-bg-active': dual('rgba(236, 65, 65, 0.12)', 'rgba(236, 65, 65, 0.18)'),
'--dsw-alias-interactive-bg-hover-accent': dual('rgba(236, 65, 65, 0.14)', 'rgba(236, 65, 65, 0.24)'),
'--dsw-alias-interactive-bg-hover-solid': dual('#FCEAEA', '#332226'),
'--dsw-alias-button-elevated-fill': dual('#FFFFFF', '#282830'),
'--dsw-alias-button-floating-fill': dual('#FFFFFF', '#282830'),
'--dsw-alias-button-floating-hover': dual('#FDF2F2', '#34262A'),
'--dsw-alias-button-ghost-active-fill': dual('#FBE7E7', 'rgba(236, 65, 65, 0.20)'),
'--dsw-alias-button-ghost-active-border': dual('#F3BABA', 'rgba(236, 65, 65, 0.42)'),
'--dsw-alias-button-contrast-fill': dual('#C20C0C', '#EC4141'),
'--dsw-alias-markdown-code-block': dual('#F7F7F9', '#141417'),
'--dsw-alias-markdown-code-block-banner': dual('#EFEFF3', '#1E1E24'),
'--dsw-alias-markdown-inline-code': dual('#FDF0F0', 'rgba(236, 65, 65, 0.16)'),
'--dsw-alias-markdown-citation': dual('#FCE8E8', 'rgba(236, 65, 65, 0.22)'),
'--dsw-alias-markdown-tag': dual('#FCE8E8', 'rgba(236, 65, 65, 0.22)'),
'--dsw-alias-turn-trigger-bg': dual('#F5F5F7', '#26262E'),
'--dsw-alias-turn-trigger-bg-hover': dual('rgba(236, 65, 65, 0.08)', 'rgba(236, 65, 65, 0.16)'),
'--dsw-alias-scrollbar-bg-l1': dual('#DFDFE5', '#3A3A44'),
'--dsw-alias-scrollbar-bg-l2': dual('#DFDFE5', '#3A3A44'),
'--dsw-alias-scrollbar-hover-l1': dual('#EC4141', '#EC4141'),
'--dsw-alias-scrollbar-hover-l2': dual('#EC4141', '#EC4141'),
'--dsw-specific-sidebar-fill': dual('#F6F6F7', '#141417'),
'--dsw-specific-sidebar-nav-item-active': dual('#FCEAEA', 'rgba(236, 65, 65, 0.18)'),
'--dsw-specific-sidebar-nav-item-active-accent': dual('#FAD7D7', 'rgba(236, 65, 65, 0.26)'),
'--dsw-specific-sidebar-wash-top': dual('transparent', 'transparent'),
'--dsw-specific-sidebar-wash-top-clear': dual('transparent', 'transparent'),
'--dsw-specific-sidebar-wash-bottom': dual('transparent', 'transparent'),
'--dsw-specific-sidebar-wash-bottom-clear': dual('transparent', 'transparent'),
'--dsw-specific-sidebar-tint': dual('transparent', 'transparent'),
'--dsw-specific-sidebar-glass-fill': dual('#FFFFFF', '#1F1F24'),
'--dsw-specific-sidebar-glass-hover': dual('#FDF2F2', '#2B2024'),
'--dsw-specific-sidebar-glass-collapsed-fill': dual('transparent', 'transparent'),
'--dsw-specific-sidebar-glass-collapsed-hover': dual('rgba(236, 65, 65, 0.08)', 'rgba(236, 65, 65, 0.16)'),
'--dsw-specific-bubble': dual('#FDF2F2', '#2A2024'),
'--dsw-specific-bubble-highlight': dual('#FCE1E1', '#3B2328'),
'--dsw-specific-input-major': dual('#FFFFFF', '#222228'),
'--dsw-specific-selector': dual('#F4F4F6', '#2B2B33'),
'--dsw-specific-menu': dual('#FFFFFF', '#24242B'),
'--dsw-menu-surface-fill': dual('#FFFFFF', '#24242B'),
'--dsw-alias-menu-group-header-fill': dual('#FFFFFF', '#24242B'),
'--dsw-alias-settings-card-fill': dual('#FAFAFB', '#222228'),
'--dsw-alias-settings-card-stroke': dual('#E4E4EA', '#353540')
};
function ncmCssClass(localName) {
return ':is([class$="_' + localName + '"], [class*="_' + localName + ' "], [class*="_' + localName + '_"])';
}
var NCM_GLOBAL_CSS = [
':root {',
'  --ncm-red: #EC4141;',
'  --ncm-red-deep: #C20C0C;',
'  --ncm-red-hover: #D73535;',
'  --ncm-red-soft: rgba(236, 65, 65, 0.12);',
'  --ncm-red-ring: rgba(236, 65, 65, 0.22);',
'}',
'::selection { background: rgba(236, 65, 65, 0.22); }',
'.ncm-top-accent-bar {',
'  position: fixed;',
'  top: 0;',
'  left: 0;',
'  right: 0;',
'  height: 2px;',
'  background: linear-gradient(90deg, #C20C0C 0%, #EC4141 55%, #FF5A5A 100%);',
'  z-index: 9990;',
'  box-shadow: 0 1px 6px rgba(236, 65, 65, 0.32);',
'  pointer-events: none;',
'}',
'[data-windows-titlebar] {',
'  border-bottom: 1px solid rgba(236, 65, 65, 0.16);',
'}',
'[data-row-key^="session:"][aria-selected="true"],',
'[data-row-key^="session:"][data-active="true"],',
ncmCssClass('sessionRow') + '[aria-selected="true"],',
ncmCssClass('panelRow') + '[aria-current="page"] {',
'  color: var(--ncm-red);',
'  font-weight: 600;',
'  box-shadow: inset 3px 0 0 var(--ncm-red);',
'}',
'[data-composer-card] {',
'  letter-spacing: normal;',
'  transition: box-shadow 0.18s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.18s ease;',
'}',
'[data-composer-card] ' + ncmCssClass('input') + ' { min-height: 52px; }',
'[data-composer-card]:not(' + ncmCssClass('cardWorkspaceTrigger') + '):focus-within {',
'  box-shadow: 0 0 0 1px rgba(236, 65, 65, 0.55), 0 4px 20px rgba(236, 65, 65, 0.12), 0 0 0 3px var(--ncm-red-ring);',
'}',
'[data-chat-running], ' + ncmCssClass('running') + ' {',
'  --dsw-alias-label-deep-diving: #D33A31;',
'  --dsw-alias-label-deep-diving-shimmer: #F8A3A3;',
'}',
'@keyframes ncm-vinyl-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }',
'@keyframes ncm-eq-bounce { 0%, 100% { transform: scaleY(0.35); } 50% { transform: scaleY(1); } }',
'@keyframes ncm-pop-in { from { opacity: 0; transform: translateY(6px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }',
'.ncm-vinyl-spin { transform-origin: center; animation: ncm-vinyl-spin 8s linear infinite; }',
'.ncm-capsule-pill:hover .ncm-vinyl-spin { animation-duration: 2.8s; }',
'.ncm-eq-bar { transform-origin: bottom center; animation: ncm-eq-bounce 1.1s ease-in-out infinite; }',
'.ncm-eq-bar-2 { animation-delay: 0.2s; }',
'.ncm-eq-bar-3 { animation-delay: 0.42s; }',
'@media (prefers-reduced-motion: reduce) { .ncm-vinyl-spin, .ncm-eq-bar, .ncm-capsule-popover { animation: none; } }',
'.ncm-playhead-bar { position: relative; overflow: visible; }',
'.ncm-playhead-dot { position: absolute; top: 50%; right: -4px; width: 9px; height: 9px; border-radius: 50%; background: #FFFFFF; border: 2px solid #EC4141; transform: translateY(-50%); box-shadow: 0 0 6px rgba(236, 65, 65, 0.55); }',
'html[data-ncm-hide-st-strip="1"] .st-strip { display: none; }',
'.ncm-dock-wrap {',
'  position: relative;',
'  display: inline-flex;',
'  align-items: center;',
'  font-family: var(--dsw-font-family);',
'  user-select: none;',
'}',
'.ncm-capsule-pill {',
'  display: inline-flex;',
'  align-items: center;',
'  gap: 6px;',
'  height: 24px;',
'  padding: 0 9px 0 6px;',
'  border-radius: 999px;',
'  border: 1px solid var(--dsw-alias-border-l2, #E2E2E7);',
'  background: var(--dsw-alias-bg-layer-2, #F9F9FA);',
'  color: var(--dsw-alias-label-secondary, #434343);',
'  font-size: 11.5px;',
'  line-height: 1;',
'  font-variant-numeric: tabular-nums;',
'  cursor: pointer;',
'  white-space: nowrap;',
'  transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;',
'}',
'.ncm-capsule-pill:hover {',
'  border-color: rgba(236, 65, 65, 0.55);',
'  background: var(--dsw-alias-state-business-tertiary, #FDECEC);',
'  color: var(--dsw-alias-label-primary, #262626);',
'}',
'.ncm-capsule-sep { opacity: 0.35; }',
'.ncm-capsule-popover {',
'  position: absolute;',
'  left: 0;',
'  bottom: calc(100% + 8px);',
'  z-index: 60;',
'  width: 372px;',
'  max-width: calc(100vw - 24px);',
'  border-radius: 12px;',
'  border: 1px solid rgba(236, 65, 65, 0.28);',
'  background: var(--dsw-alias-bg-overlay, #FFFFFF);',
'  color: var(--dsw-alias-label-primary, #262626);',
'  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.16);',
'  padding: 13px 15px;',
'  font-size: 12px;',
'  line-height: 1.5;',
'  animation: ncm-pop-in 0.16s cubic-bezier(0.16, 1, 0.3, 1) both;',
'}'
].join('\n');
var _rawReact = require('react');
var react = (_rawReact && typeof _rawReact.createElement === 'function')
? _rawReact
: ((_rawReact && _rawReact.default) || _rawReact);
var PLUGIN_ID = 'dsh-theme-netease-red';
var NS = 'netease-red-theme';
var STORAGE_KEY = 'ncm_red_stats_cache_v3';
var LOCALE_ZH = {
nav: 'Token 统计看板',
title: 'Token 消耗分析',
desc: '基于近半年 / 一年本机 DSH 会话日志增量归因（默认主指标：加权等效，支持点击日期与模型联动过滤）',
refresh: '刷新',
hideCapsule: '隐藏胶囊',
showCapsule: '显示胶囊',
enableStats: '启用统计',
disableStats: '停用统计',
exportCsv: '导出 CSV',
loading: '正在归因本地会话日志…',
error: '统计加载失败',
disabledMsg: 'Token 统计已暂停（网易云红主题仍正常生效）。点击右上角「启用统计」可随时恢复。',
mWeighted: '加权等效',
mTotal: '总 Tokens',
mNet: '净新消耗',
mCalls: '调用次数',
wToday: '今日',
w7d: '7天',
w30d: '30天',
w90d: '90天',
wHalfYear: '半年',
wYear: '一年',
filterPrefix: '当前联动筛选：',
filterEmpty: '暂无筛选条件（点击下方日期格子或模型行即可联动过滤）',
clearFilter: '清除筛选',
kpiMainWeighted: '加权等效消耗（主指标）',
kpiMainTotal: '总消耗 Tokens',
kpiMainNet: '净新消耗（新入+输出）',
kpiMainCalls: '模型调用次数',
kpiHitRate: '平均缓存命中率',
kpiActive: '活跃天数 & 单日峰值',
kpiScope: '归因覆盖范围',
secDaily: '按日消耗记录',
secDailyHint: '悬停查看单日详情，点击任意日期格子可联动过滤下方模型与会话',
tabGrid: '贡献网格',
tabTrend: '近14日趋势',
secModel: '按模型统计',
secModelHint: '调用次数 / 缓存命中 / 消耗量 / 占比 / 提供商（点击任意行可联动过滤）',
tabModels: '具体模型',
tabProviders: '提供商',
noData: '当前筛选条件下暂无已记录的 Token 消耗数据',
autoUpdateOn: '自动检查更新：开',
autoUpdateOff: '自动检查更新：关',
checkUpdateNow: '检查更新',
checkingUpdate: '检查中…',
latestLabel: '已是最新',
newVersionLabel: '发现新版本',
copyTgz: '复制桌面更新链接',
copyCli: '复制 Web 更新命令',
copied: '已复制',
mergeStOn: '收纳 Token Saver：开',
mergeStOff: '收纳 Token Saver：关',
popCurrentTurn: '当前轮次',
popTurnMeta: '第{turn}轮  总{steps}步  共耗时{sec}',
popWaitingTurn: '等待首次用量',
popStreamingBadge: '生成中',
popSpeed: '生成速度',
popStreamSpeed: '流式',
popE2eSpeed: '端到端',
popLatency: '响应耗时',
popStreamDur: '流式',
popTotalDur: '总计',
popNetDelta: '本轮净增',
popCacheRate: '缓存率',
popOutputRatio: '输出比例',
popReasoning: '思考链',
popContent: '正文/工具',
popSaverEngine: '省 Token 引擎',
popSavedText: '已节省 ~{n} tok',
popCompressedText: '压缩 {n} 次',
popSessionTotal: '会话总计',
popTurnsCalls: '{turns} 轮提问 / {calls} 次调用',
popAvgCache: '全轮次平均缓存',
pillCache: '缓存',
pillSaved: '省',
pillWaiting: '等待首次用量',
pillTitle: '实时遥测（悬停查看当前轮次详情，点击固定）'
};
var LOCALE_EN = {
nav: 'Token Stats',
title: 'Token Usage Analytics',
desc: 'Local 6-month / 1-year incremental attribution from DSH logs (default: Weighted Equivalent).',
refresh: 'Refresh',
hideCapsule: 'Hide Pill',
showCapsule: 'Show Pill',
enableStats: 'Enable',
disableStats: 'Pause',
exportCsv: 'CSV',
loading: 'Aggregating local session logs…',
error: 'Failed to load',
disabledMsg: 'Token stats paused (NetEase Red theme remains active).',
mWeighted: 'Weighted',
mTotal: 'Total Tokens',
mNet: 'Net New',
mCalls: 'Requests',
wToday: 'Today',
w7d: '7d',
w30d: '30d',
w90d: '90d',
wHalfYear: '6m',
wYear: '1y',
filterPrefix: 'Active filter: ',
filterEmpty: 'None (click any heatmap day or model row below to cross-filter)',
clearFilter: 'Clear',
kpiMainWeighted: 'Weighted Equivalent',
kpiMainTotal: 'Total Tokens',
kpiMainNet: 'Net New Tokens',
kpiMainCalls: 'Model Requests',
kpiHitRate: 'Avg Cache Hit Rate',
kpiActive: 'Active Days & Peak',
kpiScope: 'Attribution Scope',
secDaily: 'Daily Usage Log',
secDailyHint: 'Hover for details; click any day cell to cross-filter models below',
tabGrid: 'Heatmap',
tabTrend: '14-Day Trend',
secModel: 'Usage by Model',
secModelHint: 'Calls / Cache hit / Volume / Share / Provider (click row to filter)',
tabModels: 'Models',
tabProviders: 'Providers',
noData: 'No token usage records in current filter',
autoUpdateOn: 'Auto-update: ON',
autoUpdateOff: 'Auto-update: OFF',
checkUpdateNow: 'Check Updates',
checkingUpdate: 'Checking…',
latestLabel: 'Up to date',
newVersionLabel: 'New version',
copyTgz: 'Copy Desktop URL',
copyCli: 'Copy Web CLI',
copied: 'Copied',
mergeStOn: 'Merge Token Saver: ON',
mergeStOff: 'Merge Token Saver: OFF',
popCurrentTurn: 'Current Turn',
popTurnMeta: 'Turn {turn}  {steps} steps  {sec}',
popWaitingTurn: 'Waiting for first usage',
popStreamingBadge: 'Streaming',
popSpeed: 'Speed',
popStreamSpeed: 'Stream',
popE2eSpeed: 'E2E',
popLatency: 'Latency',
popStreamDur: 'Stream',
popTotalDur: 'Total',
popNetDelta: 'Turn Delta',
popCacheRate: 'Cache',
popOutputRatio: 'Output Split',
popReasoning: 'Thinking',
popContent: 'Text/Tools',
popSaverEngine: 'Token Saver',
popSavedText: 'Saved ~{n} tok',
popCompressedText: '{n} compressed',
popSessionTotal: 'Session Total',
popTurnsCalls: '{turns} turns / {calls} calls',
popAvgCache: 'Avg cache',
pillCache: 'Cache',
pillSaved: 'Saved',
pillWaiting: 'Waiting…',
pillTitle: 'Live telemetry (hover for turn details, click to pin)'
};
function fmtTpl(tpl, vars) {
var out = String(tpl || '');
if (!vars) return out;
for (var k in vars) {
if (Object.prototype.hasOwnProperty.call(vars, k)) {
out = out.split('{' + k + '}').join(String(vars[k]));
}
}
return out;
}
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
localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
} catch (_) {}
}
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
function fmtTok(n) {
var v = typeof n === 'number' && isFinite(n) ? n : 0;
var scaled = function (x) { return x >= 100 ? String(Math.round(x)) : String(Math.round(x * 10) / 10); };
if (v < 1e3) return String(Math.round(v));
if (v < 1e6) return scaled(v / 1e3) + 'k';
if (v < 1e9) return scaled(v / 1e6) + 'M';
return scaled(v / 1e9) + 'B';
}
function fmtInt(n) {
var v = typeof n === 'number' && isFinite(n) ? Math.round(n) : 0;
return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
function calcWeighted(u, cr, cw, out) {
return Math.round(u + cr * 0.1 + cw * 1.25 + out * 4);
}
function metricValue(row, metric) {
if (metric === 'total') return (row.uncached || 0) + (row.cacheRead || 0) + (row.cacheWrite || 0) + (row.output || 0);
if (metric === 'net') return (row.uncached || 0) + (row.output || 0);
if (metric === 'calls') return row.requests || 0;
return calcWeighted(row.uncached || 0, row.cacheRead || 0, row.cacheWrite || 0, row.output || 0);
}
function fmtMetric(val, metric) {
return metric === 'calls' ? fmtInt(val) : fmtTok(val);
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
kpiGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px', marginBottom: '14px' },
kpiCard: { border: '1px solid var(--dsw-alias-border-l2)', borderRadius: '11px', padding: '13px 15px', background: 'var(--dsw-alias-card-fill)' },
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
return react.createElement('svg', {
width: String(size), height: String(size), viewBox: '0 0 24 24',
className: spin ? 'ncm-vinyl-spin' : '',
style: { display: 'block', flexShrink: 0 }
},
react.createElement('circle', { cx: '12', cy: '12', r: '11', fill: '#1D1D22', stroke: '#EC4141', strokeWidth: '1.2' }),
react.createElement('circle', { cx: '12', cy: '12', r: '8.2', fill: 'none', stroke: 'rgba(255,255,255,0.14)', strokeWidth: '0.7', strokeDasharray: '6 4' }),
react.createElement('circle', { cx: '12', cy: '12', r: '5', fill: '#EC4141' }),
react.createElement('circle', { cx: '12', cy: '12', r: '1.7', fill: '#FFFFFF' })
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
function HeatmapGrid(props) {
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
var monthLabels = [];
var lastMonth = -1;
for (var w = 0; w < weeks.length; w++) {
var firstDay = weeks[w].find(function (x) { return x !== null; });
if (!firstDay) continue;
var m = new Date(firstDay.ts).getMonth() + 1;
if (m !== lastMonth) {
lastMonth = m;
monthLabels.push({ col: w, label: m + '月' });
}
}
var isYearView = days.length > 200;
var cell = isYearView ? 12 : 13, gap = isYearView ? 3 : 4, step = cell + gap, padL = 24, padT = 18;
var svgW = padL + weeks.length * step + 4;
var svgH = padT + 7 * step + 4;
var rects = [];
for (var wc = 0; wc < weeks.length; wc++) {
for (var r = 0; r < 7; r++) {
var item = weeks[wc][r];
if (!item) continue;
var isSel = selectedDate === item.date;
rects.push(react.createElement('rect', {
key: item.date,
x: padL + wc * step,
y: padT + r * step,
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
}
}
return react.createElement('div', null,
react.createElement('div', { style: { overflowX: 'auto', paddingBottom: '4px' } },
react.createElement('svg', { width: svgW, height: svgH, viewBox: '0 0 ' + svgW + ' ' + svgH, style: { display: 'block', maxWidth: '100%', height: 'auto' } },
monthLabels.map(function (ml) {
return react.createElement('text', { key: ml.col, x: padL + ml.col * step, y: 12, fontSize: '10.5', fill: 'var(--dsw-alias-label-tertiary)' }, ml.label);
}),
[[0, '一'], [2, '三'], [4, '五'], [6, '日']].map(function (pair) {
return react.createElement('text', { key: pair[0], x: 2, y: padT + pair[0] * step + 10, fontSize: '10', fill: 'var(--dsw-alias-label-tertiary)' }, pair[1]);
}),
rects
)
),
react.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginTop: '8px', fontSize: '11.5px', color: 'var(--dsw-alias-label-tertiary)' } },
react.createElement('span', null,
hovered
? hovered.date + ' · ' + fmtMetric(hovered.val, metric) + '（' + hovered.requests + ' 次调用）'
: '当前连续活跃：' + props.streakDays + ' 天   ·   窗口内活跃日均：' + fmtMetric(props.avgPerActiveDay, metric) + '/日'
),
react.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '4px' } },
'少',
palette.map(function (c, idx) {
return react.createElement('span', { key: idx, style: { display: 'inline-block', width: '10px', height: '10px', borderRadius: '2px', background: c } });
}),
'多'
)
)
);
}
function Trend14Chart(props) {
var daily = (props.days || []).slice(-14);
var hoverState = react.useState(-1);
var hoverIdx = hoverState[0];
var setHoverIdx = hoverState[1];
var maxV = 1;
for (var i = 0; i < daily.length; i++) {
if (daily[i].totalTokens > maxV) maxV = daily[i].totalTokens;
}
var W = 680, H = 136, padL = 42, padR = 10, padT = 10, padB = 24;
var plotW = W - padL - padR, plotH = H - padT - padB;
var barStep = daily.length > 0 ? plotW / daily.length : plotW;
var barW = Math.max(10, Math.min(26, barStep * 0.58));
return react.createElement('div', null,
react.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', color: 'var(--dsw-alias-label-tertiary)', marginBottom: '6px' } },
react.createElement('span', null, '■ 未命中输入（红）  ■ 缓存命中（绿）  ■ 输出（橙）'),
react.createElement('span', null, hoverIdx >= 0 && daily[hoverIdx] ? daily[hoverIdx].date + ' · ' + fmtTok(daily[hoverIdx].totalTokens) : 'Peak: ' + fmtTok(maxV))
),
react.createElement('svg', { viewBox: '0 0 ' + W + ' ' + H, style: { width: '100%', height: 'auto', display: 'block' } },
react.createElement('line', { x1: padL, y1: padT, x2: W - padR, y2: padT, stroke: 'var(--dsw-alias-border-l1)', strokeDasharray: '3 3' }),
react.createElement('line', { x1: padL, y1: padT + plotH, x2: W - padR, y2: padT + plotH, stroke: 'var(--dsw-alias-border-l2)' }),
react.createElement('text', { x: padL - 6, y: padT + 4, textAnchor: 'end', fontSize: '10', fill: 'var(--dsw-alias-label-tertiary)' }, fmtTok(maxV)),
react.createElement('text', { x: padL - 6, y: padT + plotH + 3, textAnchor: 'end', fontSize: '10', fill: 'var(--dsw-alias-label-tertiary)' }, '0'),
daily.map(function (d, idx) {
var x = padL + idx * barStep + (barStep - barW) / 2;
var hOut = (d.outputTokens / maxV) * plotH;
var hCache = (d.cacheReadTokens / maxV) * plotH;
var hUnc = (d.uncachedInputTokens / maxV) * plotH;
var yOut = padT + plotH - hOut;
var yCache = yOut - hCache;
var yUnc = yCache - hUnc;
return react.createElement('g', {
key: d.date,
onMouseEnter: function () { setHoverIdx(idx); },
onMouseLeave: function () { setHoverIdx(-1); },
onClick: function () { props.onSelectDate(props.selectedDate === d.date ? '' : d.date); },
style: { cursor: 'pointer' }
},
hOut > 0 ? react.createElement('rect', { x: x, y: yOut, width: barW, height: Math.max(1, hOut), fill: '#F59E0B', rx: 2 }) : null,
hCache > 0 ? react.createElement('rect', { x: x, y: yCache, width: barW, height: Math.max(1, hCache), fill: '#22A06B', rx: 2 }) : null,
hUnc > 0 ? react.createElement('rect', { x: x, y: yUnc, width: barW, height: Math.max(1, hUnc), fill: '#EC4141', rx: 2 }) : null,
idx % 2 === 0 || idx === daily.length - 1
? react.createElement('text', { x: x + barW / 2, y: H - 6, textAnchor: 'middle', fontSize: '10', fill: 'var(--dsw-alias-label-tertiary)' }, d.date.slice(5))
: null
);
})
)
);
}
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
var copiedState = react.useState('');
var copiedKey = copiedState[0];
var setCopiedKey = copiedState[1];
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
})
.catch(function (e) { if (alive) setErr(String(e && e.message ? e.message : e)); });
};
load(tick > 0);
var timer = setInterval(function () { load(false); }, 20000);
var onVis = function () { if (typeof document !== 'undefined' && document.visibilityState === 'visible') load(false); };
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', onVis);
return function () {
alive = false;
clearInterval(timer);
if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', onVis);
};
}, [tick]);
if (t === void 0) return null;
var updateConfig = function (patch) {
setBusy(true);
var mergedCfg = Object.assign({}, (data && data.config) || { statsEnabled: true, capsuleEnabled: true, autoUpdateCheck: true, mergeSaveTokenPill: true }, patch);
syncSaveTokenStrip(computeShouldHideSaveToken(mergedCfg));
fetch('/netease-red/config', {
method: 'POST',
headers: { 'content-type': 'application/json' },
body: JSON.stringify(patch)
})
.then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
.then(function (res) {
sharedEtag = '';
if (res && res.config) syncSaveTokenStrip(computeShouldHideSaveToken(res.config));
setTick(function (k) { return k + 1; });
if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('ncm-stats-config-changed'));
})
.catch(function (e) { setErr(String(e && e.message ? e.message : e)); })
.finally(function () { setBusy(false); });
};
var cfg = (data && data.config) || { statsEnabled: true, capsuleEnabled: true, autoUpdateCheck: true, mergeSaveTokenPill: true };
var meta = (data && data.meta) || { scannedSessions: 0, attributedSessions: 0, mainSessionCount: 0, subagentSessionCount: 0, totalRequests: 0, elapsedMs: 0 };
var header = react.createElement('div', null,
react.createElement('div', { style: S.headRow },
react.createElement(VinylDiscSvg, { size: 22, spin: true }),
react.createElement('h2', { style: S.title }, t('title')),
data && data.enabled !== false
? react.createElement('span', { style: S.metaBadge }, meta.attributedSessions + '/' + meta.scannedSessions + ' 会话 · ' + fmtInt(meta.totalRequests) + ' 次调用 · ' + meta.elapsedMs + 'ms')
: null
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
var avgHitRate = totIn > 0 ? (Math.round((totCR / totIn) * 1000) / 10) : 0;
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
var ctrlBar = react.createElement('div', { style: S.ctrlRow },
react.createElement('div', { style: S.segBox },
[['weighted', t('mWeighted')], ['total', t('mTotal')], ['net', t('mNet')], ['calls', t('mCalls')]].map(function (p) {
return react.createElement('button', { key: p[0], style: S.segItem(metric === p[0]), onClick: function () { setMetric(p[0]); } }, p[1]);
})
),
react.createElement('div', { style: S.segBox },
[['today', t('wToday')], ['7d', t('w7d')], ['30d', t('w30d')], ['90d', t('w90d')], ['6m', t('wHalfYear')], ['1y', t('wYear')]].map(function (p) {
return react.createElement('button', { key: p[0], style: S.segItem(winId === p[0]), onClick: function () { setWinId(p[0]); } }, p[1]);
})
),
react.createElement('button', { style: S.btn, onClick: function () { sharedEtag = ''; setTick(function (k) { return k + 1; }); } }, t('refresh')),
react.createElement('button', { style: S.btn, disabled: busy, onClick: function () { updateConfig({ capsuleEnabled: !cfg.capsuleEnabled }); } }, cfg.capsuleEnabled ? t('hideCapsule') : t('showCapsule')),
react.createElement('button', { style: S.btn, disabled: busy, onClick: function () { var nextVal = cfg.mergeSaveTokenPill === false; if (nextVal) saveTokenAvailable = null; updateConfig({ mergeSaveTokenPill: nextVal }); } }, cfg.mergeSaveTokenPill === false ? t('mergeStOff') : t('mergeStOn')),
react.createElement('button', { style: S.btn, onClick: function () { downloadCsv(activeDaily); } }, t('exportCsv'))
);
var hasFilter = Boolean(selDate || selModel);
var filterBar = react.createElement('div', { style: S.filterBar },
react.createElement('span', null, t('filterPrefix')),
!hasFilter ? react.createElement('span', null, t('filterEmpty')) : null,
selDate ? react.createElement('button', { style: S.filterChip, onClick: function () { setSelDate(''); } }, '日期 ' + selDate + ' ×') : null,
selModel ? react.createElement('button', { style: S.filterChip, onClick: function () { setSelModel(''); } }, '模型 ' + selModel + ' ×') : null,
hasFilter ? react.createElement('button', { style: { marginLeft: 'auto', border: 'none', background: 'transparent', color: '#EC4141', cursor: 'pointer', fontSize: '12px' }, onClick: function () { setSelDate(''); setSelModel(''); } }, t('clearFilter')) : null
);
var kpiCards = react.createElement('div', { style: S.kpiGrid },
react.createElement('div', { style: S.kpiCard },
react.createElement('div', { style: S.kpiLabel }, t(mainLabelKey)),
react.createElement('div', { style: S.kpiVal }, fmtMetric(mainVal, metric)),
react.createElement('div', { style: S.kpiSub }, '新入 ' + fmtTok(totUnc) + ' · 缓读 ' + fmtTok(totCR) + ' · 出 ' + fmtTok(totOut))
),
react.createElement('div', { style: S.kpiCard },
react.createElement('div', { style: S.kpiLabel }, t('kpiHitRate')),
react.createElement('div', { style: Object.assign({}, S.kpiVal, { color: '#22A06B' }) }, avgHitRate + '%'),
react.createElement('div', { style: S.kpiSub }, '总输入 ' + fmtTok(totIn) + (totReas > 0 ? ' · 思考 ' + fmtTok(totReas) : ''))
),
react.createElement('div', { style: S.kpiCard },
react.createElement('div', { style: S.kpiLabel }, t('kpiActive')),
react.createElement('div', { style: S.kpiVal }, activeDaysCount + ' 天'),
react.createElement('div', { style: S.kpiSub }, '峰值 ' + peakDay.date + ' (' + fmtMetric(peakDay.val, metric) + ')')
),
react.createElement('div', { style: S.kpiCard },
react.createElement('div', { style: S.kpiLabel }, t('kpiScope')),
react.createElement('div', { style: S.kpiVal }, meta.mainSessionCount + ' 主会话'),
react.createElement('div', { style: S.kpiSub }, '共 ' + meta.attributedSessions + ' 会话 · 含 ' + meta.subagentSessionCount + ' 个子 Agent')
)
);
var dailyCard = react.createElement('div', { style: S.cardBox },
react.createElement('div', { style: S.cardHead },
react.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: '7px' } }, react.createElement(EqBarsSvg, { size: 14 }), react.createElement('h3', { style: S.cardTitle }, t('secDaily'))),
react.createElement('div', { style: S.segBox },
react.createElement('button', { style: S.segItem(chartTab === 'grid'), onClick: function () { setChartTab('grid'); } }, t('tabGrid')),
react.createElement('button', { style: S.segItem(chartTab === 'trend'), onClick: function () { setChartTab('trend'); } }, t('tabTrend'))
)
),
react.createElement('p', { style: S.cardSub }, t('secDailyHint')),
chartTab === 'grid'
? react.createElement(HeatmapGrid, { days: heatmapDays, metric: metric, selectedDate: selDate, onSelectDate: setSelDate, streakDays: streakDays, avgPerActiveDay: avgPerActiveDay })
: react.createElement(Trend14Chart, { days: heatmapDays, selectedDate: selDate, onSelectDate: setSelDate })
);
var modelCard = react.createElement('div', { style: S.cardBox },
react.createElement('div', { style: S.cardHead },
react.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: '7px' } }, react.createElement(HeadphoneSvg, null), react.createElement('h3', { style: S.cardTitle }, t('secModel'))),
react.createElement('div', { style: S.segBox },
react.createElement('button', { style: S.segItem(modelTab === 'models'), onClick: function () { setModelTab('models'); } }, t('tabModels')),
react.createElement('button', { style: S.segItem(modelTab === 'providers'), onClick: function () { setModelTab('providers'); } }, t('tabProviders'))
)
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
return react.createElement('div', {
key: g.key,
onClick: function () { setSelModel(isPicked ? '' : g.key); },
style: { padding: '7px 8px', margin: '0 -8px 4px', borderRadius: '8px', cursor: 'pointer', background: isPicked ? 'rgba(236,65,65,0.08)' : 'transparent' }
},
react.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '5px', fontSize: '12.5px' } },
react.createElement('strong', { style: { color: isPicked ? '#EC4141' : 'var(--dsw-alias-label-primary)' } }, g.key),
react.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: '10px', fontVariantNumeric: 'tabular-nums', fontSize: '12px', color: 'var(--dsw-alias-label-tertiary)' } },
react.createElement('span', null, fmtInt(g.requests) + '次'),
react.createElement('span', null, g.hitRate + '%'),
react.createElement('strong', { style: { color: 'var(--dsw-alias-label-primary)' } }, fmtMetric(g.val, metric)),
react.createElement('span', null, g.share + '%'),
react.createElement('span', { style: { padding: '1px 7px', borderRadius: '6px', border: '1px solid var(--dsw-alias-border-l2)', fontSize: '11px' } }, g.provider)
)
),
react.createElement('div', { style: { height: '6px', borderRadius: '99px', background: 'var(--dsw-alias-bg-layer-3, #EFEFF2)', overflow: 'hidden' } },
react.createElement('div', { style: { height: '100%', width: barPct + '%', display: 'flex', borderRadius: '99px', overflow: 'hidden' } },
pUnc > 0 ? react.createElement('div', { style: { width: pUnc + '%', background: '#EC4141' } }) : null,
pCR > 0 ? react.createElement('div', { style: { width: pCR + '%', background: '#3B8B88' } }) : null,
pOut > 0 ? react.createElement('div', { style: { width: pOut + '%', background: '#E8833A' } }) : null
)
)
);
})
);
var updateBar = react.createElement('div', {
style: {
display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between',
gap: '10px', padding: '10px 14px', borderRadius: '10px',
border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-card-fill)', fontSize: '12px'
}
},
react.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } },
react.createElement('strong', { style: { color: '#EC4141' } }, 'dsh-theme-netease-red v' + ((data && data.version) || '0.1.8')),
upd && upd.hasUpdate
? react.createElement('span', { style: { padding: '2px 8px', borderRadius: '999px', background: 'rgba(236,65,65,0.16)', color: '#EC4141', fontWeight: '600' } }, t('newVersionLabel') + ' v' + upd.latestVersion)
: (upd && upd.enabled !== false && !upd.error
? react.createElement('span', { style: { color: '#22A06B' } }, '✓ ' + t('latestLabel'))
: (upd && upd.error ? react.createElement('span', { style: { color: 'var(--dsw-alias-label-tertiary)' } }, upd.error) : null))
),
react.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '8px' } },
upd && upd.hasUpdate ? react.createElement('button', {
style: S.btnRed,
onClick: function () {
if (typeof navigator !== 'undefined' && navigator.clipboard) navigator.clipboard.writeText(upd.tgzUrl).catch(function () {});
setCopiedKey('tgz'); setTimeout(function () { setCopiedKey(''); }, 1800);
}
}, copiedKey === 'tgz' ? t('copied') : t('copyTgz')) : null,
upd && upd.hasUpdate ? react.createElement('button', {
style: S.btn,
onClick: function () {
if (typeof navigator !== 'undefined' && navigator.clipboard) navigator.clipboard.writeText(upd.cliCommand).catch(function () {});
setCopiedKey('cli'); setTimeout(function () { setCopiedKey(''); }, 1800);
}
}, copiedKey === 'cli' ? t('copied') : t('copyCli')) : null,
react.createElement('button', { style: S.btn, disabled: updBusy, onClick: function () { runUpdateCheck(true); } }, updBusy ? t('checkingUpdate') : t('checkUpdateNow')),
react.createElement('button', { style: S.btn, disabled: busy, onClick: function () { updateConfig({ autoUpdateCheck: cfg.autoUpdateCheck === false }); } }, cfg.autoUpdateCheck === false ? t('autoUpdateOff') : t('autoUpdateOn')),
react.createElement('button', { style: S.btn, disabled: busy, onClick: function () { updateConfig({ statsEnabled: false }); } }, t('disableStats'))
)
);
return react.createElement('div', { style: S.root }, header, ctrlBar, filterBar, kpiCards, dailyCard, modelCard, updateBar);
}
function NetEaseStatsSection(props) {
try {
return NetEaseStatsSectionInner(props);
} catch (err) {
return react && typeof react.createElement === 'function'
? react.createElement('div', { style: { padding: '12px', fontSize: '13px', color: '#EC4141' } }, 'Token 统计看板渲染受限：' + String(err))
: null;
}
}
function fmtSec(ms) {
if (!ms || ms <= 0) return '—';
var s = ms / 1000;
return s >= 100 ? Math.round(s) + 's' : (Math.round(s * 100) / 100).toFixed(2) + 's';
}
function fmtSpeed(v) {
return v && v > 0 ? v.toFixed(1) + ' tok/s' : '—';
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
var currentMs = 6000;
var timer = null;
setLiveResp(null);
var pull = function () {
if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
fetchLiveSession(sessionId).then(function (json) {
if (!alive || !json) return;
setLiveResp(json);
var streaming = Boolean(json.session && json.session.telemetry && json.session.telemetry.streaming);
var nextMs = streaming ? 1500 : 6000;
if (nextMs !== currentMs) {
if (timer !== null) clearInterval(timer);
currentMs = nextMs;
timer = setInterval(pull, currentMs);
}
var shouldHide = computeShouldHideSaveToken(json.config);
syncSaveTokenStrip(shouldHide);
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
var cfg = (liveResp && liveResp.config) || (sharedPayload && sharedPayload.config) || { statsEnabled: true, capsuleEnabled: true, mergeSaveTokenPill: true };
var shouldHideSt = computeShouldHideSaveToken(cfg);
if ((liveResp && liveResp.enabled === false) || cfg.statsEnabled === false || cfg.capsuleEnabled === false) {
syncSaveTokenStrip(false);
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
border: '1px solid ' + ((tel && tel.turnCacheHitPercent >= 50) ? 'rgba(34,160,107,0.35)' : 'rgba(236,65,65,0.35)'),
background: (tel && tel.turnCacheHitPercent >= 50) ? 'rgba(34,160,107,0.12)' : 'rgba(236,65,65,0.12)',
color: (tel && tel.turnCacheHitPercent >= 50) ? '#22A06B' : '#EC4141',
fontVariantNumeric: 'tabular-nums'
}
}, t('popCacheRate') + ' ' + (tel ? tel.turnCacheHitPercent.toFixed(1) : '0.0') + '%')
)
),
react.createElement('div', { style: Object.assign({}, rowStyle, { marginBottom: '10px' }) },
react.createElement('span', { style: labelStyle }, t('popOutputRatio')),
react.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '11.5px', fontVariantNumeric: 'tabular-nums' } },
react.createElement('span', { style: { color: '#EC4141', fontWeight: '600' } }, t('popReasoning') + ' ' + (tel ? tel.reasoningPercent : 0) + '%'),
react.createElement('div', { style: { width: '92px', height: '7px', borderRadius: '99px', background: 'var(--dsw-alias-bg-layer-3, #EFEFF2)', overflow: 'hidden', display: 'flex' } },
tel && tel.reasoningPercent > 0 ? react.createElement('div', { style: { width: tel.reasoningPercent + '%', background: '#EC4141' } }) : null,
react.createElement('div', { style: { width: (tel ? tel.contentPercent : 100) + '%', background: '#3B8B88' } })
),
react.createElement('span', { style: { color: '#3B8B88', fontWeight: '600' } }, t('popContent') + ' ' + (tel ? tel.contentPercent : 100) + '%')
)
),
(shouldHideSt && stInfo)
? react.createElement('div', { style: Object.assign({}, rowStyle, { marginBottom: '10px' }) },
react.createElement('span', { style: labelStyle }, t('popSaverEngine')),
react.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: '8px' } },
react.createElement('span', { style: Object.assign({}, valStyle, { color: '#22A06B' }) }, fmtTpl(t('popSavedText'), { n: fmtTok(stInfo.avoidedTokens) })),
react.createElement('span', { style: { padding: '1px 7px', borderRadius: '6px', fontSize: '11px', background: 'rgba(34,160,107,0.12)', color: '#22A06B', fontWeight: '600' } }, fmtTpl(t('popCompressedText'), { n: fmtInt(stInfo.compressed) }))
)
)
: null,
react.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderTop: '1px solid var(--dsw-alias-border-l1, #ECECEF)', borderBottom: '1px solid var(--dsw-alias-border-l1, #ECECEF)', marginBottom: '8px' } },
react.createElement('strong', { style: { fontSize: '13px', color: 'var(--dsw-alias-label-primary)' } }, t('popSessionTotal')),
react.createElement('span', { style: { fontSize: '12px', color: 'var(--dsw-alias-label-tertiary)', fontVariantNumeric: 'tabular-nums' } },
fmtTpl(t('popTurnsCalls'), { turns: tel ? tel.totalTurns : 0, calls: tel ? tel.totalCalls : 0 })
)
),
react.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', fontSize: '12px', fontVariantNumeric: 'tabular-nums' } },
react.createElement('div', { style: { display: 'inline-flex', alignItems: 'center', gap: '8px' } },
react.createElement('div', { className: 'ncm-playhead-bar', style: { width: '80px', height: '6px', borderRadius: '99px', background: 'var(--dsw-alias-bg-layer-3, #EFEFF2)', border: '1px solid var(--dsw-alias-border-l2)' } },
react.createElement('div', { style: { position: 'relative', height: '100%', width: Math.max(ctxTokens > 0 ? 6 : 0, ctxPct) + '%', background: 'linear-gradient(90deg, #C20C0C, #EC4141)', borderRadius: '99px' } },
ctxTokens > 0 ? react.createElement('span', { className: 'ncm-playhead-dot' }) : null
)
),
react.createElement('strong', { style: { color: '#22A06B' } }, fmtTok(ctxTokens) + '/' + fmtTok(limit) + ' (' + ctxPct + '%)')
),
react.createElement('span', { style: { color: 'var(--dsw-alias-label-tertiary)' } },
t('popAvgCache') + ' ',
react.createElement('strong', { style: { color: avgCache >= 50 ? '#22A06B' : '#EC4141' } }, avgCache.toFixed(1) + '%')
)
)
) : null;
var displaySpeed = tel && (tel.streamTokPerSec || tel.e2eTokPerSec);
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
title: t('pillTitle'),
onClick: function (e) {
e.stopPropagation();
setPinned(function (v) { return !v; });
fetchLiveSession(sessionId).then(function (j) { if (j) setLiveResp(j); });
}
},
react.createElement(VinylDiscSvg, { size: 14, spin: true }),
hasUsage
? react.createElement('span', { style: { fontWeight: '600', color: '#EC4141' } }, ctxPct + '%')
: react.createElement('span', { style: { color: 'var(--dsw-alias-label-tertiary)' } }, t('pillWaiting')),
hasUsage && displaySpeed ? react.createElement('span', { className: 'ncm-capsule-sep' }, '·') : null,
hasUsage && displaySpeed ? react.createElement('span', null, displaySpeed.toFixed(0) + ' tok/s') : null,
hasUsage ? react.createElement('span', { className: 'ncm-capsule-sep' }, '·') : null,
hasUsage ? react.createElement('span', null, t('pillCache') + ' ' + Math.round(avgCache) + '%') : null,
(shouldHideSt && stInfo && stInfo.avoidedTokens > 0) ? react.createElement('span', { className: 'ncm-capsule-sep' }, '·') : null,
(shouldHideSt && stInfo && stInfo.avoidedTokens > 0) ? react.createElement('span', { style: { color: '#22A06B', fontWeight: '600' } }, t('pillSaved') + ' ' + fmtTok(stInfo.avoidedTokens)) : null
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
var bar = null;
if (document.body) {
bar = document.createElement('div');
bar.className = 'ncm-top-accent-bar';
bar.setAttribute('data-plugin', PLUGIN_ID);
document.body.appendChild(bar);
}
syncSaveTokenStrip(computeShouldHideSaveToken(sharedPayload && sharedPayload.config));
return function () {
syncSaveTokenStrip(false);
tag.remove();
if (bar) bar.remove();
};
}, PLUGIN_ID + ': global css & top bar');
var mountSettings = function (sCtx) {
try {
if (!sCtx || !sCtx.slots || !sCtx.locale) return;
sCtx.effect(function () {
return sCtx.locale.register(NS, { zh: LOCALE_ZH, en: LOCALE_EN });
}, PLUGIN_ID + ': locale dictionaries');
var t = sCtx.locale.bind(NS);
sCtx.slots.inject('settings.section', function () {
return sCtx.slots.register({
name: 'settings.section',
id: 'netease-red-token-stats',
order: 28,
label: function () { return t('nav'); },
locale: NS,
inject: function () { return { t: t }; }
}, NetEaseStatsSection);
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
return module.exports;}});
