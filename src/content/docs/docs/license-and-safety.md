---
title: 开源许可与风险声明
description: 了解 Sparxie 各组件的许可协议以及使用前需要注意的风险。
---

## 开源许可结构

Sparxie 由不同组件组成，各部分的许可协议划分明确：

- **Sparxie 主程序与核心服务**：采用 [GNU GPLv3](https://github.com/sparxie-dev/Sparxie/blob/main/LICENSE) 开源，涵盖桌面端界面、壳启动器、Broker、SessionHost 及所有自有代码。
- **绝区零触屏运行时**：为闭源独立组件，通过 [`LICENSE-EXCEPTION.txt`](https://github.com/sparxie-dev/Sparxie/blob/main/LICENSE-EXCEPTION.txt) 声明的 GPLv3 第 7 条附加许可随发布包分发，并在构建阶段做 SHA-256 校验。详情见 [`docs/RUNTIME-NOTICE.md`](https://github.com/sparxie-dev/Sparxie/blob/main/docs/RUNTIME-NOTICE.md)。
- **第三方插件 C ABI 头文件**：位于 `native/plugin-abi/`，采用 [MIT 许可](https://github.com/sparxie-dev/Sparxie/blob/main/native/plugin-abi/LICENSE)，方便社区自由选择任意许可开发插件。
- **其他第三方组件**：完整声明与许可证清单见主仓库 [`THIRD-PARTY-NOTICES.md`](https://github.com/sparxie-dev/Sparxie/blob/main/THIRD-PARTY-NOTICES.md)，开源致谢见 [致谢](/docs/credits/)。

## 使用风险声明

- **非官方工具**：Sparxie 是独立的社区开源项目，与米哈游、HoYoverse 及任何游戏厂商均无关联。
- **账号与协议风险**：Sparxie 会向游戏进程注入触屏运行时并调整帧率设置，这可能违反游戏的用户协议，存在账号受限或封禁的风险。请在充分了解后自行决定是否使用。
- **第三方插件风险**：官方发布包不附带任何第三方插件。第三方插件未经审计且无沙箱，会以管理员权限运行原生代码，请只启用你完全信任来源的插件。
