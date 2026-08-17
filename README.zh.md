# dsh-theme-fallout

[English](README.md)

适用于 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) Web GUI 的 Fallout **Pip-Boy** CRT 主题，以独立、零构建的 [Cordis](https://cordisjs.com) 客户端插件形式发布。

本插件提取自 `@deepseek-ai/dsh-client-ui-theme` 内置的 Fallout 主题（`feat(ui-theme): add built-in Fallout Pip-Boy theme` 提交），任何 DSH web 部署无需升级即可获得该主题 —— 只需挂载本插件。

![theme](https://img.shields.io/badge/theme-fallout-%235dff6e)

## 功能

插件挂载后：

1. **向宿主主题注册表注册 `fallout` 主题**（若宿主已内置 Fallout 主题则跳过）。宿主 presenter 会把别名 token 调色板写入 body 内联变量，并设置 `body[data-ds-theme="fallout"]`。
2. **插入 Pip-Boy 外观样式表**：等宽字体、直角、双层荧光绿描边、`PIP-BOY 3000 :: DSH TERMINAL` 侧边栏标题栏、输入框终端窗口头、荧光光标、CRT 扫描线、暗角与辐射水印，以及绿色 shiki 语法高亮调色板。
3. **默认直接切换到 Fallout 主题**（`activateOnMount: true`），挂载即变身 Pip-Boy 终端。

所有贡献都归属于插件 fiber：停止或更新插件时会注销主题、移除样式表，并恢复之前的主题偏好。

## 安装

插件是带 `dsh.client` 清单的纯 ESM Cordis 客户端包。把它安装到 profile 解析裸行名的地方（profile 的 `node_modules`，或 `$DSH_HOME/profiles/node_modules` 回退目录）：

```sh
npm i dsh-theme-fallout@github:heureux831/dsh-theme-fallout
```

或者克隆并链接：

```sh
git clone https://github.com/heureux831/dsh-theme-fallout.git
cd dsh-theme-fallout
npm link          # 然后在 profile 目录执行 npm link dsh-theme-fallout
```

## 挂载

在 web profile 之上应用 patch overlay：

```sh
dsh web --patch ./cordis.yml
```

或把该行加入你的 profile 的 `cordis.patch.yml`：

```yaml
- insert:
    - id: theme-fallout
      name: dsh-theme-fallout
      config:
        activateOnMount: true
```

### 配置

| 键 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `activateOnMount` | boolean | `true` | 挂载时立即应用 Fallout。设为 `false` 则只注册主题和样式表，由用户在“外观”中选择（宿主自带该选项时）。 |

## 卸载

移除对应行（或去掉 `--patch`）并停止插件，宿主即恢复之前的主题。

## 文件结构

```
client.js        插件主体（apply / inject / Config）
tokens.js        --dsw-alias-* / --dsw-specific-* token 覆盖
styles/fallout.js  Pip-Boy CRT 外观样式表（CSS 字符串）
styles/shiki.js    Fallout 语法高亮调色板（CSS 字符串）
cordis.yml       供 dsh web 使用的 patch overlay 示例
```

## 许可证

[MIT](LICENSE)。主题代码衍生自 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 仓库，© 2026 DeepSeek。
