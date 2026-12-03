window.__ModuleLoader__.load({id:"dsh-theme-netease-red",factory:(require)=>{var module={exports:{}};var exports=module.exports;Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});
var NCM_FONT_UI = "'Segoe UI Variable Text', 'Microsoft YaHei UI', 'Microsoft YaHei', 'PingFang SC', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif";
var NCM_FONT_CODE = "'Cascadia Mono', 'JetBrains Mono', 'Sarasa Mono Slab SC', Consolas, 'Microsoft YaHei UI', monospace";
function dual(light, dark) {
return { light: light, dark: dark };
}
var NCM_THEME_TOKENS = {
'--dsw-font-family': dual(NCM_FONT_UI, NCM_FONT_UI),
'--ds-font-family-code': dual(NCM_FONT_CODE, NCM_FONT_CODE),
'--dsw-alias-bg-base': dual('#F7F4F5', '#211F24'),
'--dsw-alias-bg-layer-1': dual('#F7F4F5', '#252329'),
'--dsw-alias-bg-layer-2': dual('#F1ECEE', '#2A272F'),
'--dsw-alias-bg-layer-3': dual('#EAE3E6', '#302D36'),
'--dsw-alias-bg-layer-4': dual('#E0D8DC', '#38343F'),
'--dsw-alias-bg-overlay': dual('#FCFBFB', '#2C2932'),
'--dsw-alias-bg-module-platform': dual('#F2EDEF', '#29262E'),
'--dsw-alias-bg-skeleton': dual('rgba(236, 65, 65, 0.06)', 'rgba(236, 65, 65, 0.10)'),
'--dsw-alias-bg-document-preview': dual('#F3EEF0', '#26232B'),
'--dsw-alias-card-fill': dual('#FCFBFB', '#2B2830'),
'--dsw-alias-card-fill-hover': dual('#F3EDEF', '#332F39'),
'--dsw-alias-card-tile-fill': dual('rgba(252, 251, 251, 0.92)', 'rgba(43, 40, 48, 0.86)'),
'--dsw-alias-border-l1': dual('#E5DDE0', '#38343E'),
'--dsw-alias-border-l2': dual('#D8CFD3', '#433E4A'),
'--dsw-alias-border-l3': dual('#C7BCC1', '#524C5A'),
'--dsw-alias-border-l4': dual('#B3A6AC', '#635C6C'),
'--dsw-alias-separator-primary': dual('#E2DADD', '#3A3640'),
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
'--dsw-alias-label-primary': dual('#221F21', '#E6E2E5'),
'--dsw-alias-label-secondary': dual('#3E383B', '#C2BCC2'),
'--dsw-alias-label-tertiary': dual('#5C5458', '#9E969E'),
'--dsw-alias-label-caption': dual('#736A6E', '#847C85'),
'--dsw-alias-label-dimmed': dual('#8B8185', '#7B727D'),
'--dsw-alias-label-primary-bluish': dual('#221F21', '#E6E2E5'),
'--dsw-alias-label-primary-dimmed': dual('#383235', '#CFC9CF'),
'--dsw-alias-menu-icon': dual('#474044', '#BEB7BF'),
'--dsw-alias-interactive-bg-hover': dual('rgba(236, 65, 65, 0.06)', 'rgba(255, 255, 255, 0.06)'),
'--dsw-alias-interactive-bg-active': dual('rgba(236, 65, 65, 0.12)', 'rgba(236, 65, 65, 0.18)'),
'--dsw-alias-interactive-bg-hover-accent': dual('rgba(236, 65, 65, 0.14)', 'rgba(236, 65, 65, 0.24)'),
'--dsw-alias-interactive-bg-hover-solid': dual('#FCEAEA', '#332226'),
'--dsw-alias-button-elevated-fill': dual('#FFFFFF', '#312E37'),
'--dsw-alias-button-floating-fill': dual('#FFFFFF', '#312E37'),
'--dsw-alias-button-floating-hover': dual('#FDF2F2', '#34262A'),
'--dsw-alias-button-ghost-active-fill': dual('#FBE7E7', 'rgba(236, 65, 65, 0.20)'),
'--dsw-alias-button-ghost-active-border': dual('#F3BABA', 'rgba(236, 65, 65, 0.42)'),
'--dsw-alias-button-contrast-fill': dual('#C20C0C', '#EC4141'),
'--dsw-alias-markdown-code-block': dual('#F2EDEF', '#1C1A20'),
'--dsw-alias-markdown-code-block-banner': dual('#E9E2E5', '#26232B'),
'--dsw-alias-markdown-inline-code': dual('#FDF0F0', 'rgba(236, 65, 65, 0.16)'),
'--dsw-alias-markdown-citation': dual('#FCE8E8', 'rgba(236, 65, 65, 0.22)'),
'--dsw-alias-markdown-tag': dual('#FCE8E8', 'rgba(236, 65, 65, 0.22)'),
'--dsw-alias-turn-trigger-bg': dual('#EFE9EB', '#2E2B34'),
'--dsw-alias-turn-trigger-bg-hover': dual('rgba(236, 65, 65, 0.08)', 'rgba(236, 65, 65, 0.16)'),
'--dsw-alias-scrollbar-bg-l1': dual('#D5CCD0', '#48434F'),
'--dsw-alias-scrollbar-bg-l2': dual('#D5CCD0', '#48434F'),
'--dsw-alias-scrollbar-hover-l1': dual('#EC4141', '#EC4141'),
'--dsw-alias-scrollbar-hover-l2': dual('#EC4141', '#EC4141'),
'--dsw-specific-sidebar-fill': dual('#EFEBEC', '#1C1A1F'),
'--dsw-specific-sidebar-nav-item-active': dual('#FCEAEA', 'rgba(236, 65, 65, 0.18)'),
'--dsw-specific-sidebar-nav-item-active-accent': dual('#FAD7D7', 'rgba(236, 65, 65, 0.26)'),
'--dsw-specific-sidebar-wash-top': dual('transparent', 'transparent'),
'--dsw-specific-sidebar-wash-top-clear': dual('transparent', 'transparent'),
'--dsw-specific-sidebar-wash-bottom': dual('transparent', 'transparent'),
'--dsw-specific-sidebar-wash-bottom-clear': dual('transparent', 'transparent'),
'--dsw-specific-sidebar-tint': dual('transparent', 'transparent'),
'--dsw-specific-sidebar-glass-fill': dual('#FCFBFB', '#27242C'),
'--dsw-specific-sidebar-glass-hover': dual('#FDF2F2', '#2B2024'),
'--dsw-specific-sidebar-glass-collapsed-fill': dual('transparent', 'transparent'),
'--dsw-specific-sidebar-glass-collapsed-hover': dual('rgba(236, 65, 65, 0.08)', 'rgba(236, 65, 65, 0.16)'),
'--dsw-specific-bubble': dual('#FCEEEF', '#32262B'),
'--dsw-specific-bubble-highlight': dual('#F8DCDF', '#432A30'),
'--dsw-specific-input-major': dual('#FCFBFB', '#2B2830'),
'--dsw-specific-selector': dual('#EFE9EB', '#332F39'),
'--dsw-specific-menu': dual('#FCFBFB', '#2C2932'),
'--dsw-menu-surface-fill': dual('#FCFBFB', '#2C2932'),
'--dsw-alias-menu-group-header-fill': dual('#FCFBFB', '#2C2932'),
'--dsw-alias-settings-card-fill': dual('#FCFBFB', '#2B2830'),
'--dsw-alias-settings-card-stroke': dual('#DBD2D6', '#423D49'),
'--ncm-composer-bg': dual('#FCFBFB', '#2B2830'),
'--ncm-composer-border': dual('#D4CACE', '#443F4C'),
'--ncm-composer-bezel': dual('#EAE3E6', '#1D1B21'),
'--ncm-composer-bezel-edge': dual('rgba(0, 0, 0, 0.045)', 'rgba(255, 255, 255, 0.07)'),
'--ncm-composer-highlight': dual('#FFFFFF', 'rgba(255, 255, 255, 0.04)'),
'--ncm-gold': dual('#B87014', '#E5A93C'),
'--ncm-gold-soft': dual('rgba(184, 112, 20, 0.13)', 'rgba(229, 169, 60, 0.16)'),
'--ncm-gold-border': dual('rgba(184, 112, 20, 0.36)', 'rgba(229, 169, 60, 0.38)'),
'--ncm-chart-cache': dual('#E03A3A', '#EC4141'),
'--ncm-chart-uncached': dual('#8B1A2B', '#FF8FA3'),
'--ncm-chart-output': dual('#B56A10', '#E5A93C'),
'--ncm-hm-1': dual('#FDE0E0', '#4A2A32'),
'--ncm-hm-2': dual('#F9B4B4', '#59262E'),
'--ncm-hm-3': dual('#F27D7D', '#822933'),
'--ncm-hm-4': dual('#EC4141', '#B52B34'),
'--ncm-hm-5': dual('#C4202B', '#E04343'),
'--ncm-hm-6': dual('#8F1226', '#FF6B6B'),
'--ncm-hm-7': dual('#5C091B', '#FF8FA3')
};
function ncmCssClass(localName) {
return ':is([class$="_' + localName + '"], [class*="_' + localName + ' "], [class*="_' + localName + '_"])';
}
function buildNcmForcedThemeCss(mode) {
var keys = Object.keys(NCM_THEME_TOKENS);
var lines = [
'  color-scheme: ' + mode + ';',
'  --dsw-alias-bg-canvas: ' + (mode === 'dark' ? '#211F24' : '#F7F4F5') + ' !important;'
];
for (var i = 0; i < keys.length; i++) {
var k = keys[i];
var tok = NCM_THEME_TOKENS[k];
if (tok && tok[mode]) lines.push('  ' + k + ': ' + tok[mode] + ' !important;');
}
return 'html[data-ncm-theme="' + mode + '"] body,\nhtml[data-ncm-theme="' + mode + '"] #root {\n' + lines.join('\n') + '\n}';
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
'[data-row-key^="session:"][aria-selected="true"],',
'[data-row-key^="session:"][data-active="true"],',
ncmCssClass('sessionRow') + '[aria-selected="true"],',
ncmCssClass('panelRow') + '[aria-current="page"] {',
'  color: var(--ncm-red);',
'  font-weight: 600;',
'  box-shadow: inset 3px 0 0 var(--ncm-red);',
'}',
'[data-composer-card]:not(' + ncmCssClass('cardWorkspaceTrigger') + ') {',
'  letter-spacing: normal;',
'  background-color: var(--ncm-composer-bg) !important;',
'  border: 1px solid var(--ncm-composer-border) !important;',
'  border-radius: 16px;',
'  box-shadow: 0 0 0 2.5px var(--ncm-composer-bezel), 0 0 0 3.5px var(--ncm-composer-bezel-edge), inset 0 1px 0 var(--ncm-composer-highlight), 0 2px 10px rgba(0, 0, 0, 0.04) !important;',
'  transition: box-shadow 0.18s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.18s ease, background-color 0.18s ease;',
'}',
'[data-composer-card] ' + ncmCssClass('input') + ' { min-height: 52px; background-color: transparent !important; }',
'[data-composer-card]:not(' + ncmCssClass('cardWorkspaceTrigger') + '):focus-within {',
'  border-color: rgba(236, 65, 65, 0.55) !important;',
'  box-shadow: 0 0 0 2.5px rgba(236, 65, 65, 0.10), 0 0 0 3.5px rgba(236, 65, 65, 0.20), inset 0 1px 0 var(--ncm-composer-highlight), 0 4px 14px rgba(236, 65, 65, 0.10) !important;',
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
'@keyframes ncm-playing-pulse { 0%, 100% { box-shadow: inset 3px 0 0 rgba(236, 65, 65, 0.45); } 50% { box-shadow: inset 3px 0 0 #EC4141; } }',
'html[data-ncm-streaming="1"] .ncm-vinyl-spin { animation-duration: 2.4s; }',
'[data-ncm-play-btn="play"], [data-ncm-play-btn="stop"] {',
'  background-repeat: no-repeat !important;',
'  background-position: center !important;',
'  background-size: 16px 16px !important;',
'}',
'[data-ncm-play-btn="play"] { background-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cpolygon%20points%3D%228%2C5.5%2019.5%2C12%208%2C18.5%22%20fill%3D%22%23FFFFFF%22%20stroke%3D%22%23FFFFFF%22%20stroke-width%3D%221.2%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E") !important; }',
'[data-ncm-play-btn="stop"] { background-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%226.5%22%20y%3D%226%22%20width%3D%223.8%22%20height%3D%2212%22%20rx%3D%221.2%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Crect%20x%3D%2213.7%22%20y%3D%226%22%20width%3D%223.8%22%20height%3D%2212%22%20rx%3D%221.2%22%20fill%3D%22%23FFFFFF%22%2F%3E%3C%2Fsvg%3E") !important; }',
'[data-ncm-play-btn="play"] svg, [data-ncm-play-btn="stop"] svg { opacity: 0 !important; }',
'[data-ncm-thinking-hdr="1"] {',
'  border-left: 2px solid rgba(236, 65, 65, 0.52) !important;',
'  padding-left: 8px !important;',
'}',
'@keyframes ncm-spectrum-bar { 0%, 100% { transform: scaleY(0.18); opacity: 0.55; } 50% { transform: scaleY(1); opacity: 1; } }',
'.ncm-eq-dock {',
'  position: fixed;',
'  z-index: 45;',
'  height: 26px;',
'  display: none;',
'  align-items: flex-end;',
'  justify-content: center;',
'  gap: 3.5px;',
'  padding: 0 12px;',
'  box-sizing: border-box;',
'  pointer-events: none;',
'  overflow: hidden;',
'  contain: layout style paint;',
'  transition: top 0.16s ease, opacity 0.16s ease;',
'}',
'html[data-ncm-streaming="1"] .ncm-eq-dock {',
'  display: flex;',
'}',
'.ncm-eq-col {',
'  flex: 0 0 5px;',
'  width: 5px;',
'  height: var(--ncm-eq-h, 100%);',
'  border-radius: 999px 999px 2px 2px;',
'  background: linear-gradient(180deg, #FF7878 0%, #EC4141 62%, #C20C0C 100%);',
'  transform-origin: bottom center;',
'  transform: scaleY(0.22);',
'}',
'html[data-ncm-streaming="1"] .ncm-eq-col {',
'  will-change: transform;',
'  animation: ncm-spectrum-bar var(--ncm-eq-dur, 0.9s) ease-in-out var(--ncm-eq-del, 0s) infinite;',
'}',
'@keyframes ncm-mini-bounce { 0%, 100% { transform: scaleY(0.28); opacity: 0.65; } 50% { transform: scaleY(1); opacity: 1; } }',
'@keyframes ncm-settle-ring { 0% { box-shadow: 0 0 0 0 rgba(236, 65, 65, 0.45); transform: scale(1.07); } 100% { box-shadow: 0 0 0 11px rgba(236, 65, 65, 0); transform: scale(1); } }',
'[data-ncm-now-playing="1"] {',
'  position: relative;',
'  animation: ncm-playing-pulse 1.6s ease-in-out infinite;',
'  padding-right: 26px !important;',
'}',
'.ncm-mini-eq {',
'  position: absolute;',
'  right: 8px;',
'  top: 50%;',
'  transform: translateY(-50%);',
'  display: inline-flex;',
'  align-items: flex-end;',
'  gap: 2px;',
'  height: 11px;',
'  pointer-events: none;',
'}',
'.ncm-mini-eq span {',
'  width: 2px;',
'  height: 100%;',
'  border-radius: 99px;',
'  background: #EC4141;',
'  transform-origin: bottom center;',
'  animation: ncm-mini-bounce 0.78s ease-in-out infinite;',
'}',
'.ncm-mini-eq span:nth-child(2) { animation-delay: 0.18s; }',
'.ncm-mini-eq span:nth-child(3) { animation-delay: 0.36s; }',
'[data-ncm-play-btn].ncm-settle-pulse { animation: ncm-settle-ring 0.36s cubic-bezier(0.22, 1, 0.36, 1); }',
'[data-ncm-track-hdr="1"] {',
'  border-top: 2px solid rgba(236, 65, 65, 0.42) !important;',
'  background-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2012%2012%22%3E%3Ccircle%20cx%3D%226%22%20cy%3D%226%22%20r%3D%224.5%22%20fill%3D%22%231D1D22%22%20stroke%3D%22%23EC4141%22%20stroke-width%3D%221.2%22%2F%3E%3Ccircle%20cx%3D%226%22%20cy%3D%226%22%20r%3D%221.7%22%20fill%3D%22%23EC4141%22%2F%3E%3C%2Fsvg%3E") !important;',
'  background-repeat: no-repeat !important;',
'  background-position: 10px center !important;',
'  background-size: 11px 11px !important;',
'  padding-left: 26px !important;',
'}',
'@keyframes ncm-tool-pulse { 0%, 100% { border-left-color: rgba(236, 65, 65, 0.35); } 50% { border-left-color: #EC4141; } }',
'@keyframes ncm-heart-pop { 0% { transform: scale(1); } 45% { transform: scale(1.24); } 100% { transform: scale(1); } }',
'[class*="_toolCall"], [class*="_toolCard"], [data-tool-call] {',
'  border-left: 2px solid rgba(236, 65, 65, 0.38) !important;',
'}',
'[class*="_toolCall"][class*="_running"], [class*="_toolCard"][class*="_running"], [data-tool-call][data-status="running"] {',
'  animation: ncm-tool-pulse 1.5s ease-in-out infinite;',
'}',
'[class*="_markdown"] blockquote, .markdown-body blockquote {',
'  border-left: 3px solid #EC4141 !important;',
'  background-color: rgba(236, 65, 65, 0.04) !important;',
'  background-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cpath%20d%3D%22M9%2018V5l12-2v13%22%20fill%3D%22none%22%20stroke%3D%22rgba(236%2C65%2C65%2C0.22)%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ccircle%20cx%3D%226%22%20cy%3D%2218%22%20r%3D%222.8%22%20fill%3D%22rgba(236%2C65%2C65%2C0.22)%22%2F%3E%3Ccircle%20cx%3D%2218%22%20cy%3D%2216%22%20r%3D%222.8%22%20fill%3D%22rgba(236%2C65%2C65%2C0.22)%22%2F%3E%3C%2Fsvg%3E") !important;',
'  background-repeat: no-repeat !important;',
'  background-position: calc(100% - 10px) 8px !important;',
'  background-size: 18px 18px !important;',
'  border-radius: 0 8px 8px 0;',
'  padding: 8px 34px 8px 12px;',
'}',
'button[aria-label*="新建" i], button[aria-label*="new chat" i], button[aria-label*="new session" i] {',
'  transition: box-shadow 0.16s ease, transform 0.12s ease, color 0.15s ease;',
'}',
'button[aria-label*="新建" i]:hover, button[aria-label*="new chat" i]:hover, button[aria-label*="new session" i]:hover {',
'  box-shadow: 0 0 0 2px rgba(236, 65, 65, 0.22);',
'  color: #EC4141;',
'}',
'button[aria-label*="新建" i]:active, button[aria-label*="new chat" i]:active, button[aria-label*="new session" i]:active {',
'  transform: scale(0.95);',
'}',
'[data-composer-card] button[aria-haspopup], [data-composer-card] ' + ncmCssClass('selectorButton') + ' {',
'  border-radius: 7px;',
'  transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;',
'}',
'[data-composer-card] button[aria-haspopup]:hover, [data-composer-card] button[aria-haspopup][aria-expanded="true"],',
'[data-composer-card] ' + ncmCssClass('selectorButton') + ':hover {',
'  border-color: rgba(236, 65, 65, 0.45) !important;',
'  background-color: rgba(236, 65, 65, 0.08) !important;',
'  color: #EC4141 !important;',
'}',
'button[aria-label*="赞" i]:hover, button[aria-label*="like" i]:hover, button[aria-label*="thumbs up" i]:hover,',
'button[aria-label*="赞" i][aria-pressed="true"], button[aria-label*="like" i][aria-pressed="true"] {',
'  color: #EC4141 !important;',
'}',
'button[aria-label*="赞" i]:active, button[aria-label*="like" i]:active, button[aria-label*="thumbs up" i]:active {',
'  animation: ncm-heart-pop 0.28s ease;',
'}',
'@media (prefers-reduced-motion: reduce) { .ncm-vinyl-spin, .ncm-eq-bar, .ncm-eq-col, .ncm-mini-eq span, .ncm-settle-pulse, .ncm-capsule-popover, [data-ncm-now-playing="1"], [data-composer-card], [class*="_toolCall"], [class*="_toolCard"], [data-tool-call], button[aria-label*="赞" i], button[aria-label*="like" i] { animation: none !important; } }',
'.ncm-playhead-bar { position: relative; overflow: visible; }',
'.ncm-playhead-dot { position: absolute; top: 50%; right: -4px; width: 9px; height: 9px; border-radius: 50%; background: #FFFFFF; border: 2px solid #EC4141; transform: translateY(-50%); box-shadow: 0 0 6px rgba(236, 65, 65, 0.55); }',
'html[data-ncm-hide-st-strip="1"] .st-strip { display: none; }',
'html[data-ncm-hide-official-ctx="1"] [data-ncm-official-ctx="1"],',
'html[data-ncm-hide-official-ctx="1"] [data-composer-seat] button[aria-label*="上下文"],',
'html[data-ncm-hide-official-ctx="1"] [data-composer-seat] button[aria-label*="context" i] { display: none !important; }',
'[data-ncm-ws-icon="open"], [data-ncm-ws-icon="closed"] {',
'  background-repeat: no-repeat !important;',
'  background-position: center !important;',
'  background-size: 16px 16px !important;',
'  transition: background-image 0.15s ease;',
'}',
'[data-ncm-ws-icon="open"] { background-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%2210.5%22%20fill%3D%22%231D1D22%22%20stroke%3D%22%23EC4141%22%20stroke-width%3D%221.4%22%2F%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%227.4%22%20fill%3D%22none%22%20stroke%3D%22rgba(255%2C255%2C255%2C0.24)%22%20stroke-width%3D%220.9%22%20stroke-dasharray%3D%225%203.5%22%2F%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%224.5%22%20fill%3D%22%23EC4141%22%2F%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%221.5%22%20fill%3D%22%23FFFFFF%22%2F%3E%3C%2Fsvg%3E") !important; }',
'[data-ncm-ws-icon="closed"] { background-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cdefs%3E%3CclipPath%20id%3D%22c%22%3E%3Crect%20x%3D%222%22%20y%3D%221%22%20width%3D%2220%22%20height%3D%229.5%22%2F%3E%3C%2FclipPath%3E%3C%2Fdefs%3E%3Cg%20clip-path%3D%22url(%23c)%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2210.5%22%20r%3D%228.2%22%20fill%3D%22%231B1B21%22%20stroke%3D%22%23EC4141%22%20stroke-width%3D%221%22%2F%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2210.5%22%20r%3D%225.5%22%20fill%3D%22none%22%20stroke%3D%22rgba(255%2C255%2C255%2C0.22)%22%20stroke-width%3D%220.6%22%20stroke-dasharray%3D%223%202%22%2F%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2210.5%22%20r%3D%223%22%20fill%3D%22%23EC4141%22%2F%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2210.5%22%20r%3D%221%22%20fill%3D%22%23FFFFFF%22%2F%3E%3C%2Fg%3E%3Cpath%20d%3D%22M3.6%2010.2%20L9.4%2010.2%20C10%2011.6%2014%2011.6%2014.6%2010.2%20L20.4%2010.2%20L19.8%2021.8%20C19.7%2022.5%2019.2%2023%2018.5%2023%20L5.5%2023%20C4.8%2023%204.3%2022.5%204.2%2021.8%20Z%22%20fill%3D%22%23D4A673%22%20stroke%3D%22%239A6B3C%22%20stroke-width%3D%220.9%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M5%2013.5%20L10%2015.8%20L7.2%2021%22%20fill%3D%22none%22%20stroke%3D%22rgba(255%2C244%2C226%2C0.4)%22%20stroke-width%3D%220.7%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M19%2013%20L14.5%2017%20L17.8%2021.5%22%20fill%3D%22none%22%20stroke%3D%22rgba(120%2C78%2C38%2C0.35)%22%20stroke-width%3D%220.7%22%20stroke-linecap%3D%22round%22%2F%3E%3Crect%20x%3D%227.8%22%20y%3D%2214.5%22%20width%3D%228.4%22%20height%3D%224.8%22%20rx%3D%221%22%20fill%3D%22%23EC4141%22%2F%3E%3Crect%20x%3D%229.3%22%20y%3D%2216%22%20width%3D%225.4%22%20height%3D%220.9%22%20rx%3D%220.45%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Crect%20x%3D%2210.2%22%20y%3D%2217.6%22%20width%3D%223.6%22%20height%3D%220.7%22%20rx%3D%220.35%22%20fill%3D%22rgba(255%2C255%2C255%2C0.75)%22%2F%3E%3C%2Fsvg%3E") !important; }',
'[data-ncm-ws-icon="open"] svg, [data-ncm-ws-icon="closed"] svg { opacity: 0 !important; }',
'.ncm-dock-wrap {',
'  position: relative;',
'  display: inline-flex;',
'  align-items: center;',
'  justify-content: center;',
'  width: 520px;',
'  max-width: min(100%, calc(100vw - 24px));',
'  box-sizing: border-box;',
'  font-family: var(--dsw-font-family);',
'  user-select: none;',
'}',
'.ncm-capsule-pill {',
'  display: inline-flex;',
'  align-items: center;',
'  justify-content: center;',
'  gap: 7px;',
'  width: 100%;',
'  max-width: 100%;',
'  box-sizing: border-box;',
'  overflow: hidden;',
'  height: 26px;',
'  margin-top: -1px;',
'  padding: 0 14px;',
'  border-radius: 0 0 14px 14px;',
'  border: 1px solid var(--ncm-composer-border, #DDDDE0);',
'  border-top-color: transparent;',
'  background: var(--ncm-composer-bg, #FAFAFB);',
'  box-shadow: 0 1px 0 2.5px var(--ncm-composer-bezel, #EFEFF2), 0 2px 0 3.5px var(--ncm-composer-bezel-edge, rgba(0, 0, 0, 0.045)), 0 3px 10px rgba(0, 0, 0, 0.04);',
'  color: var(--dsw-alias-label-secondary, #434343);',
'  font-size: 11.5px;',
'  line-height: 1;',
'  font-variant-numeric: tabular-nums;',
'  cursor: pointer;',
'  white-space: nowrap;',
'  transition: border-color 0.18s ease, background-color 0.18s ease, color 0.18s ease, box-shadow 0.18s cubic-bezier(0.4, 0, 0.2, 1);',
'}',
'[data-composer-seat]:has([data-composer-card]:focus-within) .ncm-capsule-pill {',
'  border-color: rgba(236, 65, 65, 0.55) !important;',
'  border-top-color: transparent !important;',
'  box-shadow: 0 1px 0 2.5px rgba(236, 65, 65, 0.10), 0 2px 0 3.5px rgba(236, 65, 65, 0.20), 0 4px 14px rgba(236, 65, 65, 0.08) !important;',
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
'  right: 0;',
'  bottom: calc(100% + 8px);',
'  z-index: 60;',
'  width: 100%;',
'  max-width: 100%;',
'  box-sizing: border-box;',
'  border-radius: 12px;',
'  border: 1px solid rgba(236, 65, 65, 0.28);',
'  background: var(--dsw-alias-bg-overlay, #FFFFFF);',
'  color: var(--dsw-alias-label-primary, #262626);',
'  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.16);',
'  padding: 13px 15px;',
'  font-size: 12px;',
'  line-height: 1.5;',
'  animation: ncm-pop-in 0.16s cubic-bezier(0.16, 1, 0.3, 1) both;',
'}',
buildNcmForcedThemeCss('light'),
'html[data-ncm-theme="light"] body { background-color: #F7F4F5 !important; color: #221F21 !important; }',
'html[data-ncm-theme="light"] [data-composer-card] { background-color: #FCFBFB !important; border-color: #D4CACE !important; color: #221F21 !important; box-shadow: 0 0 0 2.5px #EAE3E6, 0 0 0 3.5px rgba(0, 0, 0, 0.045), inset 0 1px 0 #FFFFFF, 0 2px 10px rgba(0, 0, 0, 0.04) !important; }',
'html[data-ncm-theme="light"] [data-composer-card] textarea, html[data-ncm-theme="light"] [data-composer-card] input, html[data-ncm-theme="light"] [data-composer-card] [contenteditable] { color: #221F21 !important; caret-color: #EC4141 !important; }',
'html[data-ncm-theme="light"] .ncm-capsule-pill { background-color: #FCFBFB !important; border-color: #D8CFD3 !important; color: #3E383B !important; box-shadow: 0 1px 0 2.5px #EAE3E6, 0 2px 0 3.5px rgba(0, 0, 0, 0.045), 0 3px 10px rgba(0, 0, 0, 0.04) !important; }',
'html[data-ncm-theme="light"] .ncm-capsule-pill:hover { background-color: #FCEAEA !important; color: #221F21 !important; }',
'html[data-ncm-theme="light"] .ncm-capsule-popover { background: #FCFBFB !important; color: #221F21 !important; border-color: rgba(236, 65, 65, 0.28) !important; box-shadow: 0 12px 32px rgba(0, 0, 0, 0.14) !important; }',
'html[data-ncm-theme="dark"] {',
'  color-scheme: dark;',
'  --dsw-alias-bg-canvas: #211F24;',
'}',
buildNcmForcedThemeCss('dark'),
'html[data-ncm-theme="dark"] body { background-color: #211F24 !important; color: #E6E2E5 !important; }',
'html[data-ncm-theme="dark"] [data-composer-card] { background-color: #2B2830 !important; border-color: #443F4C !important; color: #E6E2E5 !important; box-shadow: 0 0 0 2.5px #1D1B21, 0 0 0 3.5px rgba(255, 255, 255, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 2px 10px rgba(0, 0, 0, 0.36) !important; }',
'html[data-ncm-theme="dark"] [data-composer-card] textarea, html[data-ncm-theme="dark"] [data-composer-card] input, html[data-ncm-theme="dark"] [data-composer-card] [contenteditable] { color: #E6E2E5 !important; caret-color: #EC4141 !important; }',
'html[data-ncm-theme="dark"] [data-composer-card] textarea::placeholder, html[data-ncm-theme="dark"] [data-composer-card] input::placeholder { color: #8E8E9A !important; }',
'html[data-ncm-theme="dark"] .ncm-capsule-pill { background-color: #2B2830 !important; border-color: #443F4C !important; color: #CFC9CF !important; box-shadow: 0 1px 0 2.5px #1D1B21, 0 2px 0 3.5px rgba(255, 255, 255, 0.07), 0 3px 10px rgba(0, 0, 0, 0.36) !important; }',
'html[data-ncm-theme="dark"] .ncm-capsule-pill:hover { background-color: rgba(236, 65, 65, 0.18) !important; color: #FFFFFF !important; }',
'@keyframes ncm-tip-in { from { opacity: 0; transform: translateY(5px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }',
'@keyframes ncm-arrow-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2.5px); } }',
'@keyframes ncm-peak-glow { 0%, 100% { box-shadow: 0 0 0 0 rgba(236, 65, 65, 0.18); } 50% { box-shadow: 0 0 10px 1px rgba(236, 65, 65, 0.38); } }',
'.ncm-hover-tip { animation: ncm-tip-in 0.15s cubic-bezier(0.16, 1, 0.3, 1) both; }',
'.ncm-kpi-card { transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.18s ease, box-shadow 0.18s ease; }',
'.ncm-kpi-card:hover { transform: translateY(-2px); border-color: rgba(236, 65, 65, 0.36) !important; box-shadow: 0 6px 18px rgba(236, 65, 65, 0.08); }',
'.ncm-model-row { transition: background-color 0.15s ease, transform 0.15s cubic-bezier(0.22, 1, 0.36, 1); }',
'.ncm-model-row:hover { transform: translateX(2px); }',
'.ncm-btn-interactive { transition: transform 0.12s ease, border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease; }',
'.ncm-btn-interactive:hover { border-color: rgba(236, 65, 65, 0.42) !important; }',
'.ncm-btn-interactive:active { transform: scale(0.96); }',
'.ncm-update-arrow-hot svg { animation: ncm-arrow-bob 1.5s ease-in-out infinite; }',
'.ncm-peak-bar { animation: ncm-peak-glow 2.4s ease-in-out infinite; }',
'@media (prefers-reduced-motion: reduce) { .ncm-hover-tip, .ncm-update-arrow-hot svg, .ncm-peak-bar { animation: none !important; } .ncm-kpi-card:hover, .ncm-model-row:hover, .ncm-btn-interactive:active { transform: none !important; } }',
'html[data-ncm-theme="dark"] .ncm-capsule-popover { background: #2C2932 !important; color: #E6E2E5 !important; border-color: rgba(236, 65, 65, 0.42) !important; box-shadow: 0 14px 36px rgba(0, 0, 0, 0.48) !important; }'
].join('\n');
var _rawReact = require('react');
var react = (_rawReact && typeof _rawReact.createElement === 'function')
? _rawReact
: ((_rawReact && _rawReact.default) || _rawReact);
var PLUGIN_ID = 'dsh-theme-netease-red';
var NS = 'netease-red-theme';
var STORAGE_KEY = 'ncm_red_stats_cache_v3';
var PLUGIN_VERSION = '1.0.0';
var DEFAULT_CONFIG = {
statsEnabled: true,
capsuleEnabled: true,
autoUpdateCheck: true,
mergeSaveTokenPill: true,
soundEnabled: false,
appearance: 'auto',
statsRefreshSec: 180
};
var LOCALE_ZH = {
nav: '律动统计',
title: '律动统计',
desc: '基于近半年 / 一年本机 DSH 日志生成的云村律动报告（默认主指标：加权等效，点击日历与曲目可联动点播筛选）',
refresh: '刷新',
refreshing: '刷新中…',
refreshed: '已刷新',
hideCapsule: '全合一胶囊：开',
showCapsule: '全合一胶囊：关',
enableStats: '启用统计',
disableStats: '停用统计',
exportCsv: '导出 CSV',
exportDiag: '导出日志',
loading: '正在归因本地会话日志…',
error: '统计加载失败',
disabledMsg: 'Token 统计已暂停（网易云红主题仍正常生效）。点击右上角「启用统计」可随时恢复。',
mWeighted: '加权律动',
mTotal: '总音符',
mNet: '新谱音符',
mCalls: '演奏次数',
wToday: '今日',
w7d: '7天',
w30d: '30天',
w90d: '90天',
wHalfYear: '半年',
wYear: '一年',
wAll: '全部',
filterPrefix: '当前点播筛选：',
filterEmpty: '可框选窗口内日期区间，或点击下方日历与曲目行联动过滤',
clearFilter: '清除筛选',
chipDate: '日期 {v} ×',
chipRange: '区间 {s} ~ {e} ×',
chipModel: '曲目 {v} ×',
rangeLabel: '日期区间',
rangeTo: '至',
dateStartPh: '起始日期',
dateEndPh: '结束日期',
dateClear: '清除',
dateToday: '今天',
rangeLimitHint: '可选 {min} ~ {max}',
tabTrend15: '15日音浪',
waveScrollHint: '左右滑动看更早音浪',
metaBadgeTpl: '{attributed}/{scanned} 专辑 · {requests} 次演奏 · {ms}ms',
kpiMainWeighted: '加权等效律动（主指标）',
kpiMainTotal: '总音符消耗',
kpiMainNet: '新谱音符（新谱+输出）',
kpiMainCalls: '曲目演奏次数',
kpiMainSub: '新谱 {unc} · 复用 {cr} · 输出 {out}',
kpiHitRate: '平均旋律复用率',
kpiHitSubIn: '总乐谱 {n}',
kpiHitSubReas: ' · 编曲思考 {n}',
kpiActive: '创作天数 & 单日峰值',
kpiDaysVal: '{n} 天',
kpiPeakSub: '单日高峰 {date} ({val})',
kpiScope: '专辑收录范围',
kpiMainAlbumVal: '{n} 主专辑',
kpiScopeSub: '共 {total} 张专辑 · 含 {sub} 支伴奏子 Agent',
secDaily: '每日律动日历',
secDailyHint: '悬停查看单日创作记录，点击任意日期格子可联动过滤下方曲目',
tabGrid: '律动热力图',
tabTrend: '近14日音浪',
monthNames: '1月,2月,3月,4月,5月,6月,7月,8月,9月,10月,11月,12月',
wdMon: '一',
wdWed: '三',
wdFri: '五',
wdSun: '日',
hmHover: '{date} · {val}（{req} 次演奏）',
hmSummary: '当前连续创作：{streak} 天   ·   窗口内日均律动：{avg}/日',
hmLess: '少',
hmMore: '多',
hmScrollHint: '左右滑动看更早日历',
hmStatActive: '窗口活跃天数',
hmStatPeak: '区间单日峰值',
hmStatAvg: '活跃日均值',
hmTierTitle: '7 档强度分布（点击高亮左侧）',
trendLegend: '旋律复用（云村红） · 新谱输入（深绯红） · 演奏输出（暖琥珀）',
legendCache: '旋律复用',
legendUncached: '新谱输入',
legendOutput: '演奏输出',
secModel: '按曲目统计',
secModelHint: '演奏次数 / 复用率 / 消耗量 / 占比 / 唱片公司（点击行可联动筛选 · 悬停查看构成）',
tabModels: '具体曲目',
tabProviders: '唱片公司',
modelPlays: '{n}次演奏',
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
popTurnsCalls: '{turns} 轮 / {calls} 步',
popAvgCache: '全轮次平均缓存',
pillCache: '缓存',
pillSaved: '省',
pillWaiting: '等待首次用量',
pillTitle: '全合一实时遥测（悬停查看本轮与会话 Token 明细，点击固定）',
pillTurnsSteps: '{turns}轮 {steps}步',
pillAvgSpeed: '均 {v} tok/s',
popTokenUsage: 'Token 用量',
popCacheHit: '缓存命中',
popUncachedIn: '未缓存输入',
popCacheRead: '缓存读取',
popOutputTok: '输出',
popSessionAvgSpeed: '均速 {v}',
streakBadge: '连续创作 {n} 天 ♪',
updateHintBanner: '♪ 发现新版本 v{ver} — 请前往左侧「插件 → dsh-theme-netease-red」详情页查看并更新',
cfgStatsLabel: '启用律动统计与实时遥测',
cfgStatsDesc: '关闭后仅保留网易云红主题皮肤，暂停会话日志归因与底栏胶囊',
cfgPillLabel: '全合一底栏胶囊（自动收纳官方胶囊与 Token Saver）',
cfgPillDesc: '开启时单条显示全部指标并收起官方 3 枚胶囊与 Token Saver；关闭时全部恢复',
cfgUpdLabel: '自动检测新版本提示',
cfgUpdDesc: '在律动统计页顶部提示 GitHub 新版本，具体更新请在下方「版本」区操作',
cfgDiagLabel: '导出本地诊断日志',
cfgDiagDesc: '仅含缓存计数与错误日志，不含任何对话内容',
glossaryTitle: '云村律动术语对照',
glossaryBtnTitle: '悬停查看音乐名词与原始技术指标对照',
glossary1K: '加权律动',
glossary1V: '加权等效 Token（新入×1 + 缓读×0.1 + 缓写×1.25 + 输出×4）',
glossary2K: '总音符 / 新谱音符',
glossary2V: '总消耗 Tokens / 净新消耗（未缓存输入 + 输出）',
glossary3K: '演奏次数',
glossary3V: '模型 API 调用次数',
glossary4K: '平均旋律复用率',
glossary4V: '平均 Prompt 缓存命中率',
glossary5K: '曲目 / 唱片公司',
glossary5V: '具体模型 / 模型服务提供商',
glossary6K: '主专辑 / 伴奏子 Agent',
glossary6V: '主会话 / 子代理会话',
glossary7K: '音质 / 启用乐队',
glossary7V: '推理思考等级 / 启用智能体团队协作',
gearBtnTitle: '前往插件设置页（配置胶囊与版本更新）',
cfgUpdateRowLabel: '版本检测与快捷更新',
cfgDownloadTgz: '下载最新 .tgz',
exportReportCard: '生成黑胶报告卡',
secHourly: '24 小时昼夜律动',
secHourlyHint: '按本地小时统计当前筛选范围内的创作音符与演奏次数，标出黄金主歌时段与深夜档（悬停查看时段明细）',
hourlyTooltip: '{h}:00 · {tok} tok · {req} 次演奏',
kpiFormulaTitle: '主指标统计口径说明',
kpiFormulaWeighted: '新谱 × 1 + 复用 × 0.1 + 输出 × 4',
kpiFormulaTotal: '未缓存新谱 + 缓存复用 + 缓存写入 + 输出',
kpiFormulaNet: '未缓存新谱 + 输出（不含缓存复用）',
kpiFormulaCalls: '当前时间窗与筛选条件下的模型调用总次数',
kpiFormulaDesc: '所有数值均严格跟随上方时间窗、日期点播与曲目筛选实时重算，不主动请求外部计费接口。',
kpiHitFormulaTitle: '旋律复用率（缓存命中率）说明',
kpiHitFormulaEq: '缓存复用 ÷ (未缓存新谱 + 缓存复用 + 缓存写入)',
kpiHitFormulaDesc: '比例越高说明上下文前缀复用越充分，单轮推理开销越低。',
hoverBreakdownSub: '新谱 {unc} · 复用 {cr} · 输出 {out}',
hoverSharePlays: '占比 {share}% · {req} 次演奏',
kpiActiveTipTitle: '创作天数与单日峰值解读',
kpiActiveTipEq: '窗口日均 {avg} · 连续创作 {streak} 天',
kpiActiveTipDesc: '统计当前筛选范围内有真实模型调用的自然日天数，峰值按当前所选指标取最高单日。',
kpiScopeTipTitle: '专辑收录与子 Agent 归因说明',
kpiScopeTipEq: '主专辑 {main} · 伴奏子 Agent {sub}（共 {total}）',
kpiScopeTipDesc: '自动将后台子 Agent 消耗归因计入统计，并严格跟随当前时间窗、日期与曲目筛选去重计数。',
peakHourBadge: '黄金主歌时段 {h}:00',
nightShareBadge: '深夜档 (22-04时) 占比 {p}%',
cfgAppearanceLabel: '外观主题',
cfgAppearanceDesc: '在经典云村红白与黑胶暗夜皮肤之间切换，或跟随系统深浅色',
cfgRefreshLabel: '统计自动刷新间隔',
cfgRefreshDesc: '控制律动统计页的定时轮询频率，设为「手动」时仅点击刷新按钮才重新拉取',
refresh60s: '1分钟',
refresh180s: '3分钟',
refresh300s: '5分钟',
refresh600s: '10分钟',
refresh1800s: '30分钟',
refreshManual: '手动',
themeLight: '经典红白',
themeDark: '黑胶暗夜',
themeAuto: '跟随系统',
cfgSoundLabel: '完成提示音（纯 Web Audio 合成）',
cfgSoundDesc: '默认关闭；开启后每轮演奏完成时轻响一声柔和双音（零音频文件）',
soundTest: '试听',
pillDiscFullHint: ' · 即将唱完，建议切碟（新会话）',
personaNightTitle: '深夜网抑云乐手',
personaNightSub: '灵感总在午夜之后准时落针',
personaCacheTitle: '高命中黑胶藏家',
personaCacheSub: '把每一段上下文旋律都复用到了极致',
personaStreakTitle: '全勤驻唱主唱',
personaStreakSub: '连续 {n} 天不间断排练与创作',
personaDrummerTitle: '高频连击鼓手',
personaDrummerSub: '用密集节拍把复杂任务逐一击破',
personaIndieTitle: '云村独立制作人',
personaIndieSub: '在代码与旋律之间自由编排每一轮对话',
rcHeader: '♪ 云村黑胶创作报告',
rcTopTrack: '最常单曲循环曲目（主力模型）',
rcCardWeighted: '加权等效律动',
rcCardHitRate: '平均旋律复用率',
rcCardActive: '创作天数 & 连续记录',
rcCardPeak: '黄金主歌时段',
rcActiveFmt: '{days} 天 · 连续 {streak} 天',
rcHourlyTitle: '24 小时昼夜律动分布',
renderError: 'Token 统计看板渲染受限：'
};
var LOCALE_EN = {
nav: 'Rhythm Stats',
title: 'Rhythm Stats',
desc: 'Local 6-month / 1-year incremental attribution from DSH logs (default: Weighted Equivalent).',
refresh: 'Refresh',
refreshing: 'Refreshing…',
refreshed: 'Updated',
hideCapsule: 'Unified Pill: ON',
showCapsule: 'Unified Pill: OFF',
enableStats: 'Enable',
disableStats: 'Pause',
exportCsv: 'CSV',
exportDiag: 'Export Logs',
loading: 'Aggregating local session logs…',
error: 'Failed to load',
disabledMsg: 'Token stats paused (NetEase Red theme remains active).',
mWeighted: 'Weighted',
mTotal: 'Total Notes',
mNet: 'New Notes',
mCalls: 'Plays',
wToday: 'Today',
w7d: '7d',
w30d: '30d',
w90d: '90d',
wHalfYear: '6m',
wYear: '1y',
wAll: 'All',
filterPrefix: 'Active filter: ',
filterEmpty: 'Pick a date range within window, or click any day/model below',
clearFilter: 'Clear',
chipDate: 'Date {v} ×',
chipRange: 'Range {s} ~ {e} ×',
chipModel: 'Model {v} ×',
rangeLabel: 'Range',
rangeTo: 'to',
dateStartPh: 'Start date',
dateEndPh: 'End date',
dateClear: 'Clear',
dateToday: 'Today',
rangeLimitHint: 'Bounds {min} ~ {max}',
tabTrend15: '15d Wave',
waveScrollHint: 'Scroll for earlier days',
metaBadgeTpl: '{attributed}/{scanned} albums · {requests} plays · {ms}ms',
kpiMainWeighted: 'Weighted Equivalent',
kpiMainTotal: 'Total Tokens',
kpiMainNet: 'Net New Tokens',
kpiMainCalls: 'Model Requests',
kpiMainSub: 'New {unc} · Cache {cr} · Out {out}',
kpiHitRate: 'Avg Cache Hit Rate',
kpiHitSubIn: 'Total input {n}',
kpiHitSubReas: ' · Thinking {n}',
kpiActive: 'Active Days & Peak',
kpiDaysVal: '{n}d',
kpiPeakSub: 'Peak day {date} ({val})',
kpiScope: 'Attribution Scope',
kpiMainAlbumVal: '{n} main',
kpiScopeSub: '{total} total sessions · {sub} sub-agents',
secDaily: 'Daily Usage Log',
secDailyHint: 'Hover for details; click any day cell to cross-filter models below',
tabGrid: 'Rhythm Grid',
tabTrend: '14-Day Trend',
monthNames: 'Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec',
wdMon: 'M',
wdWed: 'W',
wdFri: 'F',
wdSun: 'S',
hmHover: '{date} · {val} ({req} plays)',
hmSummary: 'Current streak: {streak}d   ·   Active-day avg: {avg}/day',
hmLess: 'Less',
hmMore: 'More',
hmScrollHint: 'Scroll for earlier months',
hmStatActive: 'Active Days',
hmStatPeak: 'Window Peak',
hmStatAvg: 'Active Daily Avg',
hmTierTitle: '7-Tier Distribution (click to highlight)',
trendLegend: 'Cache Read (Red) · Uncached (Crimson) · Output (Amber)',
legendCache: 'Cache Read',
legendUncached: 'Uncached',
legendOutput: 'Output',
secModel: 'Usage by Model',
secModelHint: 'Calls / Cache hit / Volume / Share / Provider (click to filter · hover for breakdown)',
tabModels: 'Models',
tabProviders: 'Providers',
modelPlays: '{n} plays',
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
popTurnsCalls: '{turns}T / {calls}S',
popAvgCache: 'Avg cache',
pillCache: 'Cache',
pillSaved: 'Saved',
pillWaiting: 'Waiting…',
pillTitle: 'Unified live telemetry (hover for turn & session token details, click to pin)',
pillTurnsSteps: '{turns}T {steps}S',
pillAvgSpeed: 'avg {v} tok/s',
popTokenUsage: 'Token Usage',
popCacheHit: 'Cache Hit',
popUncachedIn: 'Uncached Input',
popCacheRead: 'Cache Read',
popOutputTok: 'Output',
popSessionAvgSpeed: 'avg {v}',
streakBadge: '{n}d streak ♪',
updateHintBanner: '♪ New version v{ver} available — open Plugins → dsh-theme-netease-red to update',
cfgStatsLabel: 'Enable Rhythm Stats & Live Telemetry',
cfgStatsDesc: 'Pause local attribution and capsule while keeping the NetEase Red theme',
cfgPillLabel: 'Unified Bottom Pill (Absorb Official Pills & Token Saver)',
cfgPillDesc: 'Show one unified pill when ON; restore all native pills when OFF',
cfgUpdLabel: 'Auto-check for Updates',
cfgUpdDesc: 'Show a subtle banner in Rhythm Stats when a newer release is available',
cfgDiagLabel: 'Export Diagnostic Log',
cfgDiagDesc: 'Operational counters & errors only; never includes chat content',
glossaryTitle: 'Rhythm Glossary',
glossaryBtnTitle: 'Hover to see music metaphors vs original technical terms',
glossary1K: 'Weighted',
glossary1V: 'Weighted Tokens (in×1 + cacheR×0.1 + cacheW×1.25 + out×4)',
glossary2K: 'Total / New Notes',
glossary2V: 'Total Tokens / Net New (Uncached Input + Output)',
glossary3K: 'Plays',
glossary3V: 'Model API calls',
glossary4K: 'Avg Cache Hit Rate',
glossary4V: 'Average Prompt cache hit ratio',
glossary5K: 'Models / Providers',
glossary5V: 'Model name / Service provider',
glossary6K: 'Main / Sub-agent',
glossary6V: 'Primary sessions / Sub-agent sessions',
glossary7K: 'Quality / Band',
glossary7V: 'Reasoning effort / Multi-agent teamwork',
gearBtnTitle: 'Open Plugin Settings & Updates',
cfgUpdateRowLabel: 'Version Check & Quick Update',
cfgDownloadTgz: 'Download .tgz',
exportReportCard: 'Vinyl Report Card',
secHourly: '24-Hour Rhythm',
secHourlyHint: 'Local hourly distribution for active window/filters, highlighting peak & late-night hours (hover for details)',
hourlyTooltip: '{h}:00 · {tok} tok · {req} plays',
kpiFormulaTitle: 'Primary Metric Formula',
kpiFormulaWeighted: 'New × 1 + Cache Read × 0.1 + Output × 4',
kpiFormulaTotal: 'Uncached Input + Cache Read + Cache Write + Output',
kpiFormulaNet: 'Uncached Input + Output (excluding cache reads)',
kpiFormulaCalls: 'Total model requests within active window & filters',
kpiFormulaDesc: 'All metrics recalculate live from local session logs for the selected window, date, and model filters.',
kpiHitFormulaTitle: 'Cache Hit Rate Formula',
kpiHitFormulaEq: 'Cache Read ÷ (Uncached + Cache Read + Cache Write)',
kpiHitFormulaDesc: 'Higher cache hit rate means stronger prompt prefix reuse and lower inference cost.',
hoverBreakdownSub: 'New {unc} · Cache {cr} · Out {out}',
hoverSharePlays: 'Share {share}% · {req} plays',
kpiActiveTipTitle: 'Active Days & Daily Peak',
kpiActiveTipEq: 'Daily avg {avg} · Streak {streak}d',
kpiActiveTipDesc: 'Counts local calendar days with recorded model calls within the active window and filters.',
kpiScopeTipTitle: 'Session & Subagent Attribution',
kpiScopeTipEq: 'Main {main} · Subagents {sub} (Total {total})',
kpiScopeTipDesc: 'Deduplicated sessions matching the active window, date, and model filters, including subagent runs.',
peakHourBadge: 'Peak Hour {h}:00',
nightShareBadge: 'Late-night (22-04h) {p}%',
cfgAppearanceLabel: 'Appearance',
cfgAppearanceDesc: 'Switch between Classic Red-White, Dark Vinyl, or Follow System',
cfgRefreshLabel: 'Stats Auto-Refresh Interval',
cfgRefreshDesc: 'Controls how often the Rhythm Stats page polls for updates; Manual only refreshes on click',
refresh60s: '1m',
refresh180s: '3m',
refresh300s: '5m',
refresh600s: '10m',
refresh1800s: '30m',
refreshManual: 'Manual',
themeLight: 'Classic Light',
themeDark: 'Dark Vinyl',
themeAuto: 'Auto',
cfgSoundLabel: 'Completion Chime (Web Audio)',
cfgSoundDesc: 'Off by default; plays a soft synthesized 2-note chime when a turn completes',
soundTest: 'Test',
pillDiscFullHint: ' · Almost full, consider starting a new session',
personaNightTitle: 'Midnight Vinyl Artist',
personaNightSub: 'Inspiration always drops the needle after midnight',
personaCacheTitle: 'Cache Master Collector',
personaCacheSub: 'Reusing every melodic context phrase to perfection',
personaStreakTitle: 'Resident Lead Vocalist',
personaStreakSub: '{n} consecutive days of uninterrupted rehearsal',
personaDrummerTitle: 'High-Tempo Drummer',
personaDrummerSub: 'Tackling complex tasks with rapid-fire beats',
personaIndieTitle: 'Indie Studio Producer',
personaIndieSub: 'Arranging code and rhythm across every session',
rcHeader: '♪ Vinyl Rhythm Report',
rcTopTrack: 'Most Repeated Track (Top Model)',
rcCardWeighted: 'Weighted Equivalent',
rcCardHitRate: 'Avg Cache Hit Rate',
rcCardActive: 'Active Days & Streak',
rcCardPeak: 'Peak Hour',
rcActiveFmt: '{days}d · {streak}d streak',
rcHourlyTitle: '24-Hour Rhythm Distribution',
renderError: 'Rhythm Stats render error: '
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
function fmtSec(ms) {
if (!ms || ms <= 0) return '—';
var s = ms / 1000;
return s >= 100 ? Math.round(s) + 's' : (Math.round(s * 100) / 100).toFixed(2) + 's';
}
function fmtSpeed(v) {
return v && v > 0 ? v.toFixed(1) + ' tok/s' : '—';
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
var thinkBtns = document.querySelectorAll('button[aria-expanded]:not([data-ncm-thinking-hdr="1"]), summary:not([data-ncm-thinking-hdr="1"])');
for (var ti = 0; ti < thinkBtns.length; ti++) {
var tb = thinkBtns[ti];
if (!tb || (typeof tb.closest === 'function' && (tb.closest('[data-composer-card]') || tb.closest('[data-row-key]')))) continue;
var tTxt = String(tb.textContent || '').trim();
if (/^(思考过程|深度思考|正在思考|已思考|Thinking|Thought|Reasoning)/i.test(tTxt)) {
if (tb.getAttribute('data-ncm-thinking-hdr') !== '1') tb.setAttribute('data-ncm-thinking-hdr', '1');
}
}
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
items: [['light', t('themeLight')], ['dark', t('themeDark')], ['auto', t('themeAuto')]],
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
items: [[60, t('refresh60s')], [180, t('refresh180s')], [300, t('refresh300s')], [600, t('refresh600s')], [1800, t('refresh1800s')], [0, t('refreshManual')]],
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
var items = (props && Array.isArray(props.items)) ? props.items : ((props && Array.isArray(props.options)) ? props.options : []);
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
var cx = W - 150, cy = 155;
ctx2d.beginPath(); ctx2d.arc(cx, cy, 118, 0, Math.PI * 2); ctx2d.fillStyle = '#0F0F13'; ctx2d.fill();
ctx2d.lineWidth = 3; ctx2d.strokeStyle = 'rgba(236,65,65,0.65)'; ctx2d.stroke();
for (var rr = 96; rr >= 58; rr -= 12) {
ctx2d.beginPath(); ctx2d.arc(cx, cy, rr, 0, Math.PI * 2);
ctx2d.lineWidth = 1; ctx2d.strokeStyle = 'rgba(255,255,255,0.10)'; ctx2d.stroke();
}
ctx2d.beginPath(); ctx2d.arc(cx, cy, 42, 0, Math.PI * 2); ctx2d.fillStyle = '#EC4141'; ctx2d.fill();
ctx2d.beginPath(); ctx2d.arc(cx, cy, 10, 0, Math.PI * 2); ctx2d.fillStyle = '#15151B'; ctx2d.fill();
ctx2d.fillStyle = '#EC4141';
ctx2d.font = '700 20px system-ui, -apple-system, sans-serif';
ctx2d.fillText(t('rcHeader'), 56, 86);
ctx2d.fillStyle = '#FFFFFF';
ctx2d.font = '800 44px system-ui, -apple-system, sans-serif';
ctx2d.fillText(persona.title, 56, 150);
ctx2d.fillStyle = 'rgba(255,255,255,0.72)';
ctx2d.font = '400 20px system-ui, -apple-system, sans-serif';
ctx2d.fillText(persona.subtitle, 56, 194);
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
var activeLvState = react.useState(0);
var activeLv = activeLvState[0];
var setActiveLv = activeLvState[1];
react.useEffect(function () { setActiveLv(0); }, [metric]);
var scrollRef = typeof react.useRef === 'function' ? react.useRef(null) : { current: null };
var palette = [
'var(--dsw-alias-bg-layer-3, #EFEFF2)',
'var(--ncm-hm-1, #FDE0E0)',
'var(--ncm-hm-2, #F9B4B4)',
'var(--ncm-hm-3, #F27D7D)',
'var(--ncm-hm-4, #EC4141)',
'var(--ncm-hm-5, #C4202B)',
'var(--ncm-hm-6, #8F1226)',
'var(--ncm-hm-7, #5C091B)'
];
var tierDefs = {
total: { cuts: [5e7, 1e8, 2.5e8, 5e8, 1e9, 2e9], labels: ['50M-', '50M+', '100M+', '250M+', '500M+', '1B+', '2B+'] },
weighted: { cuts: [1e7, 2.5e7, 5e7, 1e8, 5e8, 1e9], labels: ['10M-', '10M+', '25M+', '50M+', '100M+', '500M+', '1B+'] },
net: { cuts: [2e6, 5e6, 1.5e7, 4e7, 1e8, 2.5e8], labels: ['2M-', '2M+', '5M+', '15M+', '40M+', '100M+', '250M+'] },
calls: { cuts: [50, 150, 400, 1000, 3000, 8000], labels: ['50-', '50+', '150+', '400+', '1k+', '3k+', '8k+'] }
};
var curTier = tierDefs[metric] || tierDefs.total;
function getLevel(v) {
if (!v || v <= 0) return 0;
var cuts = curTier.cuts;
for (var ci = 0; ci < cuts.length; ci++) {
if (v < cuts[ci]) return ci + 1;
}
return 7;
}
function levelColor(v) {
return palette[getLevel(v)] || palette[0];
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
var canScroll = weeks.length > 14;
var useIsoLayoutEffect = typeof react.useLayoutEffect === 'function' ? react.useLayoutEffect : react.useEffect;
useIsoLayoutEffect(function () {
try {
var el = scrollRef.current;
if (el && typeof el.scrollWidth === 'number') {
el.scrollLeft = el.scrollWidth;
}
} catch (_) {}
}, [days.length, props.winId]);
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
var cell = 13, gap = 5, step = cell + gap, padL = 4, padT = 18;
var svgW = padL + weeks.length * step + 4;
var svgH = padT + 7 * step + 4;
var rects = [];
var highlightOverlays = [];
var hoveredRectEl = null;
var activeLvCount = 0;
var tierCounts = [0, 0, 0, 0, 0, 0, 0, 0];
for (var wc = 0; wc < weeks.length; wc++) {
for (var r = 0; r < 7; r++) {
var item = weeks[wc][r];
if (!item) continue;
var lv = getLevel(item.val);
if (item.inWindow && lv > 0) tierCounts[lv] += 1;
var isSel = selectedDate === item.date;
var isHov = Boolean(hovered && hovered.date === item.date);
var isLvMatch = activeLv > 0 && lv === activeLv && item.inWindow;
if (isLvMatch) activeLvCount += 1;
var cellOpacity = activeLv > 0 ? (isLvMatch ? 1 : 0.16) : (item.inWindow ? 1 : 0.30);
var rx0 = padL + wc * step;
var ry0 = padT + r * step;
rects.push(react.createElement('rect', {
key: item.date,
x: rx0,
y: ry0,
width: cell,
height: cell,
rx: 3,
fill: palette[lv] || palette[0],
stroke: isSel ? '#C20C0C' : 'transparent',
strokeWidth: isSel ? 2 : 0,
opacity: cellOpacity,
style: { cursor: 'pointer', transition: 'opacity 0.16s ease' },
onMouseEnter: (function (it) { return function () { setHovered(it); }; })(item),
onMouseLeave: function () { setHovered(null); },
onClick: (function (dStr) { return function () { onSelectDate(selectedDate === dStr ? '' : dStr); }; })(item.date)
}));
if (isLvMatch && !isHov) {
highlightOverlays.push(react.createElement('rect', {
key: 'hl-' + item.date,
x: rx0 - 1,
y: ry0 - 1,
width: cell + 2,
height: cell + 2,
rx: 3.5,
fill: 'none',
stroke: 'var(--dsw-alias-label-primary, #1F1F26)',
strokeWidth: 1.5,
style: { pointerEvents: 'none', filter: 'drop-shadow(0 1px 4px rgba(236,65,65,0.35))' }
}));
}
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
for (var hi = 0; hi < highlightOverlays.length; hi++) rects.push(highlightOverlays[hi]);
if (hoveredRectEl) rects.push(hoveredRectEl);
var maxTierCnt = 1;
for (var ti = 1; ti <= 7; ti++) { if (tierCounts[ti] > maxTierCnt) maxTierCnt = tierCounts[ti]; }
var scrollByStep = function (dir) {
try {
var el = scrollRef.current;
if (el && typeof el.scrollBy === 'function') el.scrollBy({ left: dir * step * 5, behavior: 'smooth' });
else if (el) el.scrollLeft = Math.max(0, (el.scrollLeft || 0) + dir * step * 5);
} catch (_) {}
};
var peakObj = props.peakDay || { date: '—', val: 0 };
var activeDaysNum = typeof props.activeDaysCount === 'number' ? props.activeDaysCount : 0;
var metricTagKey = metric === 'total' ? 'mTotal' : metric === 'net' ? 'mNet' : metric === 'calls' ? 'mCalls' : 'mWeighted';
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
react.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'minmax(296px, 316px) minmax(0, 1fr)', gap: '16px', alignItems: 'stretch' } },
react.createElement('div', {
style: {
background: 'var(--dsw-alias-bg-base, #F7F4F5)',
border: '1px solid var(--dsw-alias-border-l1, #E5DDE0)',
borderRadius: '11px', padding: '10px 12px',
display: 'flex', flexDirection: 'column', justifyContent: 'flex-start',
minHeight: '196px', minWidth: 0
}
},
react.createElement('div', {
style: { height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px', marginBottom: '4px', fontSize: '11px', color: 'var(--dsw-alias-label-tertiary)', whiteSpace: 'nowrap' }
},
react.createElement('span', null),
react.createElement('span', { style: { display: 'inline-flex', gap: '4px', flexShrink: 0, visibility: canScroll ? 'visible' : 'hidden' } },
react.createElement('button', { type: 'button', onClick: function () { scrollByStep(-1); }, style: { padding: '0 6px', height: '20px', borderRadius: '5px', border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-card-fill)', color: 'var(--dsw-alias-label-secondary)', cursor: 'pointer', fontSize: '10px' } }, '◀'),
react.createElement('button', { type: 'button', onClick: function () { scrollByStep(1); }, style: { padding: '0 6px', height: '20px', borderRadius: '5px', border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-card-fill)', color: 'var(--dsw-alias-label-secondary)', cursor: 'pointer', fontSize: '10px' } }, '▶')
)
),
react.createElement('div', { style: { display: 'flex', alignItems: 'flex-start', gap: '6px', minWidth: 0 } },
react.createElement('div', { style: { display: 'grid', gridTemplateRows: 'repeat(7, ' + cell + 'px)', rowGap: gap + 'px', paddingTop: padT + 'px', fontSize: '10px', lineHeight: cell + 'px', color: 'var(--dsw-alias-label-tertiary)', flexShrink: 0, width: '16px', textAlign: 'right' } },
react.createElement('span', null, t('wdMon')),
react.createElement('span', null, ''),
react.createElement('span', null, t('wdWed')),
react.createElement('span', null, ''),
react.createElement('span', null, t('wdFri')),
react.createElement('span', null, ''),
react.createElement('span', null, t('wdSun'))
),
react.createElement('div', { ref: scrollRef, style: { overflowX: canScroll ? 'auto' : 'hidden', flex: 1, minWidth: 0, paddingBottom: '8px', scrollbarGutter: 'stable' } },
react.createElement('svg', { width: svgW, height: svgH, viewBox: '0 0 ' + svgW + ' ' + svgH, style: { display: 'block', flexShrink: 0, overflow: 'visible' } },
monthLabels.map(function (ml) {
return react.createElement('text', { key: ml.col, x: padL + ml.col * step, y: 12, fontSize: '10.5', fill: 'var(--dsw-alias-label-tertiary)' }, ml.label);
}),
rects
)
)
)
),
react.createElement('div', {
style: {
background: 'var(--dsw-alias-bg-base, #F7F4F5)',
border: '1px solid var(--dsw-alias-border-l1, #E5DDE0)',
borderRadius: '11px', padding: '12px 14px',
display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '10px',
minHeight: '196px', minWidth: 0
}
},
react.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px', paddingBottom: '8px', borderBottom: '1px dashed var(--dsw-alias-border-l2, #D8CFD3)' } },
react.createElement('div', null,
react.createElement('div', { style: { fontSize: '10.5px', color: 'var(--dsw-alias-label-tertiary)' } }, t('hmStatActive')),
react.createElement('div', { style: { fontSize: '14px', fontWeight: '700', color: 'var(--dsw-alias-label-primary)', marginTop: '2px', fontVariantNumeric: 'tabular-nums' } }, fmtTpl(t('kpiDaysVal'), { n: activeDaysNum }))
),
react.createElement('div', null,
react.createElement('div', { style: { fontSize: '10.5px', color: 'var(--dsw-alias-label-tertiary)' } }, t('hmStatPeak')),
react.createElement('div', { style: { fontSize: '14px', fontWeight: '700', color: '#EC4141', marginTop: '2px', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } }, peakObj.val > 0 ? (peakObj.date + ' · ' + fmtMetric(peakObj.val, metric)) : '—')
),
react.createElement('div', null,
react.createElement('div', { style: { fontSize: '10.5px', color: 'var(--dsw-alias-label-tertiary)' } }, t('hmStatAvg')),
react.createElement('div', { style: { fontSize: '14px', fontWeight: '700', color: 'var(--ncm-gold, #B87014)', marginTop: '2px', fontVariantNumeric: 'tabular-nums' } }, fmtMetric(props.avgPerActiveDay, metric))
)
),
react.createElement('div', null,
react.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', color: 'var(--dsw-alias-label-tertiary)', marginBottom: '6px' } },
react.createElement('span', null, t('hmTierTitle')),
react.createElement('span', { style: { color: '#EC4141', fontWeight: '600' } }, t(metricTagKey))
),
react.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '4px 12px' } },
[7, 6, 5, 4, 3, 2, 1].map(function (lvIdx) {
var cnt = tierCounts[lvIdx] || 0;
var pct = cnt > 0 ? Math.max(8, Math.round((cnt / maxTierCnt) * 100)) : 0;
var isPicked = activeLv === lvIdx;
var lb = curTier.labels[lvIdx - 1] || '';
return react.createElement('button', {
key: lvIdx,
type: 'button',
onClick: function () { setActiveLv(isPicked ? 0 : lvIdx); },
style: {
display: 'grid', gridTemplateColumns: '10px 44px 1fr 28px', alignItems: 'center', gap: '6px',
padding: '2px 5px', borderRadius: '6px', cursor: 'pointer', textAlign: 'left',
border: isPicked ? '1px solid rgba(236,65,65,0.38)' : '1px solid transparent',
background: isPicked ? 'rgba(236,65,65,0.10)' : 'transparent',
transition: 'background 0.14s ease, border-color 0.14s ease'
}
},
react.createElement('span', { style: { display: 'inline-block', width: '10px', height: '10px', borderRadius: '2.5px', background: palette[lvIdx] } }),
react.createElement('span', { style: { fontSize: '10.5px', fontWeight: '600', color: 'var(--dsw-alias-label-secondary)', fontVariantNumeric: 'tabular-nums' } }, lb),
react.createElement('span', { style: { display: 'block', height: '6px', borderRadius: '99px', background: 'var(--dsw-alias-bg-layer-3, #EAE3E6)', overflow: 'hidden' } },
cnt > 0 ? react.createElement('span', { style: { display: 'block', height: '100%', width: pct + '%', borderRadius: '99px', background: palette[lvIdx] } }) : null
),
react.createElement('span', { style: { fontSize: '10.5px', color: 'var(--dsw-alias-label-tertiary)', textAlign: 'right', fontVariantNumeric: 'tabular-nums' } }, fmtTpl(t('kpiDaysVal'), { n: cnt }))
);
})
)
)
)
),
react.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginTop: '10px', fontSize: '11.5px', color: 'var(--dsw-alias-label-tertiary)' } },
react.createElement('span', null,
hovered
? fmtTpl(t('hmHover'), { date: hovered.date, val: fmtMetric(hovered.val, metric), req: hovered.requests })
: fmtTpl(t('hmSummary'), { streak: props.streakDays, avg: fmtMetric(props.avgPerActiveDay, metric) })
),
react.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '5px', flexWrap: 'wrap' } },
activeLv > 0 ? react.createElement('button', {
type: 'button',
onClick: function () { setActiveLv(0); },
style: { padding: '1px 7px', borderRadius: '999px', border: '1px solid rgba(236,65,65,0.38)', background: 'rgba(236,65,65,0.10)', color: '#EC4141', fontSize: '11px', fontWeight: '600', cursor: 'pointer', marginRight: '2px' }
}, curTier.labels[activeLv - 1] + ' · ' + fmtTpl(t('kpiDaysVal'), { n: activeLvCount }) + ' ×') : null,
t('hmLess'),
palette.slice(1).map(function (c, i) {
var lvIdx = i + 1;
var isPicked = activeLv === lvIdx;
var lb = curTier.labels[i] || '';
return react.createElement('button', {
key: lvIdx,
type: 'button',
title: lb,
'aria-label': lb,
onClick: function () { setActiveLv(isPicked ? 0 : lvIdx); },
style: {
display: 'inline-block', width: isPicked ? '13px' : '11px', height: isPicked ? '13px' : '11px',
padding: 0, borderRadius: '2.5px', background: c, cursor: 'pointer',
border: isPicked ? '1.8px solid var(--dsw-alias-label-primary, #1F1F26)' : '1px solid rgba(0,0,0,0.08)',
boxShadow: isPicked ? '0 0 0 2px rgba(236,65,65,0.28)' : 'none',
transition: 'transform 0.14s ease, box-shadow 0.14s ease',
transform: isPicked ? 'scale(1.12)' : 'none'
}
});
}),
t('hmMore')
)
)
);
}
function Trend15Chart(props) {
var t = (props && typeof props.t === 'function') ? props.t : function (k) { return LOCALE_ZH[k] || k; };
var daily = Array.isArray(props.days) ? props.days : [];
var hoverState = react.useState(-1);
var hoverIdx = hoverState[0];
var setHoverIdx = hoverState[1];
var scrollRef = typeof react.useRef === 'function' ? react.useRef(null) : { current: null };
var COL_CACHE = 'var(--ncm-chart-cache, #E03A3A)';
var COL_CACHE_HOV = '#EC4141';
var COL_UNC = 'var(--ncm-chart-uncached, #8B1A2B)';
var COL_OUT = 'var(--ncm-chart-output, #B56A10)';
var canScroll = daily.length > 15;
var useIsoLayoutEffect = typeof react.useLayoutEffect === 'function' ? react.useLayoutEffect : react.useEffect;
useIsoLayoutEffect(function () {
try {
var el = scrollRef.current;
if (el && typeof el.scrollWidth === 'number') {
el.scrollLeft = el.scrollWidth;
}
} catch (_) {}
}, [daily.length, props.winId]);
var maxV = 1;
for (var i = 0; i < daily.length; i++) {
if (daily[i].totalTokens > maxV) maxV = daily[i].totalTokens;
}
var H = 148, padT = 12, padB = 24, plotH = H - padT - padB;
var barStep = 44;
var barW = 20;
var svgW = Math.max(644, daily.length * barStep + 16);
var hovItem = (hoverIdx >= 0 && daily[hoverIdx]) ? daily[hoverIdx] : null;
var hovIn = hovItem ? (hovItem.uncachedInputTokens + hovItem.cacheReadTokens) : 0;
var hovHit = hovIn > 0 ? ((hovItem.cacheReadTokens / hovIn) * 100).toFixed(2) : '0.00';
var scrollWave = function (dir) {
try {
var el = scrollRef.current;
var delta = dir * barStep * 15;
if (el && typeof el.scrollBy === 'function') el.scrollBy({ left: delta, behavior: 'smooth' });
else if (el) el.scrollLeft = Math.max(0, (el.scrollLeft || 0) + delta);
} catch (_) {}
};
var mkLegendItem = function (color, label) {
return react.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '5px' } },
react.createElement('span', { style: { display: 'inline-block', width: '9px', height: '9px', borderRadius: '2px', background: color } }),
react.createElement('span', null, label)
);
};
return react.createElement('div', { style: { position: 'relative', minHeight: '216px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' } },
react.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', fontSize: '11.5px', color: 'var(--dsw-alias-label-tertiary)', marginBottom: '6px' } },
react.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' } },
mkLegendItem(COL_CACHE_HOV, t('legendCache')),
mkLegendItem(COL_UNC, t('legendUncached')),
mkLegendItem(COL_OUT, t('legendOutput'))
),
react.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '8px', fontVariantNumeric: 'tabular-nums' } },
react.createElement('span', null, hovItem ? (hovItem.date + ' · ' + fmtTok(hovItem.totalTokens)) : ('Peak: ' + fmtTok(maxV))),
canScroll ? react.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '4px' } },
react.createElement('span', { style: { fontSize: '11px', opacity: 0.85 } }, t('waveScrollHint')),
react.createElement('button', { type: 'button', onClick: function () { scrollWave(-1); }, style: { padding: '0 6px', height: '20px', borderRadius: '5px', border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-card-fill)', color: 'var(--dsw-alias-label-secondary)', cursor: 'pointer', fontSize: '10px' } }, '◀'),
react.createElement('button', { type: 'button', onClick: function () { scrollWave(1); }, style: { padding: '0 6px', height: '20px', borderRadius: '5px', border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-card-fill)', color: 'var(--dsw-alias-label-secondary)', cursor: 'pointer', fontSize: '10px' } }, '▶')
) : null
)
),
hovItem ? react.createElement('div', {
className: 'ncm-hover-tip', style: Object.assign({}, S.hoverTip, hoverIdx >= Math.max(0, daily.length - 4) ? { left: '46px', top: '28px' } : { right: '10px', top: '28px' })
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
react.createElement('div', { style: { display: 'flex', alignItems: 'flex-start', gap: '4px', minWidth: 0 } },
react.createElement('div', { style: { width: '38px', height: H + 'px', flexShrink: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', paddingTop: (padT - 4) + 'px', paddingBottom: (padB - 4) + 'px', boxSizing: 'border-box', textAlign: 'right', fontSize: '10px', color: 'var(--dsw-alias-label-tertiary)', fontVariantNumeric: 'tabular-nums' } },
react.createElement('span', null, fmtTok(maxV)),
react.createElement('span', null, '0')
),
react.createElement('div', { ref: scrollRef, style: { overflowX: canScroll ? 'auto' : 'hidden', flex: 1, minWidth: 0, paddingBottom: canScroll ? '4px' : '0' } },
react.createElement('svg', { width: canScroll ? svgW : '100%', height: H, viewBox: '0 0 ' + svgW + ' ' + H, preserveAspectRatio: 'xMinYMid meet', style: { display: 'block', minWidth: canScroll ? (svgW + 'px') : '100%', overflow: 'visible' } },
react.createElement('line', { x1: 4, y1: padT, x2: svgW - 4, y2: padT, stroke: 'var(--dsw-alias-border-l1)', strokeDasharray: '3 3' }),
react.createElement('line', { x1: 4, y1: padT + plotH, x2: svgW - 4, y2: padT + plotH, stroke: 'var(--dsw-alias-border-l2)' }),
daily.map(function (d, idx) {
var isHov = idx === hoverIdx;
var isSel = props.selectedDate === d.date;
var curW = isHov ? (barW + 6) : barW;
var hitX = 8 + idx * barStep;
var x = hitX + (barStep - curW) / 2;
var hOut = (d.outputTokens / maxV) * plotH;
var hCache = (d.cacheReadTokens / maxV) * plotH;
var hUnc = (d.uncachedInputTokens / maxV) * plotH;
var yOut = padT + plotH - hOut;
var yCache = yOut - hCache;
var yUnc = yCache - hUnc;
var dimOthers = (hoverIdx >= 0 && !isHov) || (d.inWindow === false && !isHov && !isSel);
return react.createElement('g', {
key: d.date,
onMouseEnter: function () { setHoverIdx(idx); },
onMouseLeave: function () { setHoverIdx(-1); },
onClick: function () { props.onSelectDate(isSel ? '' : d.date); },
style: { cursor: 'pointer', opacity: dimOthers ? 0.45 : 1, transition: 'opacity 0.14s ease', filter: isHov ? 'drop-shadow(0 3px 6px rgba(236,65,65,0.32))' : 'none' }
},
react.createElement('rect', { x: hitX, y: padT, width: barStep, height: plotH + padB, fill: 'transparent' }),
hOut > 0 ? react.createElement('rect', { x: x, y: yOut, width: curW, height: Math.max(1.5, hOut), fill: COL_OUT, rx: 2, style: { transition: 'all 0.14s ease' } }) : null,
hCache > 0 ? react.createElement('rect', { x: x, y: yCache, width: curW, height: Math.max(1.5, hCache), fill: (isHov || isSel) ? COL_CACHE_HOV : COL_CACHE, rx: 2, style: { transition: 'all 0.14s ease' } }) : null,
hUnc > 0 ? react.createElement('rect', { x: x, y: yUnc, width: curW, height: Math.max(1.5, hUnc), fill: COL_UNC, rx: 2, style: { transition: 'all 0.14s ease' } }) : null,
react.createElement('text', { x: hitX + barStep / 2, y: H - 6, textAnchor: 'middle', fontSize: '10.5', fontWeight: (isHov || isSel) ? '700' : '400', fill: (isHov || isSel) ? '#EC4141' : 'var(--dsw-alias-label-tertiary)' }, d.date.slice(5))
);
})
)
)
)
);
}
function NcmDatePicker(props) {
var t = (props && typeof props.t === 'function') ? props.t : function (k) { return LOCALE_ZH[k] || k; };
var value = props.value || '';
var minDate = props.min || '';
var maxDate = props.max || '';
var rangeStart = props.rangeStart || '';
var rangeEnd = props.rangeEnd || '';
var disabled = Boolean(props.disabled);
var openState = react.useState(false);
var open = openState[0];
var setOpen = openState[1];
var wrapRef = typeof react.useRef === 'function' ? react.useRef(null) : { current: null };
var parseYmd = function (s) {
var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
if (!m) return null;
return { y: Number(m[1]), m: Number(m[2]) - 1, d: Number(m[3]) };
};
var fmtYmd = function (y, m, d) {
return String(y) + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
};
var anchor = parseYmd(value) || parseYmd(maxDate) || parseYmd(minDate) || { y: new Date().getFullYear(), m: new Date().getMonth(), d: new Date().getDate() };
var viewState = react.useState(function () { return { y: anchor.y, m: anchor.m }; });
var view = viewState[0];
var setView = viewState[1];
var hovDayState = react.useState('');
var hovDay = hovDayState[0];
var setHovDay = hovDayState[1];
react.useEffect(function () {
if (!open) return;
var a = parseYmd(value) || parseYmd(maxDate) || parseYmd(minDate);
if (a) setView({ y: a.y, m: a.m });
}, [open]);
react.useEffect(function () {
if (!open || typeof document === 'undefined') return;
var onDown = function (e) {
if (wrapRef.current && typeof wrapRef.current.contains === 'function' && !wrapRef.current.contains(e.target)) {
setOpen(false);
}
};
var onKey = function (e) { if (e && e.key === 'Escape') setOpen(false); };
document.addEventListener('mousedown', onDown);
document.addEventListener('keydown', onKey);
return function () {
document.removeEventListener('mousedown', onDown);
document.removeEventListener('keydown', onKey);
};
}, [open]);
var shiftMonth = function (delta) {
var nm = view.m + delta;
var ny = view.y;
while (nm < 0) { nm += 12; ny -= 1; }
while (nm > 11) { nm -= 12; ny += 1; }
setView({ y: ny, m: nm });
};
var daysInMonth = new Date(view.y, view.m + 1, 0).getDate();
var firstDow = (new Date(view.y, view.m, 1).getDay() + 6) % 7;
var cells = [];
for (var b = 0; b < firstDow; b++) cells.push(null);
for (var d = 1; d <= daysInMonth; d++) cells.push(fmtYmd(view.y, view.m, d));
var todayObj = new Date();
var todayStr = fmtYmd(todayObj.getFullYear(), todayObj.getMonth(), todayObj.getDate());
var monthArr = String(t('monthNames') || '').split(',');
var monthTitle = (monthArr[view.m] && monthArr[view.m].indexOf('月') >= 0)
? (view.y + '年' + monthArr[view.m])
: ((monthArr[view.m] || (view.m + 1)) + ' ' + view.y);
var wdHeaders = (monthArr[0] && monthArr[0].indexOf('月') >= 0)
? ['一', '二', '三', '四', '五', '六', '日']
: ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
var minP = parseYmd(minDate);
var maxP = parseYmd(maxDate);
var canPrev = !minP || (view.y > minP.y || (view.y === minP.y && view.m > minP.m));
var canNext = !maxP || (view.y < maxP.y || (view.y === maxP.y && view.m < maxP.m));
var canPickToday = (!minDate || todayStr >= minDate) && (!maxDate || todayStr <= maxDate);
var calIcon = react.createElement('svg', { width: 12, height: 12, viewBox: '0 0 16 16', fill: 'none', style: { flexShrink: 0, opacity: value ? 0.95 : 0.65 } },
react.createElement('rect', { x: 2, y: 3, width: 12, height: 11, rx: 2, stroke: value ? '#EC4141' : 'currentColor', strokeWidth: 1.4 }),
react.createElement('path', { d: 'M2 6.5h12M5.5 1.8v2.2M10.5 1.8v2.2', stroke: value ? '#EC4141' : 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' })
);
return react.createElement('span', { ref: wrapRef, style: { position: 'relative', display: 'inline-block' } },
react.createElement('button', {
type: 'button',
disabled: disabled,
onClick: function () { if (!disabled) setOpen(!open); },
style: {
display: 'inline-flex', alignItems: 'center', gap: '5px',
padding: '3px 8px', borderRadius: '7px',
border: open ? '1px solid rgba(236,65,65,0.55)' : (value ? '1px solid rgba(236,65,65,0.34)' : '1px solid var(--dsw-alias-border-l2, #D8CFD3)'),
background: 'var(--dsw-alias-card-fill, #FCFBFB)',
color: value ? 'var(--dsw-alias-label-primary)' : 'var(--dsw-alias-label-tertiary)',
fontSize: '11.5px', fontWeight: value ? '600' : '400',
fontVariantNumeric: 'tabular-nums',
cursor: disabled ? 'not-allowed' : 'pointer',
opacity: disabled ? 0.5 : 1,
boxShadow: open ? '0 0 0 2px rgba(236,65,65,0.14)' : 'none',
transition: 'border-color 0.14s ease, box-shadow 0.14s ease'
}
}, calIcon, react.createElement('span', null, value || props.placeholder || 'YYYY-MM-DD')),
open ? react.createElement('div', {
className: 'ncm-hover-tip',
style: {
position: 'absolute', left: 0, top: 'calc(100% + 6px)', zIndex: 85,
width: '248px', padding: '10px 11px', borderRadius: '12px',
background: 'var(--dsw-alias-bg-overlay, #FCFBFB)',
border: '1px solid rgba(236,65,65,0.30)',
boxShadow: '0 12px 30px rgba(0,0,0,0.16)',
color: 'var(--dsw-alias-label-primary)',
userSelect: 'none'
}
},
react.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' } },
react.createElement('button', {
type: 'button', disabled: !canPrev, onClick: function () { if (canPrev) shiftMonth(-1); },
style: { width: '24px', height: '24px', borderRadius: '6px', border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-bg-layer-2)', color: 'var(--dsw-alias-label-primary)', cursor: canPrev ? 'pointer' : 'not-allowed', opacity: canPrev ? 1 : 0.35, fontSize: '10px' }
}, '◀'),
react.createElement('span', { style: { fontSize: '12.5px', fontWeight: '700', color: 'var(--dsw-alias-label-primary)' } }, monthTitle),
react.createElement('button', {
type: 'button', disabled: !canNext, onClick: function () { if (canNext) shiftMonth(1); },
style: { width: '24px', height: '24px', borderRadius: '6px', border: '1px solid var(--dsw-alias-border-l2)', background: 'var(--dsw-alias-bg-layer-2)', color: 'var(--dsw-alias-label-primary)', cursor: canNext ? 'pointer' : 'not-allowed', opacity: canNext ? 1 : 0.35, fontSize: '10px' }
}, '▶')
),
react.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px', marginBottom: '4px', textAlign: 'center', fontSize: '10.5px', color: 'var(--dsw-alias-label-tertiary)' } },
wdHeaders.map(function (wd, idx) { return react.createElement('span', { key: idx }, wd); })
),
react.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px' } },
cells.map(function (dStr, idx) {
if (!dStr) return react.createElement('span', { key: 'e-' + idx });
var outOfBounds = Boolean((minDate && dStr < minDate) || (maxDate && dStr > maxDate));
var isSel = value === dStr;
var isInRange = Boolean(rangeStart && rangeEnd && dStr >= rangeStart && dStr <= rangeEnd && !isSel);
var isToday = dStr === todayStr;
var isHov = hovDay === dStr && !outOfBounds;
return react.createElement('button', {
key: dStr,
type: 'button',
disabled: outOfBounds,
onMouseEnter: function () { setHovDay(dStr); },
onMouseLeave: function () { setHovDay(''); },
onClick: function () {
if (outOfBounds) return;
if (typeof props.onChange === 'function') props.onChange(dStr);
setOpen(false);
},
style: {
height: '28px', borderRadius: '7px', padding: 0,
fontSize: '11.5px', fontWeight: (isSel || isToday) ? '700' : '500',
fontVariantNumeric: 'tabular-nums',
border: isToday && !isSel ? '1px solid rgba(236,65,65,0.55)' : '1px solid transparent',
background: isSel ? '#EC4141' : (isInRange ? 'rgba(236,65,65,0.14)' : (isHov ? 'rgba(236,65,65,0.10)' : 'transparent')),
color: isSel ? '#FFFFFF' : (isInRange ? '#EC4141' : 'var(--dsw-alias-label-primary)'),
opacity: outOfBounds ? 0.26 : 1,
cursor: outOfBounds ? 'not-allowed' : 'pointer',
boxShadow: isSel ? '0 2px 6px rgba(236,65,65,0.32)' : 'none',
transition: 'background 0.12s ease, color 0.12s ease'
}
}, Number(dStr.slice(8)));
})
),
react.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px', paddingTop: '7px', borderTop: '1px solid var(--dsw-alias-border-l1)' } },
react.createElement('button', {
type: 'button',
onClick: function () { if (typeof props.onChange === 'function') props.onChange(''); setOpen(false); },
style: { border: 'none', background: 'transparent', color: 'var(--dsw-alias-label-tertiary)', fontSize: '11.5px', cursor: 'pointer', padding: '2px 4px' }
}, t('dateClear')),
react.createElement('button', {
type: 'button',
disabled: !canPickToday,
onClick: function () { if (canPickToday && typeof props.onChange === 'function') { props.onChange(todayStr); setOpen(false); } },
style: { border: 'none', background: 'transparent', color: '#EC4141', fontSize: '11.5px', fontWeight: '600', cursor: canPickToday ? 'pointer' : 'not-allowed', opacity: canPickToday ? 1 : 0.35, padding: '2px 4px' }
}, t('dateToday'))
)
) : null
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
var metricState = react.useState('total');
var metric = metricState[0];
var setMetric = metricState[1];
var winState = react.useState('30d');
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
var rangeStartState = react.useState('');
var rangeStart = rangeStartState[0];
var setRangeStart = rangeStartState[1];
var rangeEndState = react.useState('');
var rangeEnd = rangeEndState[0];
var setRangeEnd = rangeEndState[1];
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
var computeDerived = function () {
if (!data || data.enabled === false) return null;
var baseSlices = Array.isArray(data.slices) ? data.slices : [];
var allTimeSlices = (Array.isArray(data.allTimeSlices) && data.allTimeSlices.length > 0) ? data.allTimeSlices : baseSlices;
var slices = winId === 'all' ? allTimeSlices : baseSlices;
var daily182 = Array.isArray(data.daily182) ? data.daily182 : [];
var daily365 = Array.isArray(data.daily365) && data.daily365.length > 0 ? data.daily365 : daily182;
var todayKey = data.todayKey || (daily365.length ? daily365[daily365.length - 1].date : '');
var allBounds = (data.allTimeBounds && data.allTimeBounds.firstDate) ? data.allTimeBounds : { firstDate: (daily365.length ? daily365[0].date : todayKey), lastDate: todayKey, totalDays: daily365.length || 1 };
var winDaysMap = { today: 1, '7d': 7, '30d': 30, '90d': 90 };
var getWinBounds = function (w) {
if (w === 'today') return { min: todayKey, max: todayKey };
if (w === 'all') return { min: allBounds.firstDate || (daily365.length ? daily365[0].date : todayKey), max: todayKey };
var nDays = winDaysMap[w] || 30;
var sIdx = Math.max(0, daily365.length - nDays);
return { min: daily365[sIdx] ? daily365[sIdx].date : todayKey, max: todayKey };
};
var winBounds = getWinBounds(winId);
var winMinDate = winBounds.min;
var winMaxDate = winBounds.max;
var activeDaily = winId === 'all' ? daily365 : daily365.slice(-90);
var waveDailyBase = winId === 'all' ? daily365 : (winId === '90d' ? daily365.slice(-90) : (winId === '30d' ? daily365.slice(-30) : daily365.slice(-15)));
var inWindow = function (dateStr) {
if (!dateStr) return false;
if (winId === 'today') return dateStr === todayKey;
if (winId === 'all') return dateStr <= winMaxDate;
return dateStr >= winMinDate && dateStr <= winMaxDate;
};
var effRangeStart = rangeStart && rangeStart >= winMinDate && rangeStart <= winMaxDate ? rangeStart : '';
var effRangeEnd = rangeEnd && rangeEnd >= winMinDate && rangeEnd <= winMaxDate ? rangeEnd : '';
if (effRangeStart && effRangeEnd && effRangeStart > effRangeEnd) {
var tmpR = effRangeStart; effRangeStart = effRangeEnd; effRangeEnd = tmpR;
}
var hasCustomRange = Boolean(effRangeStart || effRangeEnd);
var matchesDateFilter = function (dateStr) {
if (!inWindow(dateStr)) return false;
if (selDate) return dateStr === selDate;
if (hasCustomRange) {
if (effRangeStart && dateStr < effRangeStart) return false;
if (effRangeEnd && dateStr > effRangeEnd) return false;
}
return true;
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
var buildDayViewItem = function (d) {
var hit = dayAggMap[d.date] || { uncached: 0, cacheRead: 0, cacheWrite: 0, output: 0, requests: 0 };
return {
date: d.date,
ts: d.ts,
inWindow: matchesDateFilter(d.date),
val: metricValue(hit, metric),
uncachedInputTokens: hit.uncached,
cacheReadTokens: hit.cacheRead,
outputTokens: hit.output,
totalTokens: hit.uncached + hit.cacheRead + hit.cacheWrite + hit.output,
requests: hit.requests
};
};
var heatmapDays = activeDaily.map(buildDayViewItem);
var waveDays = waveDailyBase.map(buildDayViewItem);
var streakDays = 0;
for (var k = daily365.length - 1; k >= 0; k--) {
var sdHit = dayAggMap[daily365[k].date];
if (sdHit && sdHit.requests > 0) streakDays += 1;
else if (k < daily365.length - 1) break;
}
var totUnc = 0, totCR = 0, totCW = 0, totOut = 0, totReas = 0, totReq = 0;
var activeDaySet = {};
var peakDay = { date: '—', val: 0 };
var dayTotalsInFilter = {};
var groupMap = {};
for (var idx = 0; idx < slices.length; idx++) {
var row = slices[idx];
if (!matchesDateFilter(row.date)) continue;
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
var scopeMainCount = meta.mainSessionCount;
var scopeSubCount = meta.subagentSessionCount;
var scopeTotalCount = meta.attributedSessions;
var activeScopes = (winId === 'all' && Array.isArray(data.allTimeSessionScopes) && data.allTimeSessionScopes.length > 0) ? data.allTimeSessionScopes : data.sessionScopes;
if (Array.isArray(activeScopes) && activeScopes.length > 0) {
scopeMainCount = 0;
scopeSubCount = 0;
for (var sci = 0; sci < activeScopes.length; sci++) {
var sc = activeScopes[sci];
if (!sc || !Array.isArray(sc.combos)) continue;
var comboHit = false;
for (var sdi = 0; sdi < sc.combos.length; sdi++) {
var parts = String(sc.combos[sdi]).split('|');
var dKey = parts[0] || '';
var mKey = parts[1] || '';
var pKey = parts[2] || '';
if (!matchesDateFilter(dKey)) continue;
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
var hBuckets = [];
for (var hbi = 0; hbi < 24; hbi++) {
hBuckets.push({ hour: hbi, uncached: 0, cacheRead: 0, cacheWrite: 0, output: 0, requests: 0, val: 0, total: 0 });
}
var activeHourlySlices = (winId === 'all' && Array.isArray(data.allTimeHourlySlices) && data.allTimeHourlySlices.length > 0) ? data.allTimeHourlySlices : data.hourlySlices;
var hasHourlySlices = Array.isArray(activeHourlySlices) && activeHourlySlices.length > 0;
if (hasHourlySlices) {
for (var hsi = 0; hsi < activeHourlySlices.length; hsi++) {
var hsl = activeHourlySlices[hsi];
if (!hsl || !matchesDateFilter(hsl.date)) continue;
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
return {
daily365: daily365, todayKey: todayKey, winDaysMap: winDaysMap, getWinBounds: getWinBounds,
winMinDate: winMinDate, winMaxDate: winMaxDate, activeDaily: activeDaily,
effRangeStart: effRangeStart, effRangeEnd: effRangeEnd, hasCustomRange: hasCustomRange,
heatmapDays: heatmapDays, waveDays: waveDays, streakDays: streakDays,
totUnc: totUnc, totCR: totCR, totCW: totCW, totOut: totOut, totReas: totReas, totReq: totReq, totIn: totIn,
avgHitRate: avgHitRate, mainVal: mainVal, activeDaysCount: activeDaysCount, avgPerActiveDay: avgPerActiveDay,
peakDay: peakDay, groupRows: groupRows, maxGroupVal: maxGroupVal, mainLabelKey: mainLabelKey,
scopeMainCount: scopeMainCount, scopeSubCount: scopeSubCount, scopeTotalCount: scopeTotalCount,
hBuckets: hBuckets, hasHourlySlices: hasHourlySlices, hPeakHour: hPeakHour, hPeakVal: hPeakVal,
hTotalVal: hTotalVal, hTokensArr: hTokensArr, hNightSharePct: hNightSharePct
};
};
var derived = typeof react.useMemo === 'function'
? react.useMemo(computeDerived, [data, winId, metric, selDate, rangeStart, rangeEnd, selModel, modelTab])
: computeDerived();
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
var daily365 = derived.daily365, todayKey = derived.todayKey, winDaysMap = derived.winDaysMap, getWinBounds = derived.getWinBounds;
var winMinDate = derived.winMinDate, winMaxDate = derived.winMaxDate, activeDaily = derived.activeDaily;
var effRangeStart = derived.effRangeStart, effRangeEnd = derived.effRangeEnd, hasCustomRange = derived.hasCustomRange;
var heatmapDays = derived.heatmapDays, waveDays = derived.waveDays, streakDays = derived.streakDays;
var totUnc = derived.totUnc, totCR = derived.totCR, totCW = derived.totCW, totOut = derived.totOut, totReas = derived.totReas, totReq = derived.totReq, totIn = derived.totIn;
var avgHitRate = derived.avgHitRate, mainVal = derived.mainVal, activeDaysCount = derived.activeDaysCount, avgPerActiveDay = derived.avgPerActiveDay;
var peakDay = derived.peakDay, groupRows = derived.groupRows, maxGroupVal = derived.maxGroupVal, mainLabelKey = derived.mainLabelKey;
var scopeMainCount = derived.scopeMainCount, scopeSubCount = derived.scopeSubCount, scopeTotalCount = derived.scopeTotalCount;
var hBuckets = derived.hBuckets, hasHourlySlices = derived.hasHourlySlices, hPeakHour = derived.hPeakHour, hPeakVal = derived.hPeakVal;
var hTotalVal = derived.hTotalVal, hTokensArr = derived.hTokensArr, hNightSharePct = derived.hNightSharePct;
var handleSelectDay = function (dStr) {
setSelDate(dStr);
if (dStr) {
setRangeStart('');
setRangeEnd('');
}
};
var handleRangeStartChange = function (val) {
setSelDate('');
if (!val) { setRangeStart(''); return; }
var clamped = val < winMinDate ? winMinDate : (val > winMaxDate ? winMaxDate : val);
setRangeStart(clamped);
if (rangeEnd && clamped > rangeEnd) setRangeEnd(clamped);
};
var handleRangeEndChange = function (val) {
setSelDate('');
if (!val) { setRangeEnd(''); return; }
var clamped = val < winMinDate ? winMinDate : (val > winMaxDate ? winMaxDate : val);
setRangeEnd(clamped);
if (rangeStart && clamped < rangeStart) setRangeStart(clamped);
};
var handleWinChange = function (nextWin) {
setWinId(nextWin);
var nb = getWinBounds(nextWin);
if (selDate && (selDate < nb.min || selDate > nb.max)) setSelDate('');
if (rangeStart) {
if (rangeStart < nb.min || rangeStart > nb.max) setRangeStart('');
}
if (rangeEnd) {
if (rangeEnd < nb.min || rangeEnd > nb.max) setRangeEnd('');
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
items: [['total', t('mTotal')], ['weighted', t('mWeighted')], ['net', t('mNet')], ['calls', t('mCalls')]],
value: metric,
onChange: setMetric
}),
react.createElement(SegmentedControl, {
items: [['today', t('wToday')], ['7d', t('w7d')], ['30d', t('w30d')], ['90d', t('w90d')], ['all', t('wAll')]],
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
var hasFilter = Boolean(selDate || selModel || hasCustomRange);
var filterBar = react.createElement('div', { style: Object.assign({}, S.filterBar, { flexWrap: 'wrap', gap: '8px', position: 'relative', zIndex: 25 }) },
react.createElement('span', { style: { fontWeight: '600', color: 'var(--dsw-alias-label-secondary)' } }, t('filterPrefix')),
react.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '2px 8px', borderRadius: '9px', background: 'var(--dsw-alias-bg-layer-2, #F1ECEE)', border: '1px solid var(--dsw-alias-border-l1, #E5DDE0)' } },
react.createElement('span', { style: { fontSize: '11.5px', color: 'var(--dsw-alias-label-tertiary)' } }, t('rangeLabel')),
react.createElement(NcmDatePicker, {
t: t,
value: effRangeStart,
min: winMinDate,
max: effRangeEnd || winMaxDate,
rangeStart: effRangeStart,
rangeEnd: effRangeEnd,
placeholder: t('dateStartPh'),
disabled: winId === 'today',
onChange: handleRangeStartChange
}),
react.createElement('span', { style: { fontSize: '11px', color: 'var(--dsw-alias-label-tertiary)' } }, t('rangeTo')),
react.createElement(NcmDatePicker, {
t: t,
value: effRangeEnd,
min: effRangeStart || winMinDate,
max: winMaxDate,
rangeStart: effRangeStart,
rangeEnd: effRangeEnd,
placeholder: t('dateEndPh'),
disabled: winId === 'today',
onChange: handleRangeEndChange
})
),
!hasFilter ? react.createElement('span', { style: { fontSize: '11.5px', color: 'var(--dsw-alias-label-tertiary)' } }, fmtTpl(t('rangeLimitHint'), { min: winMinDate, max: winMaxDate })) : null,
selDate ? react.createElement('button', { style: S.filterChip, onClick: function () { setSelDate(''); } }, fmtTpl(t('chipDate'), { v: selDate })) : null,
hasCustomRange ? react.createElement('button', { style: S.filterChip, onClick: function () { setRangeStart(''); setRangeEnd(''); } }, fmtTpl(t('chipRange'), { s: effRangeStart || winMinDate, e: effRangeEnd || winMaxDate })) : null,
selModel ? react.createElement('button', { style: S.filterChip, onClick: function () { setSelModel(''); } }, fmtTpl(t('chipModel'), { v: selModel })) : null,
hasFilter ? react.createElement('button', { style: { marginLeft: 'auto', border: 'none', background: 'transparent', color: '#EC4141', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }, onClick: function () { setSelDate(''); setRangeStart(''); setRangeEnd(''); setSelModel(''); } }, t('clearFilter')) : null
);
var mainFormulaKey = metric === 'total' ? 'kpiFormulaTotal' : metric === 'net' ? 'kpiFormulaNet' : metric === 'calls' ? 'kpiFormulaCalls' : 'kpiFormulaWeighted';
var kpiCards = react.createElement('div', { style: S.kpiGrid },
react.createElement('div', {
className: 'ncm-kpi-card', style: Object.assign({}, S.kpiCard, { zIndex: kpiTip === 'main' ? 40 : 1 }),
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
className: 'ncm-kpi-card', style: Object.assign({}, S.kpiCard, { zIndex: kpiTip === 'hit' ? 40 : 1 }),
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
className: 'ncm-kpi-card', style: Object.assign({}, S.kpiCard, { zIndex: kpiTip === 'active' ? 40 : 1 }),
onMouseEnter: function () { setKpiTip('active'); },
onMouseLeave: function () { setKpiTip(''); }
},
react.createElement('div', { style: S.kpiLabel }, t('kpiActive')),
kpiTip === 'active' ? react.createElement('div', {
className: 'ncm-hover-tip', style: Object.assign({}, S.hoverTip, { left: '12px', bottom: 'calc(100% + 6px)', width: '280px' })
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
className: 'ncm-kpi-card', style: Object.assign({}, S.kpiCard, { zIndex: kpiTip === 'scope' ? 40 : 1 }),
onMouseEnter: function () { setKpiTip('scope'); },
onMouseLeave: function () { setKpiTip(''); }
},
react.createElement('div', { style: S.kpiLabel }, t('kpiScope')),
kpiTip === 'scope' ? react.createElement('div', {
className: 'ncm-hover-tip', style: Object.assign({}, S.hoverTip, { right: '12px', bottom: 'calc(100% + 6px)', width: '280px' })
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
items: [['grid', t('tabGrid')], ['trend15', t('tabTrend15')]],
value: chartTab === 'grid' ? 'grid' : 'trend15',
onChange: setChartTab
})
),
react.createElement('p', { style: S.cardSub }, t('secDailyHint')),
chartTab === 'grid'
? react.createElement(HeatmapGrid, { t: t, days: heatmapDays, metric: metric, selectedDate: selDate, onSelectDate: handleSelectDay, streakDays: streakDays, avgPerActiveDay: avgPerActiveDay, activeDaysCount: activeDaysCount, peakDay: peakDay, winId: winId })
: react.createElement(Trend15Chart, { t: t, days: waveDays, winId: winId, selectedDate: selDate, onSelectDate: handleSelectDay })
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
(function () {
var cW = 680, cH = 122, cPadL = 16, cPadR = 16, cPadT = 14, cPadB = 22;
var cPlotW = cW - cPadL - cPadR, cPlotH = cH - cPadT - cPadB;
var baseY = cPadT + cPlotH;
var pts = hBuckets.map(function (hb, i) {
var px = cPadL + (i / 23) * cPlotW;
var py = baseY - (hb.val > 0 ? Math.max(2, (hb.val / hMax) * cPlotH) : 0);
return { x: px, y: py, hb: hb };
});
var lineD = 'M ' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1);
for (var pi = 0; pi < pts.length - 1; pi++) {
var p0 = pts[Math.max(0, pi - 1)];
var p1 = pts[pi];
var p2 = pts[pi + 1];
var p3 = pts[Math.min(pts.length - 1, pi + 2)];
var cp1x = p1.x + (p2.x - p0.x) / 6;
var cp1y = Math.max(cPadT, Math.min(baseY, p1.y + (p2.y - p0.y) / 6));
var cp2x = p2.x - (p3.x - p1.x) / 6;
var cp2y = Math.max(cPadT, Math.min(baseY, p2.y - (p3.y - p1.y) / 6));
lineD += ' C ' + cp1x.toFixed(1) + ' ' + cp1y.toFixed(1) + ', ' + cp2x.toFixed(1) + ' ' + cp2y.toFixed(1) + ', ' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1);
}
var areaD = lineD + ' L ' + pts[pts.length - 1].x.toFixed(1) + ' ' + baseY.toFixed(1) + ' L ' + pts[0].x.toFixed(1) + ' ' + baseY.toFixed(1) + ' Z';
var stepX = cPlotW / 23;
var hovPt = (hoverHour >= 0 && hoverHour < 24) ? pts[hoverHour] : null;
var peakPt = (hPeakHour >= 0 && hPeakHour < 24 && hPeakVal > 0) ? pts[hPeakHour] : null;
return react.createElement('svg', { viewBox: '0 0 ' + cW + ' ' + cH, style: { width: '100%', height: 'auto', display: 'block', overflow: 'visible', marginTop: '4px' } },
react.createElement('defs', null,
react.createElement('linearGradient', { id: 'ncmHourlyAreaGrad', x1: '0', y1: '0', x2: '0', y2: '1' },
react.createElement('stop', { offset: '0%', stopColor: '#EC4141', stopOpacity: '0.28' }),
react.createElement('stop', { offset: '100%', stopColor: '#EC4141', stopOpacity: '0.02' })
)
),
react.createElement('line', { x1: cPadL, y1: cPadT, x2: cW - cPadR, y2: cPadT, stroke: 'var(--dsw-alias-border-l1)', strokeDasharray: '3 3' }),
react.createElement('line', { x1: cPadL, y1: cPadT + cPlotH / 2, x2: cW - cPadR, y2: cPadT + cPlotH / 2, stroke: 'var(--dsw-alias-border-l1)', strokeDasharray: '3 3', opacity: '0.6' }),
react.createElement('line', { x1: cPadL, y1: baseY, x2: cW - cPadR, y2: baseY, stroke: 'var(--dsw-alias-border-l2)' }),
react.createElement('path', { d: areaD, fill: 'url(#ncmHourlyAreaGrad)' }),
react.createElement('path', { d: lineD, fill: 'none', stroke: '#EC4141', strokeWidth: '2.2', strokeLinecap: 'round', strokeLinejoin: 'round' }),
hovPt ? react.createElement('line', { x1: hovPt.x, y1: cPadT, x2: hovPt.x, y2: baseY, stroke: 'rgba(236,65,65,0.45)', strokeDasharray: '3 3', strokeWidth: '1.2' }) : null,
peakPt ? react.createElement('circle', { cx: peakPt.x, cy: peakPt.y, r: '3.6', fill: '#EC4141', stroke: 'var(--dsw-alias-card-fill, #FCFBFB)', strokeWidth: '1.8' }) : null,
hovPt ? react.createElement('circle', { cx: hovPt.x, cy: hovPt.y, r: '5', fill: '#EC4141', stroke: 'var(--dsw-alias-card-fill, #FCFBFB)', strokeWidth: '2', style: { filter: 'drop-shadow(0 2px 6px rgba(236,65,65,0.45))' } }) : null,
pts.map(function (pt, idx) {
var isPeak = idx === hPeakHour && hPeakVal > 0;
var isHov = idx === hoverHour;
return react.createElement('g', {
key: idx,
onMouseEnter: function () { setHoverHour(idx); },
onMouseLeave: function () { setHoverHour(-1); },
style: { cursor: 'pointer' }
},
react.createElement('rect', { x: pt.x - stepX / 2, y: cPadT, width: stepX, height: cPlotH + cPadB, fill: 'transparent' }),
(idx % 3 === 0 || idx === 23 || isPeak || isHov)
? react.createElement('text', { x: pt.x, y: cH - 5, textAnchor: 'middle', fontSize: '10', fontWeight: (isPeak || isHov) ? '700' : '400', fill: (isPeak || isHov) ? '#EC4141' : 'var(--dsw-alias-label-tertiary)' }, String(idx).padStart(2, '0'))
: null
);
})
);
})()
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
updateBanner, header, ctrlBar, kpiCards, hourlyCard, filterBar, dailyCard, modelCard, updateBar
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
return module.exports;}});
