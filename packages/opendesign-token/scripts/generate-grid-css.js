import gridToken from '../tokens/grid-token.json' with { type: 'json' };

const {variablePrefix, maxColumnCount, breakpoints} = gridToken;

const breakpointMapHandler = (breakpoint) => {
  let css = ''
  const {minWidth, maxWidth, width, padding, gutter, columns, section} = breakpoint;
  const sectionSideDiffMultiple = (columns - section) / 2;
  let mediaQuery = '@media screen and ';
  const conditions = [];

  if (minWidth) conditions.push(`(min-width: ${minWidth}px)`);
  if (maxWidth) conditions.push(`(max-width: ${maxWidth}px)`);

  mediaQuery += conditions.join(' and ');

  css += `${mediaQuery} {\n`;
  css += '  :root {\n';
  css += `    /** 栅格整体外侧左右留白 */\n`;
  css += `    --${variablePrefix}-padding: ${padding};\n`;
  css += `    /** 当前像素下布局总宽 */\n`;
  css += `    --${variablePrefix}-layout-width: ${width};\n`;
  css += `    /** 一个水槽的宽度 */\n`;
  css += `    --${variablePrefix}-column-gutter: ${gutter};\n`;
  css += `    /** 栅格的总数量 */\n`;
  css += `    --${variablePrefix}-column-total: ${columns};\n`;
  css += `    /** 一个栅格的宽度 */\n`;
  css += `    --${variablePrefix}-column-width: calc(\n`;
  css += `      (var(--${variablePrefix}-layout-width) - var(--${variablePrefix}-padding) * 2 - var(--${variablePrefix}-column-gutter) * (var(--${variablePrefix}-column-total) - 1)) / var(--${variablePrefix}-column-total)\n`;
  css += `    );\n`;
  css += `    /** 全栅格的宽度 */\n`;
  css += `    --${variablePrefix}-full: calc(var(--${variablePrefix}-layout-width) - var(--${variablePrefix}-padding) * 2);\n`;
  css += `    /** 楼层正文宽度 */\n`;
  css += `    --${variablePrefix}-section-width: var(--${variablePrefix}-${section});\n`;
  css += `    /** 楼层左右留白 */\n`;
  css += `    --${variablePrefix}-section-padding: ${sectionSideDiffMultiple ? `calc(var(--${variablePrefix}-padding) + (var(--${variablePrefix}-column-width) + var(--${variablePrefix}-column-gutter)) * ${sectionSideDiffMultiple})` : `var(--${variablePrefix}-padding)`};\n`;
  css += '  }\n';
  css += '}\n\n';

  return css;
};

export const genCss = () => {
  // 构建CSS字符串
  let css = '';

  // 1. 生成断点对应的媒体查询和根变量
  css += breakpoints.map(breakpointMapHandler).join('');

  // 2. 生成1~maxColumnCount的列宽变量
  css += `:root {\n`;
  css += `  /** --${variablePrefix}-<number>: <number>个栅格的宽度 */\n`;
  css += `  --${variablePrefix}-1: var(--${variablePrefix}-column-width);\n`;

  for (let columnCount = 2; columnCount <= maxColumnCount; columnCount++) {
    const gutterCount = columnCount - 1;
    css += `  --${variablePrefix}-${columnCount}: calc(var(--${variablePrefix}-column-width) * ${columnCount} + var(--${variablePrefix}-column-gutter) * ${gutterCount});\n`;
  }

  css += '}\n\n';

  // 3. 生成栅格容器样式（替换变量前缀占位符）
  css += `
/** 应用本类名以将目标容器设置为页面中的栅格容器 */
.${variablePrefix}-container {
  display: flex;
  width: 100vw;
  max-width: 1920px;
  margin: 0 auto;
  padding-left: var(--${variablePrefix}-padding);
  padding-right: var(--${variablePrefix}-padding);
}
`;

  return css;
};

export const genSnippets = () => {
  return `{
  "Grid Container": {
    "prefix": "grid-container",
    "body": [
      "<div class=\\"${variablePrefix}-container\\">",
      "  $0",
      "</div>"
    ],
    "description": "生成栅格容器基础结构"
  },
  "Grid Column Width Variable": {
    "prefix": "grid-column-var",
    "body": [
      "width: var(--${variablePrefix}-\${1:1});"
    ],
    "description": "使用栅格列宽CSS变量（替换数字为需要的列数）"
  },
  "Grid Full Width Variable": {
    "prefix": "grid-full-var",
    "body": [
      "width: var(--${variablePrefix}-full);"
    ],
    "description": "使用栅格全宽CSS变量"
  },
  "Grid Column Gutter Variable": {
    "prefix": "grid-gutter-var",
    "body": [
      "margin-right: var(--${variablePrefix}-column-gutter);"
    ],
    "description": "使用栅格水槽宽度CSS变量"
  }
}`;
};
