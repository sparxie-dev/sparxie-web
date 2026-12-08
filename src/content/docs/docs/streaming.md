---
title: 游戏串流与 Foundation Sunshine 深度适配
description: 用主力电脑跑 PC 画质，串流到平板或手机直接体验原生触屏，并搭配 Foundation Sunshine 自动还原画面设置。
---

把主力电脑上的 PC 版游戏串流到平板或手机上，再用游戏自带的触屏界面操作，是 Sparxie 最核心的使用方式。它主要面向 **Sunshine** 生态，也可以配合其他支持自定义启动命令的串流工具使用。

## 为什么用 Sparxie 串流：PC 画质，原生触屏

- **保留完整 PC 画质**：画面由主力电脑渲染，在平板或手机上同样能看到 PC 端的分辨率、视距与光影细节，不再妥协于移动端降质版本。
- **使用游戏原生触屏**：Sparxie 会开启游戏内置的触控布局，移动、视角和技能操作自然跟手，不用在画面上叠加笨重的虚拟手柄。
- **桌面与串流互不干扰**：串流时覆盖的分辨率、全屏和画质选项会在游戏退出后自动还原，回到电脑前依然保持你常用的键鼠设置。

如果你使用 **[Foundation Sunshine](https://github.com/AlkaidLab/foundation-sunshine)**，它已经内置了对 Sparxie 的原生深度适配。你可以直接在它的 Web 控制台里添加游戏、切换触控或键鼠模式并调整画面，不用在两个软件之间来回切换。

## Foundation Sunshine 深度适配了什么

<img src="/screenshots/sunshine-apps-light.webp" alt="Foundation Sunshine 中的 Sparxie 串流应用列表" class="spx-light-only" loading="lazy" />
<img src="/screenshots/sunshine-apps-dark.webp" alt="Foundation Sunshine 中的 Sparxie 串流应用列表" class="spx-dark-only" loading="lazy" />

### 自动识别游戏与拉取封面
Foundation Sunshine 会自动检测本机是否安装了 Sparxie，扫描 HoYoPlay、B 服、Steam、Epic 等渠道的游戏安装目录与区服，一键创建串流应用并自动缓存横版与竖版官方游戏海报，还支持在封面右上角自动叠加 Sparxie 标志。写入配置时自带冲突检查和回滚保护，避免误覆盖你原有的设置。

<img src="/screenshots/sunshine-covers-light.webp" alt="Foundation Sunshine 自动同步官方海报与 Sparxie 标志" class="spx-light-only" loading="lazy" />
<img src="/screenshots/sunshine-covers-dark.webp" alt="Foundation Sunshine 自动同步官方海报与 Sparxie 标志" class="spx-dark-only" loading="lazy" />

### 按应用切换触屏或键鼠手柄模式
在 Foundation Sunshine 的应用设置里，你可以直接选择这个入口是用 **触屏** 还是 **键鼠/手柄**。

<img src="/screenshots/sunshine-settings-light.webp" alt="Foundation Sunshine 中的 Sparxie 触控与帧率设置界面" class="spx-light-only" loading="lazy" />
<img src="/screenshots/sunshine-settings-dark.webp" alt="Foundation Sunshine 中的 Sparxie 触控与帧率设置界面" class="spx-dark-only" loading="lazy" />

- 选 **触屏** 时，通过 Sparxie 启用游戏内触屏界面。
- 选 **键鼠/手柄** 时，Foundation Sunshine 会自动告诉 Sparxie 关闭触屏界面。此时原神和星铁依然会保留帧率解锁，绝区零则会跳过注入直接启动游戏。

### 帧率自动跟随串流屏幕刷新率
你可以在 Foundation Sunshine 里直接调整 Sparxie 的帧率解锁、后台限帧、进程优先级和原神触控界面缩放。如果把目标帧率设为 **跟随显示器**，每次启动串流前主机会自动读取当前输出屏幕的刷新率并同步给 Sparxie，不管是 60Hz、120Hz 还是 144Hz 的平板都能自动匹配。

### 画面设置按需覆盖，游戏退出后自动还原
串流时可以按需覆盖分辨率、全屏模式、垂直同步、画质预设、渲染精度或 HDR，未改动的选项默认跟随游戏自身设置。「应用结束后」默认选择 **恢复原设置**，游戏退出后会自动还原本次写入的项；对于原神、星铁等游戏，游玩期间你在游戏内手动改过的项会保留最新值。
