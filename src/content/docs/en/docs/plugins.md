---
title: Third-Party Plugins
description: Browse the community plugin directory, import and enable third-party game plugins, and review safety and developer resources.
---

> Third-party plugins are experimental. Official Sparxie downloads bundle zero plugins, and future major releases may require plugins to update.

Start by browsing the [Plugin Directory](/en/plugins/) to see community plugins, author notes, download links, and SHA-256 checksums.

## Importing and Enabling a Plugin

1. Download the plugin `.zip` archive from the [Plugin Directory](/en/plugins/) or the author’s release page.
2. Open Sparxie and go to **Settings → Third-Party Game Plugins**.
3. Click import, or drag and drop a plugin `.zip` archive or folder into the window.
4. Review the plugin source, SHA-256 file hashes, and permission warnings before enabling.
5. Confirm trust to enable it. Approved hashes are saved locally in `plugin-trust.json`.

Once enabled, plugin games behave just like built-in titles, with multi-profile switching, auto-discovery, custom icons and backgrounds, and declarative settings forms.

## Safety Reminders

- Third-party plugins are **not audited** by Sparxie and **do not run in a sandbox**.
- Enabled plugins execute native code with **administrator privileges** during a game session.
- Only enable plugins from authors you trust completely, and verify their published SHA-256 hashes before approving.

## For Plugin Developers

Official tools and templates are available if you want to build a plugin for another game:

- **Template repository**: [sparxie-dev/plugin-template](https://github.com/sparxie-dev/plugin-template). Create a repo from the template and push a tag to build and release automatically.
- **Validation and packaging tools**: [sparxie-dev/plugin-tools](https://github.com/sparxie-dev/plugin-tools), providing manifest validation, packaging scripts, and reusable GitHub Actions.
- **Community plugin registry**: [sparxie-dev/plugin-registry](https://github.com/sparxie-dev/plugin-registry). After publishing a GitHub Release, open a Pull Request to list your plugin on the website and in the launcher.
- **C ABI 1.1 header**: `native/plugin-abi/include/sparxie_game_module.h` in the main repo, licensed under MIT. Backward-compatible with ABI 1.0 since `v0.2.1`, with optional `disableTouchUi` support.
- **Full specification**: [`docs/PLUGINS.md`](https://github.com/sparxie-dev/Sparxie/blob/main/docs/PLUGINS.md).
