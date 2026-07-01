## 0.1.1

> **升级检查清单**：本版本对鸿蒙字体做了分片改造，存在破坏性变更，升级前请逐项确认（详见下方 BREAKING CHANGES）：
>
> - [ ] **字体族更名**：硬编码(若无硬编码则无需关心)的 `font-family: "HarmonyOS"` 或 `HarmonyOS-Hans` 改为 `'HarmonyOS Sans SC'`，或用 `var(--o-font_family)`(推荐)
> - [ ] **全局字体应用**：在根容器自行设置 `:root { font-family: var(--o-font_family); }`
> - [ ] **加粗字重**：`--o-font_weight-bold` 由 `600` 改为 `700`，确认加粗效果符合预期，设计师通常使用 `semibold`，即 `600`

### BREAKING CHANGES

- **fonts:** 鸿蒙字体分片改造，涉及字体族命名与全局应用方式变更，升级后请检查项目中对鸿蒙字体的引用
  - `@font-face` 注册的字体族由 `"HarmonyOS"` / `HarmonyOS-Hans` 更名为 `HarmonyOS Sans SC`（中文）与 `HarmonyOS Sans`（拉丁）；若项目中硬编码了旧字体族名，需改为 `'HarmonyOS Sans SC'`，或直接使用变量 `var(--o-font_family)`（推荐）
  - 旧版引入字体文件后会自动对 `body` 应用 `var(--o-font_family)`，本版不再自动应用，仅注册 `@font-face`；升级后需自行在根容器设置字体：
    ```css
    :root { font-family: var(--o-font_family); }
    ```
  - `--o-font_weight-bold` 由 `600` 改为 `700`，对应 `SansSC_Bold` 字体文件；旧版 `600` 现有独立的 `--o-font_weight-semibold` 变量对应
  - `--o-font_family` 栈首新增 `'HarmonyOS Sans'`（拉丁族），拉丁文字形由 SC 内置拉丁字形改为拉丁族专用字形，视觉上可能略有差异；同时 `font-style: italic` 对拉丁文从合成伪斜体变为真斜体

### Features

- **fonts:**
  - 鸿蒙字体文件按 unicode-range 分片，仅按需加载用到的字符；覆盖拉丁正体、拉丁斜体、中文三个字体组，各含七档字重（thin/light/regular/medium/semibold/bold/black）
  - 支持按字重单独引入以减小体积（如 `fonts/sc-regular/font.min.css`）
  - 新增 `--o-font_weight-thin`（250）、`--o-font_weight-light`（300）、`--o-font_weight-medium`（500）、`--o-font_weight-semibold`（600）、`--o-font_weight-black`（900）字重变量，补齐全字重档位；实际开发中以 `--o-font_weight-regular`（`400`）和 `--o-font_weight-semibold`（`600`）两档为主
  - `--o-font_family` 栈首新增 `'HarmonyOS Sans'`（拉丁族），实现拉丁/中文自动分流：拉丁文命中拉丁族（含真斜体），中文穿透到 SC 族，`font-style: italic` 无需额外设置即可对拉丁文生效

## 0.0.11

### Features

- **responsive:** 增加响应式栅格楼层正文宽度(`--o-r-grid-section-width`)、楼层左右留白(`--o-r-grid-section-padding`)变量

## 0.0.10

### Features

- **responsive:** 增加响应式字号、行高、间距、栅格变量

## 0.0.9

### Style

- **fonts:** 默认字体刷新为 HarmonyOS Sans SC

## 0.0.8

### Bug Fixes

- **themes:** 修复 openeuler 皮肤变量命名拼写错误：`o-color-mian1` -> `o-color-main1`

## 0.0.7

### Features

- **fonts:** 新增字体、字重变量

## 0.0.3

### Features

- **fonts:** 新增鸿蒙字体定义

## 0.0.2

### Features

- **themes:** 新增 `--o-color-main2` 渐变色变量，同时新增 `--o-color-main2-angle`，可定制渐变方向

## 0.0.1

### Features

- **themes:** 新增皮肤变量
