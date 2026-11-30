/*
 * dsh-theme-netease-red — 客户端主题模块（网易云音乐标准红，零冲突精简版）
 *
 * 严格遵守零伪元素冲突约定：
 * - 不占用 body::before / body::after（兼容壁纸插件）
 * - 不占用 [data-row-key]::before / ::after 与 [data-chat-running]::after（兼容侧栏与状态插件）
 * - 清理全部未使用的 .ncm-pop-* 死样式
 * - 所有动画均受 @media (prefers-reduced-motion: reduce) 控制
 */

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

	// 左侧栏激活态仅用 inset box-shadow，零伪元素占用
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

	// 音乐动效（严格在 prefers-reduced-motion 下统一关闭）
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

	// 收纳 dsh-plugin-save-token 原生底栏胶囊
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
