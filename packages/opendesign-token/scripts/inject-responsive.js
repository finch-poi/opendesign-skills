import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'url';

import {genCss, genSnippets} from './generate-grid-css.js';

import config from '../tokens/responsive-token.json' with { type: 'json' };

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const gridSnippetsFile = path.resolve(__dirname, '../code-snippets/responsive.token.code-snippets')
const themesDir = path.resolve(__dirname, '../themes');
const outputFile = path.join(themesDir, 'responsive.token.css');

// --- 从 JSON 配置生成 CSS ---

const typeMap = {
  font_size: 'font',
  line_height: 'font',
  gap: 'gap',
  radius: 'size',
  icon_size: 'size',
};

function buildComment(row, v) {
  const type = typeMap[v.group] || 'size';
  return [
    '  /**',
    `   * @name ${row.name}`,
    `   * @type ${type}`,
    `   * @group ${v.group}`,
    `   * @description ${row.description}`,
    '   */',
  ].join('\n');
}

// 找到没有 media 属性的断点作为基础 :root 值（Phone/pad竖屏）
const baseIdx = config.breakpoints.findIndex((bp) => !bp.media);

// 基础 :root 块
let css = '/* responsive tokens */\n:root {\n';
for (const group of config.groups) {
  for (const row of group.rows) {
    for (const v of row.vars) {
      css += buildComment(row, v) + '\n';
      css += `  ${v.key}: ${v.values[baseIdx]};\n`;
    }
  }
}
css += '}\n';

// 有 media 属性的断点生成 @media 块
for (let i = 0; i < config.breakpoints.length; i++) {
  if (i === baseIdx) continue;
  const bp = config.breakpoints[i];
  css += `\n/* ${bp.label}: ${bp.range} */\n`;
  css += `@media ${bp.media} {\n  :root {\n`;
  for (const group of config.groups) {
    for (const row of group.rows) {
      for (const v of row.vars) {
        css += `    ${v.key}: ${v.values[i]};\n`;
      }
    }
  }
  css += '  }\n}\n';
}

// --- 编译栅格并追加到 CSS ---
css += '\n/* grid tokens */\n' + genCss() + '\n';
fs.writeFileSync(gridSnippetsFile, genSnippets(), 'utf-8');

fs.writeFileSync(outputFile, css, 'utf-8');
console.log('responsive.token.css generated');

// --- 注入 @import 到 theme 文件 ---

const importLine = `@import './responsive.token.css';\n`;
const files = fs.readdirSync(themesDir).filter((f) => f.endsWith('.token.css') && f !== 'responsive.token.css');

for (const file of files) {
  const filePath = path.join(themesDir, file);
  const content = fs.readFileSync(filePath, 'utf-8');

  if (!content.includes(importLine.trim())) {
    fs.writeFileSync(filePath, importLine + content, 'utf-8');
    console.log(`injected @import into ${file}`);
  } else {
    console.log(`${file} already has @import, skipped`);
  }
}
