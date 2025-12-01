<h1 align="center">opendesign Token</h1>
<p align="center">opendesign 设计系统变量Token</p>
<p align="center"><b>已包含多套社区Token</b></p>



## 安装

### npm

使用 npm/pnpm 安装。

```bash
# npm
npm i @opensig/opendesign-token

#pnpm 
pnpm add @opensig/opendesign-token

```

## 使用

### 选择一套皮肤，引入对应token文件
```
import '@opensig/opendesign-token/themes/openEuler/default.token.css';
```

### 如果需要使用深色、浅色皮肤，或深浅模式切换，可导入对应token文件。 并通过 `data-o-theme` 控制

```js
// 浅色皮肤 data-o-theme=“e.light”
import '@opensig/opendesign-token/themes/openEuler/e.light.token.css';
// 深色皮肤 data-o-theme=“e.dark
import '@opensig/opendesign-token/themes/openEuler/e.dark.token.css';
```
## 许可

opendesign 使用 [MIT license](https://opensource.org/licenses/MIT) 许可证书。


## 变更日志


### 0.0.2
- 新增-o-color-main2渐变色变量，同时新增-o-color-main2-angle，可定制渐变方向

### 0.0.1
- 新增皮肤变量