---
title: Troubleshooting & Recovery
description: How to diagnose launch errors, fix animated backgrounds, back up data, and recover damaged profiles.
---

## Diagnosing a Launch Failure

Since `v0.2.0`, Sparxie displays the reason and suggested next step right on the home screen whenever a launch fails, along with a **Copy Diagnostics** button.

1. Read the on-screen message first for common issues like a missing game executable, a cancelled UAC prompt, or a missing Steam license.
2. Copy the diagnostic summary, or open the latest log file inside the `logs/` folder.
3. If you open a report on [GitHub Issues](https://github.com/sparxie-dev/Sparxie/issues), attach the diagnostics and remove your Windows username from any file paths.

## Common Issues

### Animated backgrounds stay static
Official animated backgrounds use WebM VP9. Install the **VP9 Video Extensions** from Microsoft Store and restart Sparxie. Without it, Sparxie shows static artwork and still launches games normally.

### A game started outside Sparxie does not show as Running right away
This is a known limitation. Focus the Sparxie window or switch games once in the bottom-left menu to refresh the status.

### File picker will not open when elevated, or touch-only launch fails
Update to **`v0.2.1` or newer**. Both issues were fixed in `v0.2.1`.

### Saving settings fails in a protected folder
If Sparxie is extracted under a protected location such as `C:\Program Files`, move the folder to a normal writable directory or run Sparxie as administrator.

## Data Files and Backups

All user data stays alongside `Sparxie.exe`. When backing up or troubleshooting, these are the only files you need to know:

- `config.json`: All game profiles and UI preferences. Back this up before moving PCs.
- `logs/`: Rolling log files helpful when filing a bug report.
- `plugins/` and `plugin-trust.json`: User-imported third-party plugins and trust records.
- `cache/`: Cached icons and backgrounds. Safe to delete if artwork looks stale.

## Will a Corrupted Config Wipe My Profiles?

Starting in `v0.2.1`, Sparxie validates and repairs `config.json` one profile at a time. A single broken entry will never wipe the rest of your profiles. For backup and recovery details, see [`docs/CONFIG-RECOVERY.md`](https://github.com/sparxie-dev/Sparxie/blob/main/docs/CONFIG-RECOVERY.md).
