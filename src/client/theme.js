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
	'--dsw-specific-input-major': dual('#FAFAFB', '#222228'),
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
	'  --ncm-composer-bg: #FAFAFB;',
	'  --ncm-composer-border: #DDDDE0;',
	'  --ncm-composer-bezel: #EFEFF2;',
	'  --ncm-composer-bezel-edge: rgba(0, 0, 0, 0.045);',
	'  --ncm-composer-highlight: #FFFFFF;',
	'}',
	'[data-theme="dark"], .dark, [data-color-scheme="dark"] {',
	'  --ncm-composer-bg: #222228;',
	'  --ncm-composer-border: #3A3A44;',
	'  --ncm-composer-bezel: rgba(255, 255, 255, 0.055);',
	'  --ncm-composer-bezel-edge: rgba(0, 0, 0, 0.36);',
	'  --ncm-composer-highlight: rgba(255, 255, 255, 0.06);',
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

	// 反重力同款灰底 (#FAFAFB) + 5px 柔和外框渲染（自动适配浅/暗双模式）
	'[data-composer-card]:not(' + ncmCssClass('cardWorkspaceTrigger') + ') {',
	'  letter-spacing: normal;',
	'  background-color: var(--ncm-composer-bg) !important;',
	'  border: 1px solid var(--ncm-composer-border) !important;',
	'  border-radius: 16px;',
	'  box-shadow: 0 0 0 5px var(--ncm-composer-bezel), 0 0 0 6px var(--ncm-composer-bezel-edge), inset 0 1px 0 var(--ncm-composer-highlight), 0 3px 12px rgba(0, 0, 0, 0.04) !important;',
	'  transition: box-shadow 0.18s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.18s ease, background-color 0.18s ease;',
	'}',
	'[data-composer-card] ' + ncmCssClass('input') + ' { min-height: 52px; background-color: transparent !important; }',
	'[data-composer-card]:not(' + ncmCssClass('cardWorkspaceTrigger') + '):focus-within {',
	'  border-color: rgba(236, 65, 65, 0.55) !important;',
	'  box-shadow: 0 0 0 5px rgba(236, 65, 65, 0.12), 0 0 0 6px rgba(236, 65, 65, 0.22), inset 0 1px 0 var(--ncm-composer-highlight), 0 6px 20px rgba(236, 65, 65, 0.12) !important;',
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
	// 流式音浪顶条流光 + 黑胶加速 + 侧栏正在播放呼吸光
	'@keyframes ncm-bar-wave { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }',
	'@keyframes ncm-playing-pulse { 0%, 100% { box-shadow: inset 3px 0 0 rgba(236, 65, 65, 0.45); } 50% { box-shadow: inset 3px 0 0 #EC4141; } }',
	'html[data-ncm-streaming="1"] .ncm-top-accent-bar {',
	'  background: linear-gradient(90deg, #C20C0C 0%, #EC4141 35%, #FFD1D1 50%, #EC4141 65%, #C20C0C 100%);',
	'  background-size: 200% 100%;',
	'  animation: ncm-bar-wave 1.8s linear infinite;',
	'}',
	// 输入框上边缘 3px 醒目律动音浪光条（流式输出时亮起，零伪元素）
	'html[data-ncm-streaming="1"] [data-composer-card]:not(' + ncmCssClass('cardWorkspaceTrigger') + ') {',
	'  background-image: linear-gradient(90deg, #C20C0C 0%, #EC4141 28%, #FF9E9E 46%, #FFFFFF 50%, #FF9E9E 54%, #EC4141 72%, #C20C0C 100%) !important;',
	'  background-size: 200% 3px !important;',
	'  background-repeat: repeat-x !important;',
	'  background-position: 0 0 !important;',
	'  animation: ncm-bar-wave 1.35s linear infinite !important;',
	'}',
	'html[data-ncm-streaming="1"] .ncm-vinyl-spin { animation-duration: 2.4s; }',

	// 1) 发送/停止按钮 -> 播放器播放 ▶ / 暂停 ❚❚ 键（零伪元素）
	'[data-ncm-play-btn="play"], [data-ncm-play-btn="stop"] {',
	'  background-repeat: no-repeat !important;',
	'  background-position: center !important;',
	'  background-size: 16px 16px !important;',
	'}',
	'[data-ncm-play-btn="play"] { background-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cpolygon%20points%3D%228%2C5.5%2019.5%2C12%208%2C18.5%22%20fill%3D%22%23FFFFFF%22%20stroke%3D%22%23FFFFFF%22%20stroke-width%3D%221.2%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E") !important; }',
	'[data-ncm-play-btn="stop"] { background-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%226.5%22%20y%3D%226%22%20width%3D%223.8%22%20height%3D%2212%22%20rx%3D%221.2%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Crect%20x%3D%2213.7%22%20y%3D%226%22%20width%3D%223.8%22%20height%3D%2212%22%20rx%3D%221.2%22%20fill%3D%22%23FFFFFF%22%2F%3E%3C%2Fsvg%3E") !important; }',
	'[data-ncm-play-btn="play"] svg, [data-ncm-play-btn="stop"] svg { opacity: 0 !important; }',

	// 2) 思考链折叠块「编曲中」红线左饰
	'[data-ncm-thinking-hdr="1"] {',
	'  border-left: 2px solid rgba(236, 65, 65, 0.52) !important;',
	'  padding-left: 8px !important;',
	'}',

	// 3) 空会话欢迎页居中黑胶唱机徽章（发送首条消息离开 hero 后自动消失）
	'[data-ncm-hero-vinyl="1"] {',
	'  background-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Ccircle%20cx%3D%2228%22%20cy%3D%2234%22%20r%3D%2222%22%20fill%3D%22rgba(29%2C29%2C34%2C0.08)%22%20stroke%3D%22rgba(236%2C65%2C65%2C0.45)%22%20stroke-width%3D%221.6%22%2F%3E%3Ccircle%20cx%3D%2228%22%20cy%3D%2234%22%20r%3D%2215.5%22%20fill%3D%22none%22%20stroke%3D%22rgba(236%2C65%2C65%2C0.22)%22%20stroke-width%3D%221%22%20stroke-dasharray%3D%226%204%22%2F%3E%3Ccircle%20cx%3D%2228%22%20cy%3D%2234%22%20r%3D%228.5%22%20fill%3D%22rgba(236%2C65%2C65%2C0.82)%22%2F%3E%3Ccircle%20cx%3D%2228%22%20cy%3D%2234%22%20r%3D%222.6%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Cpath%20d%3D%22M50%2014%20L50%2028%20L41%2039%22%20fill%3D%22none%22%20stroke%3D%22rgba(236%2C65%2C65%2C0.68)%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2214%22%20r%3D%223.2%22%20fill%3D%22%23EC4141%22%2F%3E%3C%2Fsvg%3E") !important;',
	'  background-repeat: no-repeat !important;',
	'  background-position: center 8px !important;',
	'  background-size: 52px 52px !important;',
	'  padding-top: 66px !important;',
	'}',

	// 4) 侧栏正在运行会话「正在播放」呼吸红条 + 迷你音阶
	'[data-ncm-now-playing="1"] {',
	'  animation: ncm-playing-pulse 1.6s ease-in-out infinite;',
	'  background-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2016%2016%22%3E%3Crect%20x%3D%222%22%20y%3D%227%22%20width%3D%222.6%22%20height%3D%227%22%20rx%3D%221.2%22%20fill%3D%22%23EC4141%22%2F%3E%3Crect%20x%3D%226.7%22%20y%3D%223%22%20width%3D%222.6%22%20height%3D%2211%22%20rx%3D%221.2%22%20fill%3D%22%23EC4141%22%2F%3E%3Crect%20x%3D%2211.4%22%20y%3D%225.5%22%20width%3D%222.6%22%20height%3D%228.5%22%20rx%3D%221.2%22%20fill%3D%22%23EC4141%22%2F%3E%3C%2Fsvg%3E") !important;',
	'  background-repeat: no-repeat !important;',
	'  background-position: calc(100% - 8px) center !important;',
	'  background-size: 13px 13px !important;',
	'}',

	// 5) 代码块标题栏音轨红线与唱片指示灯
	'[data-ncm-track-hdr="1"] {',
	'  border-top: 2px solid rgba(236, 65, 65, 0.42) !important;',
	'  background-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2012%2012%22%3E%3Ccircle%20cx%3D%226%22%20cy%3D%226%22%20r%3D%224.5%22%20fill%3D%22%231D1D22%22%20stroke%3D%22%23EC4141%22%20stroke-width%3D%221.2%22%2F%3E%3Ccircle%20cx%3D%226%22%20cy%3D%226%22%20r%3D%221.7%22%20fill%3D%22%23EC4141%22%2F%3E%3C%2Fsvg%3E") !important;',
	'  background-repeat: no-repeat !important;',
	'  background-position: 10px center !important;',
	'  background-size: 11px 11px !important;',
	'  padding-left: 26px !important;',
	'}',

	// 6) 工具调用卡片「音轨执行」左边与运行脉动
	'@keyframes ncm-tool-pulse { 0%, 100% { border-left-color: rgba(236, 65, 65, 0.35); } 50% { border-left-color: #EC4141; } }',
	'@keyframes ncm-heart-pop { 0% { transform: scale(1); } 45% { transform: scale(1.24); } 100% { transform: scale(1); } }',
	'[class*="_toolCall"], [class*="_toolCard"], [data-tool-call] {',
	'  border-left: 2px solid rgba(236, 65, 65, 0.38) !important;',
	'}',
	'[class*="_toolCall"][class*="_running"], [class*="_toolCard"][class*="_running"], [data-tool-call][data-status="running"] {',
	'  animation: ncm-tool-pulse 1.5s ease-in-out infinite;',
	'}',

	// 7) Markdown 引用块「歌词本 / 乐评引用」质感（纯 background-image 双音符水印，零伪元素）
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

	// 8) 新建会话按钮「新曲目」唱片光晕与按压回弹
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

	// 9) 模型选择器 / 权限标签「SQ / Hi-Res 音质微章」风格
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

	// 10) 回复操作栏点赞按钮「云村红心」悬停与弹跳动效
	'button[aria-label*="赞" i]:hover, button[aria-label*="like" i]:hover, button[aria-label*="thumbs up" i]:hover,',
	'button[aria-label*="赞" i][aria-pressed="true"], button[aria-label*="like" i][aria-pressed="true"] {',
	'  color: #EC4141 !important;',
	'}',
	'button[aria-label*="赞" i]:active, button[aria-label*="like" i]:active, button[aria-label*="thumbs up" i]:active {',
	'  animation: ncm-heart-pop 0.28s ease;',
	'}',

	'@media (prefers-reduced-motion: reduce) { .ncm-vinyl-spin, .ncm-eq-bar, .ncm-capsule-popover, .ncm-top-accent-bar, [data-ncm-now-playing="1"], [data-composer-card], [class*="_toolCall"], [class*="_toolCard"], [data-tool-call], button[aria-label*="赞" i], button[aria-label*="like" i] { animation: none !important; } }',

	'.ncm-playhead-bar { position: relative; overflow: visible; }',
	'.ncm-playhead-dot { position: absolute; top: 50%; right: -4px; width: 9px; height: 9px; border-radius: 50%; background: #FFFFFF; border: 2px solid #EC4141; transform: translateY(-50%); box-shadow: 0 0 6px rgba(236, 65, 65, 0.55); }',

	// 收纳 dsh-plugin-save-token 原生底栏胶囊
	'html[data-ncm-hide-st-strip="1"] .st-strip { display: none; }',

	// 本插件胶囊开启时自动隐藏官方重复的上下文占用环（关闭胶囊时立即恢复）
	'html[data-ncm-hide-official-ctx="1"] [data-ncm-official-ctx="1"],',
	'html[data-ncm-hide-official-ctx="1"] [data-composer-seat] button[aria-label*="上下文"],',
	'html[data-ncm-hide-official-ctx="1"] [data-composer-seat] button[aria-label*="context" i] { display: none !important; }',

	// 工作区文件夹黑胶唱片图标（展开=完整黑胶，折叠=半露在唱片袋里的黑胶；零伪元素占用）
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
	'  font-family: var(--dsw-font-family);',
	'  user-select: none;',
	'}',
	'.ncm-capsule-pill {',
	'  display: inline-flex;',
	'  align-items: center;',
	'  gap: 6px;',
	'  height: 25px;',
	'  margin-top: -1px;',
	'  padding: 0 11px 0 7px;',
	'  border-radius: 0 0 11px 11px;',
	'  border: 1px solid var(--ncm-composer-border, #DDDDE0);',
	'  border-top-color: transparent;',
	'  background: var(--ncm-composer-bg, #FAFAFB);',
	'  box-shadow: 0 2px 0 3px var(--ncm-composer-bezel, #EFEFF2), 0 3px 8px rgba(0, 0, 0, 0.04);',
	'  color: var(--dsw-alias-label-secondary, #434343);',
	'  font-size: 11.5px;',
	'  line-height: 1;',
	'  font-variant-numeric: tabular-nums;',
	'  cursor: pointer;',
	'  white-space: nowrap;',
	'  transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;',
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
	'  width: 448px;',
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
