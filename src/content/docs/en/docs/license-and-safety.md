---
title: License & Safety Notice
description: Open-source licenses used across Sparxie components and important risk notices before you use it.
---

## Licensing

Each part of Sparxie carries a clear license:

- **Sparxie Core and Desktop App**: Licensed under [GNU GPLv3](https://github.com/sparxie-dev/Sparxie/blob/main/LICENSE), covering the desktop UI, shell launcher, Broker, SessionHost, and all first-party source code.
- **Zenless Zone Zero Touch Runtime**: A closed-source standalone component distributed alongside Sparxie under a GPLv3 Section 7 exception in [`LICENSE-EXCEPTION.txt`](https://github.com/sparxie-dev/Sparxie/blob/main/LICENSE-EXCEPTION.txt) with SHA-256 verification during packaging. See [`docs/RUNTIME-NOTICE.md`](https://github.com/sparxie-dev/Sparxie/blob/main/docs/RUNTIME-NOTICE.md) for details.
- **Plugin C ABI Headers**: Located in `native/plugin-abi/` under the [MIT License](https://github.com/sparxie-dev/Sparxie/blob/main/native/plugin-abi/LICENSE), allowing community plugins to choose any license.
- **Other Third-Party Components**: Full notices are listed in [`THIRD-PARTY-NOTICES.md`](https://github.com/sparxie-dev/Sparxie/blob/main/THIRD-PARTY-NOTICES.md), and open-source credits are in [Acknowledgements](/en/docs/credits/).

## Safety and Risk Disclosure

- **Unofficial project**: Sparxie is an independent community tool and is not affiliated with miHoYo, HoYoverse, or any game publisher.
- **Account and Terms of Service risk**: Sparxie injects a touch runtime into game processes and modifies frame-rate settings. This may violate game Terms of Service and carry a risk of account action. Use it at your own discretion.
- **Third-party plugins**: Official releases bundle no plugins. Plugins are unaudited, unsandboxed native code running with administrator privileges, so only enable plugins from authors you trust.
