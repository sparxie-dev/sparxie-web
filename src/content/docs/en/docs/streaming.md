---
title: Streaming & Foundation Sunshine Integration
description: Stream full PC visuals to a tablet or phone with native touch controls, plus automatic display restore with Foundation Sunshine.
---

Streaming PC games from your desktop to a tablet or phone while playing with each game’s own touch interface is the core way people use Sparxie. It works primarily with **Sunshine**, and also fits any streaming tool that supports custom launch commands.

## Why Stream with Sparxie: PC Visuals with Native Touch

- **Keep full PC graphics**: Your desktop PC handles the rendering, so your tablet or phone shows PC-level resolution, draw distance, and lighting instead of a downgraded mobile build.
- **Play with native touch controls**: Sparxie launches the touch layout built into the PC game so taps, camera movement, and skills feel natural, without floating a virtual gamepad over the screen.
- **Keep desktop play untouched**: Resolution, fullscreen, and graphics overrides applied during streaming revert automatically when the game exits, leaving your desk setup unchanged.

If you use **[Foundation Sunshine](https://github.com/AlkaidLab/foundation-sunshine)**, Sparxie is integrated natively into its Web UI. You can add games, switch between touch and keyboard/controller input, and tune display settings in one place without bouncing back and forth between apps.

## What Foundation Sunshine Integrates Natively

<img src="/screenshots/sunshine-apps-light.webp" alt="Sparxie streaming apps inside Foundation Sunshine" class="spx-light-only" loading="lazy" />
<img src="/screenshots/sunshine-apps-dark.webp" alt="Sparxie streaming apps inside Foundation Sunshine" class="spx-dark-only" loading="lazy" />

### Automatic Game Discovery and Cover Art
Foundation Sunshine detects your Sparxie installation automatically, scans local game folders across HoYoPlay, Bilibili, Steam, Epic, and official launchers, and creates streaming apps complete with cached official portrait and landscape posters—plus an optional Sparxie badge in the top-right corner. Conflict checks and rollback protection keep your existing `config.json` safe when saving.

<img src="/screenshots/sunshine-covers-light.webp" alt="Automatic official poster sync with Sparxie badge in Foundation Sunshine" class="spx-light-only" loading="lazy" />
<img src="/screenshots/sunshine-covers-dark.webp" alt="Automatic official poster sync with Sparxie badge in Foundation Sunshine" class="spx-dark-only" loading="lazy" />

### Per-App Touch or Keyboard/Controller Switching
Inside each Foundation Sunshine app, choose whether that entry uses **Touch** or **Keyboard/Mouse & Controller**.

<img src="/screenshots/sunshine-settings-light.webp" alt="Sparxie touch mode and FPS settings inside Foundation Sunshine" class="spx-light-only" loading="lazy" />
<img src="/screenshots/sunshine-settings-dark.webp" alt="Sparxie touch mode and FPS settings inside Foundation Sunshine" class="spx-dark-only" loading="lazy" />

- In **Touch** mode, Sparxie launches the game with its touch interface enabled.
- In **Keyboard/Mouse & Controller** mode, Foundation Sunshine tells Sparxie to turn off the touch UI automatically. Genshin Impact and Honkai: Star Rail keep FPS unlocking active, while Zenless Zone Zero skips injection and launches directly.

### Target FPS Matched to Your Streamed Screen
You can configure Sparxie's FPS unlock, background cap, process priority, and Genshin touch UI scale right inside Foundation Sunshine. Set the target FPS to **Follow Display** and the host reads your active streamed display's refresh rate before each launch, matching 60Hz, 120Hz, or 144Hz tablets automatically.

### Display and Quality Overrides Restored After Exit
During streaming, you can override resolution, fullscreen mode, VSync, quality presets, render scale, or HDR while untouched options keep following the game. **When the application ends** defaults to **Restore previous settings**, reverting what was written once the game exits. For games such as Genshin Impact and Honkai: Star Rail, any setting you change manually inside the game keeps your latest value.
