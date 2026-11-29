---
name: user-docs-writing
description: Write clear, plain-language, user-facing documentation for Sparxie Launcher. Eliminates parenthetical clutter, passive voice, and unnecessary internal jargon. Use whenever creating or editing files under src/content/docs/.
---

# User-Facing Documentation Writing Guide

Write for the person sitting in front of their tablet, handheld, or PC trying to play a game—not for an engineer reading source code.

## Core Rules

1. **No parenthetical clutter.** Avoid stuffing side notes into `（...）` or `(...)`. If an explanation matters, give it its own short sentence. If it does not help the user act, cut it.
2. **Speak to the user, not the architecture.** Prefer what the user sees and controls ("点击自动查找", "切到键鼠模式") over internal symbols (`Broker gRPC`, `ProfileSnapshot.disable_touch_ui = 8`). Only mention internal field names or ABI constants in developer-focused sections.
3. **One thought per sentence.** Break long compound sentences into two crisp sentences. Put conditions before actions: "如果动态背景没有播放，请先安装 VP9 视频扩展。"
4. **Use active, direct voice.** Write "解压后运行 `Sparxie.exe`" instead of "压缩包可以被用户解压并运行".
5. **Follow Diátaxis separation.** Keep how-to steps clean and sequential; put background explanations and developer references in their own sections.
6. **Be transparent without sounding robotic.** State risks, limits, and licensing plainly and calmly—no legalese walls, no marketing hype.
