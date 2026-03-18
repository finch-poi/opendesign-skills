<script setup lang="ts">
import { ref } from 'vue';
import responsiveConfig from '@opensig/opendesign-token/tokens/responsive-token.json';

document.title = 'Responsive Token';

const { breakpoints, groups: tokenGroups } = responsiveConfig;

const currentNav = ref(0);

// 复制变量名到剪贴板
const copiedKey = ref('');
let copiedTimer: ReturnType<typeof setTimeout> | undefined;

const copyVar = async (key: string) => {
  try {
    await navigator.clipboard.writeText(`var(${key})`);
    copiedKey.value = key;
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => { copiedKey.value = ''; }, 1500);
  } catch {
    // fallback
    const ta = document.createElement('textarea');
    ta.value = `var(${key})`;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    copiedKey.value = key;
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => { copiedKey.value = ''; }, 1500);
  }
};

// 字号行对应的行高变量（font_size → line_height）
const getLineHeightVar = (row: typeof tokenGroups[number]['rows'][number], fsVar: typeof row.vars[number]) => {
  return row.vars.find((v) => v.key === fsVar.key.replace('font_size', 'line_height'));
};
</script>

<template>
  <div class="responsive-page">
    <div class="responsive-body">
      <div class="responsive-nav">
        <h2>Responsive Token</h2>
        <div
          v-for="(group, idx) in tokenGroups"
          :key="group.type"
          class="nav-item"
          :class="{ active: idx === currentNav }"
          @click="currentNav = idx"
        >
          {{ group.title }}
        </div>
      </div>
      <div class="responsive-content">
        <div
          v-for="(group, gIdx) in tokenGroups"
          :key="group.type"
          v-show="gIdx === currentNav"
          class="token-group"
        >
          <h3>{{ group.title }}</h3>
          <table class="token-table">
            <thead>
              <tr>
                <th class="col-name">名称</th>
                <th class="col-var">变量</th>
                <th
                  v-for="bp in breakpoints"
                  :key="bp.label"
                  class="col-bp"
                >
                  <div>{{ bp.label }}</div>
                  <div class="bp-range">{{ bp.range }}</div>
                </th>
              </tr>
            </thead>
            <tbody>
              <!-- 文字组：字号+行高合并为一行 -->
              <template v-if="group.type === 'font'">
                <template v-for="row in group.rows" :key="row.name">
                  <tr
                    v-for="v in row.vars.filter((v) => v.key.includes('font_size'))"
                    :key="v.key"
                    class="token-row"
                  >
                    <td class="col-name">{{ row.name }}</td>
                    <td class="col-var">
                      <code class="copyable" :class="{ copied: copiedKey === v.key }" @click="copyVar(v.key)">
                        {{ v.key }}
                      </code>
                      <br />
                      <template v-if="getLineHeightVar(row, v)">
                        <code
                          class="copyable"
                          :class="{ copied: copiedKey === getLineHeightVar(row, v)!.key }"
                          @click="copyVar(getLineHeightVar(row, v)!.key)"
                        >
                          {{ getLineHeightVar(row, v)!.key }}
                        </code>
                      </template>
                    </td>
                    <td
                      v-for="(bp, bpIdx) in breakpoints"
                      :key="bp.label"
                      class="col-bp"
                    >
                      <div>
                        <span>{{ v.values[bpIdx] }}</span>
                        <template v-if="getLineHeightVar(row, v)">
                          / {{ getLineHeightVar(row, v)!.values[bpIdx] }}
                        </template>
                      </div>
                      <span
                        class="preview-text"
                        :style="{
                          fontSize: v.values[bpIdx],
                          lineHeight: getLineHeightVar(row, v) ? getLineHeightVar(row, v)!.values[bpIdx] : undefined
                        }"
                      >Aa</span>
                    </td>
                  </tr>
                </template>
              </template>

              <!-- 其他组：逐行展示 -->
              <template v-else>
                <template v-for="row in group.rows" :key="row.name">
                  <tr
                    v-for="(v, vIdx) in row.vars"
                    :key="v.key"
                    class="token-row"
                  >
                    <td
                      v-if="vIdx === 0"
                      class="col-name"
                      :rowspan="row.vars.length"
                    >
                      {{ row.name }}
                    </td>
                    <td class="col-var">
                      <code class="copyable" :class="{ copied: copiedKey === v.key }" @click="copyVar(v.key)">
                        {{ v.key }}
                      </code>
                    </td>
                    <td
                      v-for="(bp, bpIdx) in breakpoints"
                      :key="bp.label"
                      class="col-bp"
                    >
                      <div>{{ v.values[bpIdx] }}</div>
                      <template v-if="group.type === 'gap'">
                        <div class="preview-gap">
                          <div class="preview-gap-box"></div>
                          <div class="preview-gap-space" :style="{ height: v.values[bpIdx] }"></div>
                          <div class="preview-gap-box"></div>
                        </div>
                      </template>
                      <template v-if="group.type === 'radius'">
                        <div
                          class="preview-radius"
                          :style="{ borderRadius: v.values[bpIdx] }"
                        ></div>
                      </template>
                      <template v-if="group.type === 'icon'">
                        <div class="preview-icon" :style="{ fontSize: v.values[bpIdx] }">
                          <svg viewBox="0 0 32 32" style="width: 1em; height: 1em;">
                            <path
                              fill="currentColor"
                              d="M14.667 4c5.891 0 10.667 4.776 10.667 10.667 0 2.464-.836 4.733-2.239 6.539l4.448 4.451-1.886 1.886-4.449-4.449a10.62 10.62 0 0 1-6.541 2.24C8.776 25.334 4 20.558 4 14.667S8.776 4 14.667 4zm0 2.667a8 8 0 1 0 0 16 8 8 0 0 0 0-16z"
                            />
                          </svg>
                        </div>
                      </template>
                    </td>
                  </tr>
                </template>
              </template>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.responsive-page {
  min-height: calc(100vh - 48px);
  background-color: #fff;
}
.responsive-body {
  display: flex;
}
.responsive-nav {
  background-color: #f9f9f9;
  position: sticky;
  top: 0;
  width: 120px;
  height: 100vh;
  flex-shrink: 0;

  h2 {
    text-align: center;
    padding: 24px 0 36px;
    margin: 0;
    background-color: #002fa7;
    color: #fff;
    letter-spacing: 2px;
    font-size: 16px;
  }
}
.nav-item {
  text-align: center;
  font-size: 18px;
  padding: 20px;
  cursor: pointer;
  color: #333;
  &.active {
    background-color: #c7d7ff;
  }
  &:hover:not(.active) {
    background-color: #e8edf5;
  }
}
.responsive-content {
  flex: 1;
  padding: 24px 32px;
  overflow: auto;
  height: 100vh;
}
.token-group {
  h3 {
    font-size: 20px;
    color: #333;
    margin: 0 0 16px;
    padding-bottom: 8px;
    border-bottom: 2px solid #002fa7;
  }
}
.token-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  margin-bottom: 32px;

  th, td {
    padding: 10px 12px;
    border: 1px solid #e8eaed;
    text-align: center;
    vertical-align: middle;
  }
  thead th {
    background-color: #f4f5f7;
    color: #333;
    font-weight: 600;
    position: sticky;
    top: 0;
    z-index: 1;
  }
}
.col-name {
  text-align: left !important;
  vertical-align: top;
  font-weight: 500;
  color: #333;
}
.col-var {
  text-align: left !important;
  vertical-align: top;
  code {
    font-size: 12px;
    color: #555;
    background: #f0f1f3;
    padding: 2px 6px;
    border-radius: 3px;
    white-space: nowrap;
  }
  .copyable {
    cursor: pointer;
    position: relative;
    transition: background-color 0.2s;
    &:hover {
      background-color: #e0e5ec;
    }
    &.copied {
      background-color: #d4edda;
      color: #28a745;
    }
    &.copied::after {
      content: 'Copied!';
      position: absolute;
      left: calc(100% + 6px);
      top: 50%;
      transform: translateY(-50%);
      font-size: 11px;
      color: #28a745;
      white-space: nowrap;
      pointer-events: none;
    }
  }
}
.col-bp {
  min-width: 80px;
  color: #555;
  .bp-range {
    font-size: 11px;
    color: #999;
    font-weight: 400;
    margin-top: 2px;
  }
}
.token-row:hover {
  background-color: #fafbfc;
}
.preview-text {
  display: block;
  margin-top: 6px;
  color: #333;
  white-space: nowrap;
}
.preview-gap {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 6px;
}
.preview-gap-box {
  width: 40px;
  height: 12px;
  background-color: #c7d7ff;
  border-radius: 2px;
}
.preview-gap-space {
  background-color: #eef2ff;
  width: 40px;
}
.preview-radius {
  width: 48px;
  height: 48px;
  border: 2px solid #002fa7;
  margin: 6px auto 0;
}
.preview-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 6px;
  color: #555;
}
</style>
