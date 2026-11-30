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
'.ncm-capsule-root {',
'  position: fixed;',
'  right: 18px;',
'  bottom: 16px;',
'  z-index: 1080;',
'  font-family: var(--dsw-font-family);',
'  user-select: none;',
'}',
'.ncm-capsule-pill {',
'  display: inline-flex;',
'  align-items: center;',
'  gap: 8px;',
'  height: 30px;',
'  padding: 0 11px 0 8px;',
'  border-radius: 999px;',
'  border: 1px solid rgba(236, 65, 65, 0.34);',
'  background: var(--dsw-alias-bg-overlay, #FFFFFF);',
'  color: var(--dsw-alias-label-primary, #262626);',
'  box-shadow: 0 3px 14px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(236, 65, 65, 0.08);',
'  font-size: 12px;',
'  font-variant-numeric: tabular-nums;',
'  cursor: pointer;',
'  transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;',
'}',
'.ncm-capsule-pill:hover {',
'  transform: translateY(-1px);',
'  border-color: #EC4141;',
'  box-shadow: 0 6px 20px rgba(236, 65, 65, 0.18);',
'}',
'.ncm-capsule-sep { opacity: 0.35; }',
'.ncm-capsule-popover {',
'  position: absolute;',
'  right: 0;',
'  bottom: 38px;',
'  width: 310px;',
'  border-radius: 12px;',
'  border: 1px solid rgba(236, 65, 65, 0.28);',
'  background: var(--dsw-alias-bg-overlay, #FFFFFF);',
'  color: var(--dsw-alias-label-primary, #262626);',
'  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.16);',
'  padding: 12px 14px;',
'  font-size: 12px;',
'  line-height: 1.5;',
'  animation: ncm-pop-in 0.16s cubic-bezier(0.16, 1, 0.3, 1) both;',
'}',
'@keyframes ncm-pop-in {',
'  from { opacity: 0; transform: translateY(6px) scale(0.98); }',
'  to { opacity: 1; transform: translateY(0) scale(1); }',
'}',
'.ncm-pop-header {',
'  display: flex;',
'  align-items: center;',
'  justify-content: space-between;',
'  padding-bottom: 8px;',
'  margin-bottom: 8px;',
'  border-bottom: 1px solid var(--dsw-alias-border-l1, #ECECEF);',
'}',
'.ncm-pop-title {',
'  display: inline-flex;',
'  align-items: center;',
'  gap: 6px;',
'  font-weight: 600;',
'  font-size: 12.5px;',
'  color: #EC4141;',
'}',
'.ncm-pop-grid {',
'  display: grid;',
'  grid-template-columns: 1fr 1fr;',
'  gap: 8px;',
'  margin-bottom: 8px;',
'}',
'.ncm-pop-metric {',
'  padding: 7px 9px;',
'  border-radius: 8px;',
'  background: var(--dsw-alias-bg-layer-2, #F9F9FA);',
'  border: 1px solid var(--dsw-alias-border-l1, #ECECEF);',
'}',
'.ncm-pop-metric-label {',
'  font-size: 11px;',
'  color: var(--dsw-alias-label-tertiary, #595959);',
'}',
'.ncm-pop-metric-val {',
'  font-size: 14px;',
'  font-weight: 600;',
'  font-variant-numeric: tabular-nums;',
'}',
'.ncm-pop-footer {',
'  display: flex;',
'  align-items: center;',
'  justify-content: space-between;',
'  gap: 8px;',
'  padding-top: 8px;',
'  border-top: 1px solid var(--dsw-alias-border-l1, #ECECEF);',
'  font-size: 11px;',
'  color: var(--dsw-alias-label-tertiary, #595959);',
'}',
'.ncm-pop-btn {',
'  border: 1px solid var(--dsw-alias-border-l2, #E2E2E7);',
'  background: transparent;',
'  color: var(--dsw-alias-label-primary, #262626);',
'  border-radius: 6px;',
'  padding: 2px 8px;',
'  font-size: 11px;',
'  cursor: pointer;',
'}',
'.ncm-pop-btn:hover {',
'  border-color: #EC4141;',
'  color: #EC4141;',
'}'
].join('\n');
var _rawReact = require('react');
var react = (_rawReact && typeof _rawReact.createElement === 'function')
? _rawReact
: ((_rawReact && _rawReact.default) || _rawReact);
var PLUGIN_ID = 'dsh-theme-netease-red';
var NS = 'netease-red-theme';
var STORAGE_KEY = 'ncm_red_stats_cache_v1';
var LOCALE_ZH = {
nav: '网易云红 · Token 统计',
title: '网易云红 · Token 统计看板',
desc: '本地只读聚合全部会话的 Token 消耗、缓存命中与近 14 日趋势（不外发数据，支持实时热开关）。',
refresh: '刷新',
enableStats: '启用统计',
disableStats: '停用统计',
showCapsule: '显示胶囊',
hideCapsule: '隐藏胶囊',
exportCsv: '导出 CSV',
exportJson: '导出 JSON',
updatedAt: '更新于',
loading: '正在聚合本地会话日志…',
error: '统计加载失败',
disabledMsg: 'Token 统计已暂停（网易云红主题仍正常生效）。点击右上角「启用统计」可随时恢复。',
winToday: '今日',
win3d: '近 3 日',
win7d: '近 7 日',
win15d: '近 15 日',
win30d: '近 30 日',
win180d: '近半年',
winAll: '全部时间',
kpiTotal: '总消耗 Token',
kpiUncached: '未命中输入',
kpiOutput: '输出 Token',
kpiCacheRead: '缓存命中读取',
kpiHitRate: '缓存命中率',
kpiRequests: '模型请求数',
secTrend: '近 14 日 Token 消耗趋势',
secModels: '按模型维度统计',
secWindows: '多时间窗明细',
secSessions: '高频会话排行（含父/子会话归并）',
legendUncached: '未命中输入',
legendCacheRead: '缓存命中',
legendOutput: '输出',
colModel: '模型',
colWindow: '时间窗',
colSession: '会话',
colTotal: '总消耗',
colInput: '总输入',
colOutput: '输出',
colCacheRead: '缓存命中',
colCacheWrite: '缓存写入',
colRequests: '请求数',
colHitRate: '命中率',
colShare: '占比',
contextLimitLabel: '胶囊上下文基准',
mainTag: '主会话',
subTag: '子代理',
noData: '暂无已记录的 Token 消耗数据',
autoUpdateOn: '自动检查更新：开',
autoUpdateOff: '自动检查更新：关',
checkUpdateNow: '检查更新',
checkingUpdate: '检查中…',
latestLabel: '已是最新',
newVersionLabel: '发现新版本',
copyTgz: '复制桌面更新链接',
copyCli: '复制 Web 更新命令',
copied: '已复制'
};
var LOCALE_EN = {
nav: 'NetEase Red · Token Stats',
title: 'NetEase Red · Token Statistics',
desc: 'Local read-only aggregation of token usage, cache hits, and 14-day trends across all sessions.',
refresh: 'Refresh',
enableStats: 'Enable Stats',
disableStats: 'Disable Stats',
showCapsule: 'Show Capsule',
hideCapsule: 'Hide Capsule',
exportCsv: 'Export CSV',
exportJson: 'Export JSON',
updatedAt: 'Updated',
loading: 'Aggregating local session logs…',
error: 'Failed to load stats',
disabledMsg: 'Token statistics paused (NetEase Red theme remains active). Click "Enable Stats" to resume.',
winToday: 'Today',
win3d: '3 Days',
win7d: '7 Days',
win15d: '15 Days',
win30d: '30 Days',
win180d: '180 Days',
winAll: 'All Time',
kpiTotal: 'Total Tokens',
kpiUncached: 'Uncached Input',
kpiOutput: 'Output Tokens',
kpiCacheRead: 'Cache Read',
kpiHitRate: 'Cache Hit Rate',
kpiRequests: 'Requests',
secTrend: '14-Day Token Trend',
secModels: 'Usage by Model',
secWindows: 'Time Window Breakdown',
secSessions: 'Top Sessions (Main / Subagent)',
legendUncached: 'Uncached Input',
legendCacheRead: 'Cache Read',
legendOutput: 'Output',
colModel: 'Model',
colWindow: 'Window',
colSession: 'Session',
colTotal: 'Total',
colInput: 'Input',
colOutput: 'Output',
colCacheRead: 'Cache Read',
colCacheWrite: 'Cache Write',
colRequests: 'Requests',
colHitRate: 'Hit Rate',
colShare: 'Share',
contextLimitLabel: 'Capsule Context Limit',
mainTag: 'Main',
subTag: 'Subagent',
noData: 'No token usage records yet',
autoUpdateOn: 'Auto-check updates: ON',
autoUpdateOff: 'Auto-check updates: OFF',
checkUpdateNow: 'Check Updates',
checkingUpdate: 'Checking…',
latestLabel: 'Up to date',
newVersionLabel: 'Update available',
copyTgz: 'Copy Desktop .tgz URL',
copyCli: 'Copy Web CLI Command',
copied: 'Copied'
};
function readLocalCache() {
try {
if (typeof localStorage === 'undefined') return null;
var raw = localStorage.getItem(STORAGE_KEY);
if (!raw) return null;
var parsed = JSON.parse(raw);
if (parsed && typeof parsed === 'object' && typeof parsed.generatedAt === 'number') {
return parsed;
}
} catch (_) {}
return null;
}
function writeLocalCache(payload) {
try {
if (typeof localStorage === 'undefined' || !payload) return;
localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
} catch (_) {}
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
writeLocalCache(json);
return json;
});
})
.finally(function () {
sharedInflight = null;
});
return sharedInflight;
}
function fmtTok(n) {
var v = typeof n === 'number' && isFinite(n) ? n : 0;
var scaled = function (x) { return x >= 100 ? String(Math.round(x)) : String(Math.round(x * 10) / 10); };
if (v < 1e3) return String(Math.round(v));
if (v < 1e6) return scaled(v / 1e3) + 'K';
if (v < 1e9) return scaled(v / 1e6) + 'M';
return scaled(v / 1e9) + 'B';
}
function fmtInt(n) {
var v = typeof n === 'number' && isFinite(n) ? Math.round(n) : 0;
return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
function winById(data, id) {
var list = data && Array.isArray(data.windows) ? data.windows : [];
for (var i = 0; i < list.length; i++) {
if (list[i].id === id) return list[i];
}
return null;
}
function downloadBlob(filename, content, mime) {
if (typeof document === 'undefined' || typeof Blob === 'undefined') return;
var blob = new Blob([content], { type: mime });
var url = URL.createObjectURL(blob);
var a = document.createElement('a');
a.href = url;
a.download = filename;
document.body.appendChild(a);
a.click();
a.remove();
setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
}
function csvSafe(val) {
var s = String(val === null || val === void 0 ? '' : val);
if (/^[=+\-@]/.test(s)) s = "'" + s;
if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
return s;
}
function buildCsvReport(data) {
var lines = ['Date,UncachedInput,CacheRead,CacheWrite,Output,Total,Requests'];
var daily = data && Array.isArray(data.daily) ? data.daily : [];
for (var i = 0; i < daily.length; i++) {
var d = daily[i];
lines.push([
csvSafe(d.date),
d.uncachedInputTokens,
d.cacheReadTokens,
d.cacheWriteTokens,
d.outputTokens,
d.totalTokens,
d.requests
].join(','));
}
return '\uFEFF' + lines.join('\r\n');
}
var UI = {
root: { padding: '4px 0 28px', maxWidth: '980px' },
header: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '6px' },
titleWrap: { display: 'flex', alignItems: 'center', gap: '10px' },
badge: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '24px', height: '24px', borderRadius: '50%', background: 'linear-gradient(135deg, #C20C0C, #EC4141)', color: '#FFFFFF', fontSize: '12px', fontWeight: '700' },
title: { margin: '0', fontSize: '16px', fontWeight: '600', color: 'var(--dsw-alias-label-primary)' },
desc: { margin: '0 0 16px', fontSize: '13px', color: 'var(--dsw-alias-label-tertiary)' },
toolbar: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' },
meta: { fontSize: '12px', color: 'var(--dsw-alias-label-tertiary)' },
btn: { font: 'inherit', cursor: 'pointer', border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-bg-layer-2)', color: 'var(--dsw-alias-label-primary)', borderRadius: '8px', padding: '5px 11px', fontSize: '12.5px' },
btnRed: { font: 'inherit', cursor: 'pointer', border: '1px solid #EC4141', background: '#EC4141', color: '#FFFFFF', borderRadius: '8px', padding: '5px 11px', fontSize: '12.5px', fontWeight: '500' },
segRow: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '14px' },
segGroup: { display: 'inline-flex', gap: '4px', padding: '3px', borderRadius: '9px', background: 'var(--dsw-alias-bg-layer-3)', border: '1px solid var(--dsw-alias-border-l1)' },
segBtn: function (active) {
return {
font: 'inherit',
cursor: 'pointer',
border: 'none',
borderRadius: '7px',
padding: '4px 12px',
fontSize: '12.5px',
fontWeight: active ? '600' : '400',
background: active ? '#EC4141' : 'transparent',
color: active ? '#FFFFFF' : 'var(--dsw-alias-label-secondary)'
};
},
cards: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))', gap: '10px', marginBottom: '18px' },
card: { border: '1px solid var(--dsw-alias-border-l2)', borderRadius: '10px', padding: '12px 14px', background: 'var(--dsw-alias-card-fill)', borderTop: '2px solid rgba(236, 65, 65, 0.55)' },
cardLabel: { margin: '0 0 6px', fontSize: '12px', color: 'var(--dsw-alias-label-tertiary)' },
cardValue: { margin: '0', fontSize: '19px', fontWeight: '700', fontVariantNumeric: 'tabular-nums', color: 'var(--dsw-alias-label-primary)' },
sectionTitle: { margin: '18px 0 10px', fontSize: '14px', fontWeight: '600', color: 'var(--dsw-alias-label-primary)', display: 'flex', alignItems: 'center', gap: '8px' },
sectionBar: { display: 'inline-block', width: '3px', height: '14px', borderRadius: '2px', background: '#EC4141' },
chartBox: { border: '1px solid var(--dsw-alias-border-l2)', borderRadius: '10px', padding: '14px', background: 'var(--dsw-alias-card-fill)', marginBottom: '16px' },
legendRow: { display: 'flex', alignItems: 'center', gap: '14px', fontSize: '12px', color: 'var(--dsw-alias-label-tertiary)', marginBottom: '10px' },
tableWrap: { border: '1px solid var(--dsw-alias-border-l2)', borderRadius: '10px', overflowX: 'auto', background: 'var(--dsw-alias-card-fill)', marginBottom: '16px' },
table: { width: '100%', minWidth: '640px', borderCollapse: 'collapse', fontSize: '12.5px' },
th: { textAlign: 'left', padding: '8px 10px', fontSize: '12px', fontWeight: '600', color: 'var(--dsw-alias-label-tertiary)', borderBottom: '1px solid var(--dsw-alias-border-l2)', whiteSpace: 'nowrap' },
thNum: { textAlign: 'right', padding: '8px 10px', fontSize: '12px', fontWeight: '600', color: 'var(--dsw-alias-label-tertiary)', borderBottom: '1px solid var(--dsw-alias-border-l2)', whiteSpace: 'nowrap' },
td: { padding: '8px 10px', color: 'var(--dsw-alias-label-primary)', borderBottom: '1px solid var(--dsw-alias-border-l1)', whiteSpace: 'nowrap' },
tdNum: { padding: '8px 10px', color: 'var(--dsw-alias-label-primary)', borderBottom: '1px solid var(--dsw-alias-border-l1)', whiteSpace: 'nowrap', textAlign: 'right', fontVariantNumeric: 'tabular-nums' },
tag: function (isSub) {
return {
display: 'inline-block',
marginLeft: '6px',
padding: '1px 6px',
borderRadius: '999px',
fontSize: '10.5px',
background: isSub ? 'rgba(245, 158, 11, 0.14)' : 'rgba(236, 65, 65, 0.12)',
color: isSub ? '#D97706' : '#EC4141'
};
}
};
function TrendChart(props) {
var daily = props.daily || [];
var t = props.t;
var hoverState = react.useState(-1);
var hoverIdx = hoverState[0];
var setHoverIdx = hoverState[1];
var maxVal = 1;
for (var i = 0; i < daily.length; i++) {
if (daily[i].totalTokens > maxVal) maxVal = daily[i].totalTokens;
}
var W = 680;
var H = 148;
var padL = 42;
var padR = 12;
var padT = 12;
var padB = 26;
var plotW = W - padL - padR;
var plotH = H - padT - padB;
var barStep = daily.length > 0 ? plotW / daily.length : plotW;
var barW = Math.max(10, Math.min(28, barStep * 0.6));
var bars = daily.map(function (d, idx) {
var x = padL + idx * barStep + (barStep - barW) / 2;
var hUncached = (d.uncachedInputTokens / maxVal) * plotH;
var hCache = (d.cacheReadTokens / maxVal) * plotH;
var hOut = (d.outputTokens / maxVal) * plotH;
var yOut = padT + plotH - hOut;
var yCache = yOut - hCache;
var yUncached = yCache - hUncached;
var shortDate = String(d.date || '').slice(5);
return react.createElement('g', {
key: d.date || idx,
onMouseEnter: function () { setHoverIdx(idx); },
onMouseLeave: function () { setHoverIdx(-1); },
style: { cursor: 'pointer' }
},
react.createElement('rect', { x: x - 4, y: padT, width: barW + 8, height: plotH, fill: hoverIdx === idx ? 'rgba(236, 65, 65, 0.08)' : 'transparent', rx: 4 }),
hOut > 0 ? react.createElement('rect', { x: x, y: yOut, width: barW, height: Math.max(1, hOut), fill: '#F59E0B', rx: 2 }) : null,
hCache > 0 ? react.createElement('rect', { x: x, y: yCache, width: barW, height: Math.max(1, hCache), fill: '#22A06B', rx: 2 }) : null,
hUncached > 0 ? react.createElement('rect', { x: x, y: yUncached, width: barW, height: Math.max(1, hUncached), fill: '#EC4141', rx: 2 }) : null,
idx % 2 === 0 || idx === daily.length - 1
? react.createElement('text', { x: x + barW / 2, y: H - 6, textAnchor: 'middle', fontSize: '10', fill: 'var(--dsw-alias-label-tertiary)' }, shortDate)
: null
);
});
var hovered = hoverIdx >= 0 && daily[hoverIdx] ? daily[hoverIdx] : null;
return react.createElement('div', { style: UI.chartBox },
react.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' } },
react.createElement('div', { style: UI.legendRow },
react.createElement('span', null, react.createElement('span', { style: { display: 'inline-block', width: '9px', height: '9px', borderRadius: '2px', background: '#EC4141', marginRight: '5px' } }), t('legendUncached')),
react.createElement('span', null, react.createElement('span', { style: { display: 'inline-block', width: '9px', height: '9px', borderRadius: '2px', background: '#22A06B', marginRight: '5px' } }), t('legendCacheRead')),
react.createElement('span', null, react.createElement('span', { style: { display: 'inline-block', width: '9px', height: '9px', borderRadius: '2px', background: '#F59E0B', marginRight: '5px' } }), t('legendOutput'))
),
react.createElement('span', { style: UI.meta },
hovered
? hovered.date + ' · ' + fmtTok(hovered.totalTokens) + ' (' + hovered.requests + ' req)'
: 'Peak: ' + fmtTok(maxVal)
)
),
react.createElement('svg', { viewBox: '0 0 ' + W + ' ' + H, style: { width: '100%', height: 'auto', display: 'block' } },
react.createElement('line', { x1: padL, y1: padT, x2: W - padR, y2: padT, stroke: 'var(--dsw-alias-border-l1)', strokeDasharray: '3 3' }),
react.createElement('line', { x1: padL, y1: padT + plotH / 2, x2: W - padR, y2: padT + plotH / 2, stroke: 'var(--dsw-alias-border-l1)', strokeDasharray: '3 3' }),
react.createElement('line', { x1: padL, y1: padT + plotH, x2: W - padR, y2: padT + plotH, stroke: 'var(--dsw-alias-border-l2)' }),
react.createElement('text', { x: padL - 6, y: padT + 4, textAnchor: 'end', fontSize: '10', fill: 'var(--dsw-alias-label-tertiary)' }, fmtTok(maxVal)),
react.createElement('text', { x: padL - 6, y: padT + plotH / 2 + 4, textAnchor: 'end', fontSize: '10', fill: 'var(--dsw-alias-label-tertiary)' }, fmtTok(maxVal / 2)),
react.createElement('text', { x: padL - 6, y: padT + plotH + 3, textAnchor: 'end', fontSize: '10', fill: 'var(--dsw-alias-label-tertiary)' }, '0'),
bars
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
var winState = react.useState('today');
var activeWin = winState[0];
var setActiveWin = winState[1];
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
fetch('/netease-red/update-check' + (force ? '?force=1' : ''))
.then(function (r) { return r.ok ? r.json() : null; })
.then(function (j) { if (j) setUpd(j); })
.catch(function () {})
.finally(function () { setUpdBusy(false); });
};
react.useEffect(function () {
runUpdateCheck(false);
}, []);
react.useEffect(function () {
var alive = true;
var load = function (force) {
if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
fetchStatsShared(Boolean(force))
.then(function (json) {
if (!alive || !json) return;
setData(json);
setErr(null);
})
.catch(function (e) {
if (!alive) return;
setErr(String(e && e.message ? e.message : e));
});
};
load(tick > 0);
var timer = setInterval(function () { load(false); }, 20000);
var onVis = function () {
if (typeof document !== 'undefined' && document.visibilityState === 'visible') load(false);
};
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
fetch('/netease-red/config', {
method: 'POST',
headers: { 'content-type': 'application/json' },
body: JSON.stringify(patch)
})
.then(function (res) {
if (!res.ok) throw new Error('HTTP ' + res.status);
return res.json();
})
.then(function () {
sharedEtag = '';
setTick(function (k) { return k + 1; });
if (typeof window !== 'undefined') {
window.dispatchEvent(new CustomEvent('ncm-stats-config-changed'));
}
})
.catch(function (e) { setErr(String(e && e.message ? e.message : e)); })
.finally(function () { setBusy(false); });
};
var cfg = (data && data.config) || { statsEnabled: true, capsuleEnabled: true, contextWindowLimit: 128000 };
var updated = data && data.generatedAt ? t('updatedAt') + ' ' + new Date(data.generatedAt).toLocaleTimeString() : '';
var header = react.createElement('div', { style: UI.header },
react.createElement('div', { style: UI.titleWrap },
react.createElement('span', { style: UI.badge }, '♪'),
react.createElement('h2', { style: UI.title }, t('title'))
),
react.createElement('div', { style: UI.toolbar },
react.createElement('span', { style: UI.meta }, updated),
react.createElement('button', { style: UI.btn, onClick: function () { sharedEtag = ''; setTick(function (k) { return k + 1; }); } }, t('refresh')),
data ? react.createElement('button', {
style: UI.btn,
disabled: busy,
onClick: function () { updateConfig({ capsuleEnabled: !cfg.capsuleEnabled }); }
}, cfg.capsuleEnabled ? t('hideCapsule') : t('showCapsule')) : null,
data ? react.createElement('button', {
style: data.enabled === false ? UI.btnRed : UI.btn,
disabled: busy,
onClick: function () { updateConfig({ statsEnabled: data.enabled === false }); }
}, data.enabled === false ? t('enableStats') : t('disableStats')) : null
)
);
var desc = react.createElement('p', { style: UI.desc }, t('desc'));
if (err && !data) {
return react.createElement('div', { style: UI.root }, header, desc,
react.createElement('p', { style: { color: '#EC4141', fontSize: '13px' } }, t('error') + ': ' + err)
);
}
if (!data) {
return react.createElement('div', { style: UI.root }, header, desc,
react.createElement('p', { style: UI.meta }, t('loading'))
);
}
if (data.enabled === false) {
return react.createElement('div', { style: UI.root }, header, desc,
react.createElement('p', { style: UI.meta }, t('disabledMsg'))
);
}
var selectedWin = winById(data, activeWin) || winById(data, 'all') || {
totalTokens: 0, uncachedInputTokens: 0, outputTokens: 0, cacheReadTokens: 0, cacheHitPercent: 0, requests: 0
};
var segRow = react.createElement('div', { style: UI.segRow },
react.createElement('div', { style: UI.segGroup },
[
['today', t('winToday')],
['7d', t('win7d')],
['30d', t('win30d')],
['all', t('winAll')]
].map(function (pairItem) {
return react.createElement('button', {
key: pairItem[0],
style: UI.segBtn(activeWin === pairItem[0]),
onClick: function () { setActiveWin(pairItem[0]); }
}, pairItem[1]);
})
),
react.createElement('div', { style: UI.toolbar },
react.createElement('span', { style: UI.meta }, t('contextLimitLabel') + ':'),
[64000, 128000, 200000, 1000000].map(function (lim) {
var active = cfg.contextWindowLimit === lim;
return react.createElement('button', {
key: lim,
style: active ? UI.btnRed : UI.btn,
onClick: function () { updateConfig({ contextWindowLimit: lim }); }
}, lim >= 1000000 ? '1M' : Math.round(lim / 1000) + 'K');
}),
react.createElement('button', {
style: UI.btn,
onClick: function () { downloadBlob('dsh-token-stats-daily.csv', buildCsvReport(data), 'text/csv;charset=utf-8'); }
}, t('exportCsv')),
react.createElement('button', {
style: UI.btn,
onClick: function () { downloadBlob('dsh-token-stats.json', JSON.stringify(data, null, 2), 'application/json;charset=utf-8'); }
}, t('exportJson'))
)
);
var kpis = react.createElement('div', { style: UI.cards },
[
[t('kpiTotal'), fmtTok(selectedWin.totalTokens)],
[t('kpiUncached'), fmtTok(selectedWin.uncachedInputTokens)],
[t('kpiOutput'), fmtTok(selectedWin.outputTokens)],
[t('kpiCacheRead'), fmtTok(selectedWin.cacheReadTokens)],
[t('kpiHitRate'), selectedWin.cacheHitPercent + '%'],
[t('kpiRequests'), fmtInt(selectedWin.requests)]
].map(function (item) {
return react.createElement('div', { key: item[0], style: UI.card },
react.createElement('p', { style: UI.cardLabel }, item[0]),
react.createElement('p', { style: UI.cardValue }, item[1])
);
})
);
var models = Array.isArray(data.models) ? data.models : [];
var modelTable = react.createElement('div', { style: UI.tableWrap },
react.createElement('table', { style: UI.table },
react.createElement('thead', null,
react.createElement('tr', null,
react.createElement('th', { style: UI.th }, t('colModel')),
react.createElement('th', { style: UI.thNum }, t('colRequests')),
react.createElement('th', { style: UI.thNum }, t('colTotal')),
react.createElement('th', { style: UI.thNum }, t('colInput')),
react.createElement('th', { style: UI.thNum }, t('colOutput')),
react.createElement('th', { style: UI.thNum }, t('colHitRate')),
react.createElement('th', { style: UI.thNum }, t('colShare'))
)
),
react.createElement('tbody', null,
models.length === 0
? react.createElement('tr', null, react.createElement('td', { colSpan: 7, style: UI.td }, t('noData')))
: models.map(function (m) {
return react.createElement('tr', { key: m.model },
react.createElement('td', { style: UI.td }, m.model),
react.createElement('td', { style: UI.tdNum }, fmtInt(m.requests)),
react.createElement('td', { style: UI.tdNum }, fmtTok(m.totalTokens)),
react.createElement('td', { style: UI.tdNum }, fmtTok(m.inputTokens)),
react.createElement('td', { style: UI.tdNum }, fmtTok(m.outputTokens)),
react.createElement('td', { style: UI.tdNum }, m.cacheHitPercent + '%'),
react.createElement('td', { style: UI.tdNum }, m.sharePercent + '%')
);
})
)
)
);
var winIds = ['today', '3d', '7d', '15d', '30d', '180d', 'all'];
var winLabelKey = { today: 'winToday', '3d': 'win3d', '7d': 'win7d', '15d': 'win15d', '30d': 'win30d', '180d': 'win180d', all: 'winAll' };
var winTable = react.createElement('div', { style: UI.tableWrap },
react.createElement('table', { style: UI.table },
react.createElement('thead', null,
react.createElement('tr', null,
react.createElement('th', { style: UI.th }, t('colWindow')),
react.createElement('th', { style: UI.thNum }, t('colTotal')),
react.createElement('th', { style: UI.thNum }, t('colInput')),
react.createElement('th', { style: UI.thNum }, t('colOutput')),
react.createElement('th', { style: UI.thNum }, t('colCacheRead')),
react.createElement('th', { style: UI.thNum }, t('colCacheWrite')),
react.createElement('th', { style: UI.thNum }, t('colRequests')),
react.createElement('th', { style: UI.thNum }, t('colHitRate'))
)
),
react.createElement('tbody', null,
winIds.map(function (id) {
var w = winById(data, id);
if (!w) return null;
return react.createElement('tr', { key: id },
react.createElement('td', { style: UI.td }, t(winLabelKey[id])),
react.createElement('td', { style: UI.tdNum }, fmtTok(w.totalTokens)),
react.createElement('td', { style: UI.tdNum }, fmtTok(w.inputTokens)),
react.createElement('td', { style: UI.tdNum }, fmtTok(w.outputTokens)),
react.createElement('td', { style: UI.tdNum }, fmtTok(w.cacheReadTokens)),
react.createElement('td', { style: UI.tdNum }, fmtTok(w.cacheWriteTokens)),
react.createElement('td', { style: UI.tdNum }, fmtInt(w.requests)),
react.createElement('td', { style: UI.tdNum }, w.cacheHitPercent + '%')
);
})
)
)
);
var sessions = Array.isArray(data.topSessions) ? data.topSessions : [];
var split = data.sessionSplit || { mainSessionCount: 0, subagentSessionCount: 0, mainSessionTokens: 0, subagentSessionTokens: 0 };
var sessionTable = react.createElement('div', { style: UI.tableWrap },
react.createElement('table', { style: UI.table },
react.createElement('thead', null,
react.createElement('tr', null,
react.createElement('th', { style: UI.th }, t('colSession')),
react.createElement('th', { style: UI.th }, t('colModel')),
react.createElement('th', { style: UI.thNum }, t('colRequests')),
react.createElement('th', { style: UI.thNum }, t('colTotal')),
react.createElement('th', { style: UI.thNum }, t('colHitRate'))
)
),
react.createElement('tbody', null,
sessions.length === 0
? react.createElement('tr', null, react.createElement('td', { colSpan: 5, style: UI.td }, t('noData')))
: sessions.map(function (s) {
return react.createElement('tr', { key: s.id },
react.createElement('td', { style: UI.td },
String(s.title || s.id).slice(0, 34),
react.createElement('span', { style: UI.tag(s.isSubagent) }, s.isSubagent ? t('subTag') : t('mainTag'))
),
react.createElement('td', { style: UI.td }, s.model),
react.createElement('td', { style: UI.tdNum }, fmtInt(s.requests)),
react.createElement('td', { style: UI.tdNum }, fmtTok(s.totalTokens)),
react.createElement('td', { style: UI.tdNum }, s.cacheHitPercent + '%')
);
})
)
)
);
return react.createElement('div', { style: UI.root },
header,
desc,
segRow,
kpis,
react.createElement('h3', { style: UI.sectionTitle }, react.createElement('span', { style: UI.sectionBar }), t('secTrend')),
react.createElement(TrendChart, { daily: data.daily, t: t }),
react.createElement('h3', { style: UI.sectionTitle }, react.createElement('span', { style: UI.sectionBar }), t('secModels')),
modelTable,
react.createElement('h3', { style: UI.sectionTitle }, react.createElement('span', { style: UI.sectionBar }), t('secWindows')),
winTable,
react.createElement('h3', { style: UI.sectionTitle },
react.createElement('span', { style: UI.sectionBar }),
t('secSessions'),
react.createElement('span', { style: { fontSize: '12px', fontWeight: '400', color: 'var(--dsw-alias-label-tertiary)' } },
'(' + t('mainTag') + ' ' + split.mainSessionCount + ' · ' + fmtTok(split.mainSessionTokens) + ' / ' + t('subTag') + ' ' + split.subagentSessionCount + ' · ' + fmtTok(split.subagentSessionTokens) + ')'
)
),
sessionTable,
react.createElement('div', {
style: {
display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between',
gap: '10px', padding: '10px 14px', borderRadius: '10px',
border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-card-fill)', fontSize: '12px'
}
},
react.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } },
react.createElement('strong', { style: { color: '#EC4141' } }, 'dsh-theme-netease-red v' + ((data && data.version) || '0.1.0')),
upd && upd.hasUpdate
? react.createElement('span', { style: { padding: '2px 8px', borderRadius: '999px', background: 'rgba(236,65,65,0.16)', color: '#EC4141', fontWeight: '600' } }, t('newVersionLabel') + ' v' + upd.latestVersion)
: (upd && upd.enabled !== false && !upd.error
? react.createElement('span', { style: { color: '#22A06B' } }, '✓ ' + t('latestLabel'))
: (upd && upd.error ? react.createElement('span', { style: UI.meta }, upd.error) : null))
),
react.createElement('div', { style: UI.toolbar },
upd && upd.hasUpdate ? react.createElement('button', {
style: UI.btnRed,
onClick: function () {
if (typeof navigator !== 'undefined' && navigator.clipboard) navigator.clipboard.writeText(upd.tgzUrl).catch(function () {});
setCopiedKey('tgz'); setTimeout(function () { setCopiedKey(''); }, 1800);
}
}, copiedKey === 'tgz' ? t('copied') : t('copyTgz')) : null,
upd && upd.hasUpdate ? react.createElement('button', {
style: UI.btn,
onClick: function () {
if (typeof navigator !== 'undefined' && navigator.clipboard) navigator.clipboard.writeText(upd.cliCommand).catch(function () {});
setCopiedKey('cli'); setTimeout(function () { setCopiedKey(''); }, 1800);
}
}, copiedKey === 'cli' ? t('copied') : t('copyCli')) : null,
react.createElement('button', {
style: UI.btn,
disabled: updBusy,
onClick: function () { runUpdateCheck(true); }
}, updBusy ? t('checkingUpdate') : t('checkUpdateNow')),
react.createElement('button', {
style: UI.btn,
disabled: busy,
onClick: function () { updateConfig({ autoUpdateCheck: cfg.autoUpdateCheck === false }); }
}, cfg.autoUpdateCheck === false ? t('autoUpdateOff') : t('autoUpdateOn'))
)
)
);
}
function NetEaseStatsSection(props) {
try {
return NetEaseStatsSectionInner(props);
} catch (err) {
return react && typeof react.createElement === 'function'
? react.createElement('div', { style: { padding: '12px', fontSize: '13px', color: '#EC4141' } }, '网易云红 Token 统计渲染受限：' + String(err))
: null;
}
}
function mountTelemetryCapsule() {
if (typeof document === 'undefined' || !document.body) return function () {};
var root = document.createElement('div');
root.className = 'ncm-capsule-root';
root.setAttribute('data-plugin', PLUGIN_ID);
root.style.display = 'none';
var popover = document.createElement('div');
popover.className = 'ncm-capsule-popover';
popover.style.display = 'none';
var pill = document.createElement('button');
pill.type = 'button';
pill.className = 'ncm-capsule-pill';
pill.title = '网易云红 · Token 遥测胶囊（点击展开详情）';
root.appendChild(popover);
root.appendChild(pill);
document.body.appendChild(root);
var latestData = sharedPayload;
var open = false;
var disposed = false;
var lastPillSig = '';
var lastPopSig = '';
function ringSvg(percent) {
var p = Math.max(0, Math.min(100, percent));
var r = 6;
var c = 2 * Math.PI * r;
var offset = c - (p / 100) * c;
var color = p >= 85 ? '#EC4141' : p >= 60 ? '#F59E0B' : '#22A06B';
return '<svg width="16" height="16" viewBox="0 0 16 16" style="display:block;flex-shrink:0">' +
'<circle cx="8" cy="8" r="' + r + '" fill="none" stroke="rgba(128,128,128,0.22)" stroke-width="2.2"/>' +
'<circle cx="8" cy="8" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="2.2" ' +
'stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + offset.toFixed(2) + '" ' +
'stroke-linecap="round" transform="rotate(-90 8 8)"/>' +
'</svg>';
}
function escapeHtml(str) {
return String(str === null || str === void 0 ? '' : str)
.replace(/&/g, '&amp;')
.replace(/</g, '&lt;')
.replace(/>/g, '&gt;');
}
function render() {
if (disposed) return;
if (!latestData || latestData.enabled === false || (latestData.config && latestData.config.capsuleEnabled === false)) {
root.style.display = 'none';
return;
}
root.style.display = 'block';
var today = winById(latestData, 'today') || { totalTokens: 0, inputTokens: 0, outputTokens: 0, cacheReadTokens: 0, cacheHitPercent: 0, requests: 0 };
var active = latestData.activeSession;
var limit = (latestData.config && latestData.config.contextWindowLimit) || 128000;
var ctxTokens = active ? active.contextTokens : 0;
var ctxPct = limit > 0 ? Math.min(100, Math.round((ctxTokens / limit) * 100)) : 0;
var pillSig = ctxPct + '|' + today.totalTokens + '|' + today.cacheHitPercent;
if (pillSig !== lastPillSig) {
lastPillSig = pillSig;
pill.innerHTML =
ringSvg(ctxPct) +
'<span style="font-weight:600;color:#EC4141">' + ctxPct + '%</span>' +
'<span class="ncm-capsule-sep">|</span>' +
'<span>今日 ' + fmtTok(today.totalTokens) + '</span>' +
'<span class="ncm-capsule-sep">·</span>' +
'<span>缓存 ' + today.cacheHitPercent + '%</span>';
}
if (!open) {
popover.style.display = 'none';
return;
}
popover.style.display = 'block';
var modelLabel = active && active.model ? escapeHtml(active.model) : '待触发会话';
var popSig = pillSig + '|' + ctxTokens + '|' + limit + '|' + today.inputTokens + '|' + today.outputTokens + '|' + today.requests + '|' + modelLabel;
if (popSig === lastPopSig) return;
lastPopSig = popSig;
popover.innerHTML =
'<div class="ncm-pop-header">' +
'<span class="ncm-pop-title">♪ 网易云红 · Token 遥测</span>' +
'<span style="font-size:11px;opacity:0.75">' + modelLabel + '</span>' +
'</div>' +
'<div style="margin-bottom:8px;font-size:11.5px;display:flex;justify-content:space-between">' +
'<span>当前上下文占用</span>' +
'<strong style="font-variant-numeric:tabular-nums">' + fmtTok(ctxTokens) + ' / ' + fmtTok(limit) + ' (' + ctxPct + '%)</strong>' +
'</div>' +
'<div style="height:5px;border-radius:99px;background:rgba(128,128,128,0.16);overflow:hidden;margin-bottom:10px">' +
'<div style="height:100%;width:' + ctxPct + '%;background:' + (ctxPct >= 85 ? '#EC4141' : ctxPct >= 60 ? '#F59E0B' : '#22A06B') + ';transition:width 0.25s ease"></div>' +
'</div>' +
'<div class="ncm-pop-grid">' +
'<div class="ncm-pop-metric"><div class="ncm-pop-metric-label">今日总消耗</div><div class="ncm-pop-metric-val">' + fmtTok(today.totalTokens) + '</div></div>' +
'<div class="ncm-pop-metric"><div class="ncm-pop-metric-label">今日缓存命中率</div><div class="ncm-pop-metric-val" style="color:#22A06B">' + today.cacheHitPercent + '%</div></div>' +
'<div class="ncm-pop-metric"><div class="ncm-pop-metric-label">今日输入 / 输出</div><div class="ncm-pop-metric-val">' + fmtTok(today.inputTokens) + ' / ' + fmtTok(today.outputTokens) + '</div></div>' +
'<div class="ncm-pop-metric"><div class="ncm-pop-metric-label">今日请求数</div><div class="ncm-pop-metric-val">' + fmtInt(today.requests) + '</div></div>' +
'</div>' +
'<div class="ncm-pop-footer">' +
'<span>详细趋势请见「设置 → 网易云红」</span>' +
'<button type="button" class="ncm-pop-btn" data-ncm-refresh="1">刷新</button>' +
'</div>';
var refreshBtn = popover.querySelector('[data-ncm-refresh]');
if (refreshBtn) {
refreshBtn.onclick = function (e) {
e.stopPropagation();
pull(true);
};
}
}
function pull(force) {
if (disposed) return;
if (!force && typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
fetchStatsShared(Boolean(force))
.then(function (json) {
if (disposed || !json) return;
latestData = json;
render();
})
.catch(function () {});
}
var onPillClick = function (e) {
e.stopPropagation();
open = !open;
render();
};
var onDocClick = function (e) {
if (open && !root.contains(e.target)) {
open = false;
render();
}
};
var onConfigChanged = function () { pull(true); };
var onVisChange = function () {
if (typeof document !== 'undefined' && document.visibilityState === 'visible') pull(false);
};
pill.addEventListener('click', onPillClick);
document.addEventListener('click', onDocClick);
document.addEventListener('visibilitychange', onVisChange);
if (typeof window !== 'undefined') {
window.addEventListener('ncm-stats-config-changed', onConfigChanged);
}
if (latestData) render();
pull(false);
var timer = setInterval(function () { pull(false); }, 15000);
return function () {
disposed = true;
clearInterval(timer);
pill.removeEventListener('click', onPillClick);
document.removeEventListener('click', onDocClick);
document.removeEventListener('visibilitychange', onVisChange);
if (typeof window !== 'undefined') {
window.removeEventListener('ncm-stats-config-changed', onConfigChanged);
}
root.remove();
};
}
var inject = ['theme'];
function apply(ctx) {
ctx.effect(function () {
try {
return ctx.theme.overrideTokens('netease-red-skin', NCM_THEME_TOKENS);
} catch (_) {}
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
return function () {
tag.remove();
if (bar) bar.remove();
};
}, PLUGIN_ID + ': global css & top bar');
ctx.effect(function () {
var cleanup = null;
var cancelled = false;
var start = function () {
if (cancelled) return;
try { cleanup = mountTelemetryCapsule(); } catch (_) {}
};
var idleId = null;
if (typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function') {
idleId = window.requestIdleCallback(start, { timeout: 300 });
} else if (typeof setTimeout === 'function') {
idleId = setTimeout(start, 0);
} else {
start();
}
return function () {
cancelled = true;
if (idleId !== null) {
if (typeof window !== 'undefined' && typeof window.cancelIdleCallback === 'function') {
try { window.cancelIdleCallback(idleId); } catch (_) {}
}
if (typeof clearTimeout === 'function') {
try { clearTimeout(idleId); } catch (_) {}
}
}
if (typeof cleanup === 'function') cleanup();
};
}, PLUGIN_ID + ': telemetry capsule');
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
