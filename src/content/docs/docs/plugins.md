---
title: 第三方游戏插件
description: 浏览社区插件列表、导入和启用第三方游戏插件，以及使用前的安全提醒与开发者入口。
---

> 第三方插件目前属于实验性功能。官方安装包不包含任何第三方插件，后续大版本也可能需要插件适配更新。

你可以先在 [插件列表](/plugins/) 浏览社区已经收录的插件，查看作者说明、下载链接与 SHA-256 校验值。

## 如何导入并启用插件

1. 在 [插件列表](/plugins/) 或插件作者的发布页下载 `.zip` 压缩包。
2. 打开 Sparxie，进入 **设置 → 第三方游戏插件**。
3. 点击导入按钮，或者直接把插件的 `.zip` 压缩包或文件夹拖进窗口。
4. 启用前，界面会列出插件来源、文件 SHA-256 哈希以及权限和风险提示。
5. 确认信任后启用。信任记录会保存在便携目录下的 `plugin-trust.json` 中。

启用后，插件游戏和内置游戏的使用方式完全一致：支持多配置切换、自动查找路径、自定义图标与背景，以及插件自带的设置表单。

## 使用前的安全提醒

- 第三方插件**未经 Sparxie 官方审计**，也**没有沙箱隔离**。
- 插件启用后会随游戏会话以**管理员权限**运行原生代码。
- 请只启用你完全信任的作者发布的插件，并在启用前核对作者公布的 SHA-256 哈希。

## 给插件开发者

如果你想为其他游戏编写 Sparxie 插件，可以直接使用官方提供的模板和工具：

- **模板仓库**：[sparxie-dev/plugin-template](https://github.com/sparxie-dev/plugin-template)，建仓后推送 Tag 即可自动构建与发布。
- **校验与打包工具**：[sparxie-dev/plugin-tools](https://github.com/sparxie-dev/plugin-tools)，包含清单校验、打包脚本和可复用的 GitHub Actions。
- **社区插件索引仓**：[sparxie-dev/plugin-registry](https://github.com/sparxie-dev/plugin-registry)，发布 GitHub Release 后可以提交 Pull Request 收录到官网插件列表与软件内插件市场。
- **C ABI 1.1 头文件**：位于主仓库 `native/plugin-abi/include/sparxie_game_module.h`，采用 MIT 许可。自 `v0.2.1` 起向后兼容 ABI 1.0，并新增可选的 `disableTouchUi` 能力声明。
- **完整开发规范**：见主仓库 [`docs/PLUGINS.md`](https://github.com/sparxie-dev/Sparxie/blob/main/docs/PLUGINS.md)。
