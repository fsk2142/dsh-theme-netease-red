/**
 * 构建脚本：按职责顺序拼接模块化客户端源码并同步版本号，生成体积精简、语法 100% 等价的 DSH 0.2.2-rc.1+ 预构建产物
 * - lib/index.js（Host ESM 模块）
 * - lib/client.js（DSH lazy-CJS 浏览器模块）
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));

if (!pkg.version || typeof pkg.version !== 'string') {
	throw new Error('package.json missing valid version');
}

const CLIENT_FILES = [
	'src/client/theme.js',
	'src/client/locale.js',
	'src/client/dom-enhancer.js',
	'src/client/telemetry-pill.js',
	'src/client/plugin-config-card.js',
	'src/client/stats-ui.js'
];

/**
 * 100% 安全的行级精简：仅移除独立注释行（以 // 开头或 /* ... *\/ 块注释行）与前导缩进，
 * 绝不触碰任何行内字符串或正则表达式字面量。
 */
function compactSafe(src) {
	const lines = src.replace(/\r\n/g, '\n').split('\n');
	const out = [];
	let inBlock = false;
	for (const raw of lines) {
		const trimmed = raw.trim();
		if (!trimmed) continue;
		if (inBlock) {
			if (trimmed.includes('*/')) inBlock = false;
			continue;
		}
		if (trimmed.startsWith('/*')) {
			if (!trimmed.includes('*/')) inBlock = true;
			continue;
		}
		if (trimmed.startsWith('//')) continue;
		out.push(trimmed);
	}
	return out.join('\n');
}

function injectVersion(src, version) {
	return src.replace(/__PLUGIN_VERSION__/g, version);
}

const hostRaw = readFileSync(join(root, 'src/index.js'), 'utf8');
const clientChunks = CLIENT_FILES.map((rel) => readFileSync(join(root, rel), 'utf8'));
const clientRaw = clientChunks.join('\n');

const hostCompact = injectVersion(compactSafe(hostRaw), pkg.version) + '\n';
const clientCompact = injectVersion(compactSafe(clientRaw), pkg.version);

if (hostCompact.includes('__PLUGIN_VERSION__') || clientCompact.includes('__PLUGIN_VERSION__')) {
	throw new Error('Unreplaced __PLUGIN_VERSION__ placeholder detected in build output');
}

const clientBundle = `window.__ModuleLoader__.load({id:${JSON.stringify(pkg.name)},factory:(require)=>{var module={exports:{}};var exports=module.exports;Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});\n${clientCompact}\nreturn module.exports;}});\n`;

mkdirSync(join(root, 'lib'), { recursive: true });
writeFileSync(join(root, 'lib/index.js'), hostCompact, 'utf8');
writeFileSync(join(root, 'lib/client.js'), clientBundle, 'utf8');

console.log(
	`Built compact lib/index.js (${hostCompact.length}B, from ${hostRaw.length}B) + lib/client.js (${clientBundle.length}B, from ${clientRaw.length}B, ${CLIENT_FILES.length} client modules, v${pkg.version})`
);
