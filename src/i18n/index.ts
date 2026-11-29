export type Locale = 'zh' | 'en';

export interface SiteCopy {
  lang: string;
  siteTitle: string;
  siteDescription: string;
  nav: {
    features: string;
    docs: string;
    download: string;
    changelog: string;
    downloadCta: string;
    switchLang: string;
    toggleTheme: string;
  };
  hero: {
    headline: string;
    headlineAccent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    versionPrefix: string;
    versionLinkText: string;
    previewAria: string;
  };
  preview: {
    tabs: {
      id: string;
      label: string;
      caption: string;
      image: string;
      accent: string;
      accentRgb: string;
    }[];
  };
  showcase: {
    title: string;
    bands: {
      title: string;
      body: string;
      points: string[];
      image: string;
      darkImage?: string;
      imageAlt: string;
      secondaryImage?: string;
      secondaryDarkImage?: string;
      secondaryImageAlt?: string;
      linkLabel?: string;
      linkHref?: string;
    }[];
  };
  setups: {
    title: string;
    items: {
      device: string;
      detail: string;
      linkLabel?: string;
      linkHref?: string;
    }[];
  };
  install: {
    title: string;
    subtitle: string;
    steps: {
      num: string;
      title: string;
      description: string;
    }[];
    portableTitle: string;
    docsLink: string;
  };
  legal: {
    title: string;
    licenseRows: {
      component: string;
      license: string;
      note: string;
    }[];
    riskTitle: string;
    riskBody: string;
    pluginRiskBody: string;
    readMore: string;
  };
  downloadPage: {
    title: string;
    subtitle: string;
    downloadBtn: string;
    shaLabel: string;
    requirementsTitle: string;
    requirements: string[];
    upgradeTitle: string;
    upgradeBody: string;
    portableTitle: string;
    allReleases: string;
  };
  changelogPage: {
    title: string;
    subtitle: string;
    viewOnGithub: string;
    downloadZip: string;
  };
  footer: {
    tagline: string;
    product: string;
    ecosystem: string;
    legal: string;
    disclaimer: string;
  };
}

export const COPY: Record<Locale, SiteCopy> = {
  zh: {
    lang: 'zh-CN',
    siteTitle: 'Sparxie — 面向触屏与串流设备的 Windows 游戏启动器',
    siteDescription:
      'Sparxie 是基于 WinUI 3 的 Windows 游戏启动器，支持原神、崩坏：星穹铁道、绝区零与第三方插件游戏的触屏模式启动、帧率解锁与 Sunshine 串流集成。',
    nav: {
      features: '特性',
      docs: '文档',
      download: '下载',
      changelog: '更新日志',
      downloadCta: '下载',
      switchLang: 'English',
      toggleTheme: '切换主题',
    },
    hero: {
      headline: '打开，切服，',
      headlineAccent: '直接触屏开玩。',
      subtitle:
        '面向 Windows 平板、掌机与串流设备的极简游戏启动器。内置原神、星铁、绝区零触屏启动与帧率控制，也支持第三方插件和 Sunshine 串流联动。',
      primaryCta: '下载 Windows 版',
      secondaryCta: '阅读文档',
      versionPrefix: '支持 64 位 Windows 10/11，解压即用。查看',
      versionLinkText: '更新内容',
      previewAria: 'Sparxie 桌面端界面预览切换',
    },
    preview: {
      tabs: [
        {
          id: 'home',
          label: '主页',
          caption: '主页只保留左下游戏卡与右下启动按钮，背景和按钮配色会随当前游戏自动变化。',
          image: '/screenshots/home.webp',
          accent: '#f28ad0',
          accentRgb: '242, 138, 208',
        },
        {
          id: 'switcher',
          label: '切换游戏',
          caption: '原神、星铁、绝区零与第三方插件游戏集中在同一菜单里，国服与国际服一点即切。',
          image: '/screenshots/game-switcher.webp',
          accent: '#e879b9',
          accentRgb: '232, 121, 185',
        },
        {
          id: 'settings',
          label: '帧率与显示',
          caption: '支持自动查找游戏路径、帧率解锁、后台限帧、触控界面缩放以及临时分辨率覆盖。',
          image: '/screenshots/profile-settings.webp',
          accent: '#56c2ff',
          accentRgb: '86, 194, 255',
        },
        {
          id: 'plugins',
          label: '第三方插件',
          caption: '拖入压缩包或文件夹即可导入插件，核对 SHA-256 哈希与风险提示后启用。',
          image: '/screenshots/plugins.webp',
          accent: '#d97398',
          accentRgb: '217, 115, 152',
        },
      ],
    },
    showcase: {
      title: '没有多余菜单，每项控制都在手边',
      bands: [
        {
          title: '内置三款游戏，多区服配置一点即切',
          body: '原神、崩坏：星穹铁道、绝区零开箱即用。同一款游戏可以保存多套配置，点一下自动查找就会扫描本机安装目录、标注区服和已占用路径，所有修改自动保存。',
          points: [
            '启动失败时直接在主页提示原因，方便快速定位问题。',
            '绝区零同时支持官方启动器版与 Steam 版。',
            '窗口可最小化到系统托盘，关闭启动器后游戏照常运行。',
          ],
          image: '/screenshots/game-switcher.webp',
          imageAlt: 'Sparxie 多游戏与多配置切换菜单',
        },
        {
          title: '帧率与画面按需覆盖，退出游戏自动还原',
          body: '原神与星铁支持帧率解锁、后台限帧与进程优先级调整。分辨率和全屏覆盖只在本次启动时生效，游戏退出后会恢复原本设置。',
          points: [
            '切出游戏窗口自动降低后台帧率，减少显卡占用与功耗。',
            '原神支持自定义触控界面缩放，平板与小屏设备操作更顺手。',
            '支持无边框窗口与附加启动参数，按不同设备保存独立方案。',
          ],
          image: '/screenshots/profile-settings.webp',
          imageAlt: 'Sparxie 游戏设置、帧率解锁与分辨率覆盖界面',
          linkLabel: '查看游戏与配置文档',
          linkHref: '/docs/games-and-profiles/',
        },
        {
          title: '与 Foundation Sunshine 深度整合，串流体验一步到位',
          body: '如果你使用 Foundation Sunshine 串流游戏，所有 Sparxie 能力都已原生接入其 Web 控制台。你可以直接在浏览器里识别本机游戏、选择触控或键鼠手柄模式、同步官方横竖版海报，并在游戏退出后自动还原画面设置。',
          points: [
            '同一款游戏可按需选择触控或键鼠与手柄启动，兼顾平板串流与桌面游玩。',
            '目标帧率可直接跟随串流屏幕刷新率，不同刷新率的平板自动匹配。',
            '横版与竖版封面自动跟随游戏官方海报更新，并可在右上角叠加 Sparxie 标志。',
          ],
          image: '/screenshots/sunshine-apps-light.webp',
          darkImage: '/screenshots/sunshine-apps-dark.webp',
          imageAlt: 'Foundation Sunshine 中的 Sparxie 串流应用列表',
          secondaryImage: '/screenshots/sunshine-settings-light.webp',
          secondaryDarkImage: '/screenshots/sunshine-settings-dark.webp',
          secondaryImageAlt: 'Foundation Sunshine 中的 Sparxie 触控与帧率设置界面',
          linkLabel: '查看 Foundation Sunshine 深度适配文档',
          linkHref: '/docs/streaming/',
        },
        {
          title: '实验性第三方插件，把扩展选择权交给你',
          body: '官方安装包保持干净，不预装任何第三方插件。需要支持更多游戏时，可以在应用设置中拖入压缩包或文件夹，核对来源与风险说明后再决定是否启用。',
          points: [
            '导入后的插件游戏和内置游戏体验一致，支持多配置、自动查找与自定义背景。',
            '启用前会展示文件校验信息与权限提示，由你确认信任后再加载。',
            '提供开源的插件模板与打包工具，方便社区开发者扩展更多游戏。',
          ],
          image: '/screenshots/plugins.webp',
          imageAlt: 'Sparxie 第三方游戏插件管理抽屉',
          linkLabel: '查看插件使用与开发文档',
          linkHref: '/docs/plugins/',
        },
      ],
    },
    setups: {
      title: '一套启动器，覆盖三种常见游玩方式',
      items: [
        {
          device: '游戏串流',
          detail:
            '把主力 PC 游戏串流到平板或手机游玩。原生深度适配 Foundation Sunshine，在控制台就能切触屏或键鼠、同步封面并自动还原画质。',
          linkLabel: '查看串流适配说明',
          linkHref: '/docs/streaming/',
        },
        {
          device: 'Windows 平板',
          detail:
            '在 Surface、ROG 幻 X 等平板上，大触控热区配合极简主页，不用外接键鼠就能直接开玩。',
        },
        {
          device: 'Windows 掌机',
          detail:
            '解压即用，窄屏菜单自动滚动，切服、调分辨率和限帧都很顺手。',
        },
      ],
    },
    install: {
      title: '三步开始使用',
      subtitle: '所有配置、插件与日志都保存在同一便携目录中，升级时直接覆盖解压即可保留配置。',
      steps: [
        {
          num: '01',
          title: '下载并解压便携包',
          description: '下载 win-x64.zip 解压到任意可写目录，运行 Sparxie.exe，无需提前安装 .NET。',
        },
        {
          num: '02',
          title: '自动查找游戏路径',
          description: '在游戏设置里点击「自动查找」，自动识别本机安装与区服，按需调整帧率或分辨率。',
        },
        {
          num: '03',
          title: '启动并确认管理员权限',
          description: '点击右下角启动按钮并允许 UAC 提权（运行时注入与帧率解锁所需），等待触屏就绪即可。',
        },
      ],
      portableTitle: '便携目录结构',
      docsLink: '阅读完整快速上手指南',
    },
    legal: {
      title: '许可结构与使用风险说明',
      licenseRows: [
        {
          component: 'Sparxie 主程序与核心服务',
          license: 'GNU GPLv3',
          note: '包含 Desktop、Shell、Broker、SessionHost 及全部自有源码。',
        },
        {
          component: '绝区零触屏运行时',
          license: '闭源独立组件（附 GPLv3 附加许可）',
          note: '依据 LICENSE-EXCEPTION.txt 随包分发，构建阶段强制执行 SHA-256 校验。',
        },
        {
          component: '第三方插件 C ABI 头文件',
          license: 'MIT',
          note: '位于 native/plugin-abi/，允许社区自由选择任意许可开发插件。',
        },
      ],
      riskTitle: '非官方工具风险提示',
      riskBody:
        'Sparxie 与米哈游（miHoYo / HoYoverse）无任何关联。工具会向游戏进程注入触屏运行时并调整帧率，可能违反游戏用户协议并存在账号处理风险，请自行判断使用。',
      pluginRiskBody:
        '第三方插件未经 Sparxie 审计且没有沙箱隔离，启用后会以管理员权限运行原生代码，请仅启用你完全信任来源的插件。',
      readMore: '查看完整许可与安全文档',
    },
    downloadPage: {
      title: '下载 Sparxie',
      subtitle: '适用于 Windows 10 / 11（64 位）的自包含便携发行版，解压即用。',
      downloadBtn: '下载 ZIP 压缩包',
      shaLabel: 'SHA-256 校验和',
      requirementsTitle: '运行要求',
      requirements: [
        '操作系统：Windows 10（19041+）或 Windows 11 x64',
        '运行时：自包含发行版，无需预先安装 .NET',
        '权限：启动游戏时需要通过 UAC 管理员提权',
        '动态背景：WebM（VP9）动态背景需要系统已安装 VP9 视频扩展，未安装时自动回退静态图',
      ],
      upgradeTitle: '从旧版本升级',
      upgradeBody:
        '先退出正在运行的 Sparxie，将新版 ZIP 解压覆盖到原目录即可。config.json、插件与缓存均存放在便携目录根层级，升级不会丢失配置。',
      portableTitle: '便携目录结构',
      allReleases: '在 GitHub 查看全部历史版本',
    },
    changelogPage: {
      title: '更新日志',
      subtitle: '记录 Sparxie Launcher 每个公开版本的改动与下载地址。',
      viewOnGithub: '在 GitHub 查看 Release',
      downloadZip: '下载此版本',
    },
    footer: {
      tagline: '面向触屏与串流设备的 Windows 游戏启动器（WinUI 3）。',
      product: '产品',
      ecosystem: '生态与源码',
      legal: '合规与帮助',
      disclaimer:
        '非官方开源项目，与米哈游 / HoYoverse 无关联。所有游戏名称与商标归其各自所有者所有。',
    },
  },
  en: {
    lang: 'en',
    siteTitle: 'Sparxie — Touch & Streaming-First Windows Game Launcher',
    siteDescription:
      'Sparxie is a native WinUI 3 Windows game launcher for Genshin Impact, Honkai: Star Rail, Zenless Zone Zero, and third-party plugin games with touch-mode launch, FPS unlock, and Sunshine integration.',
    nav: {
      features: 'Features',
      docs: 'Docs',
      download: 'Download',
      changelog: 'Changelog',
      downloadCta: 'Download',
      switchLang: '简体中文',
      toggleTheme: 'Toggle theme',
    },
    hero: {
      headline: 'Pick a profile.',
      headlineAccent: 'Play straight in touch mode.',
      subtitle:
        'A minimal native WinUI 3 launcher built for Windows tablets, handhelds, and Sunshine streaming, with built-in support for Genshin Impact, Honkai: Star Rail, Zenless Zone Zero, and third-party plugins.',
      primaryCta: 'Download for Windows',
      secondaryCta: 'Read Docs',
      versionPrefix: 'For 64-bit Windows 10 & 11, portable zip. See',
      versionLinkText: 'release notes',
      previewAria: 'Sparxie desktop interface preview tabs',
    },
    preview: {
      tabs: [
        {
          id: 'home',
          label: 'Home',
          caption: 'Only two controls on the home canvas: switch games on the left, launch on the right.',
          image: '/screenshots/home.webp',
          accent: '#f28ad0',
          accentRgb: '242, 138, 208',
        },
        {
          id: 'switcher',
          label: 'Switcher',
          caption: 'Switch between built-in games, regions, and plugin titles from a single touch-friendly menu.',
          image: '/screenshots/game-switcher.webp',
          accent: '#e879b9',
          accentRgb: '232, 121, 185',
        },
        {
          id: 'settings',
          label: 'FPS & Display',
          caption: 'Auto-find executables, unlock FPS, cap background frame rate, and apply temporary display overrides.',
          image: '/screenshots/profile-settings.webp',
          accent: '#56c2ff',
          accentRgb: '86, 194, 255',
        },
        {
          id: 'plugins',
          label: 'Plugins',
          caption: 'Drag-and-drop .zip or folder plugins with SHA-256 verification and explicit trust prompts.',
          image: '/screenshots/plugins.webp',
          accent: '#d97398',
          accentRgb: '217, 115, 152',
        },
      ],
    },
    showcase: {
      title: 'Zero clutter, every control within thumb reach',
      bands: [
        {
          title: 'Three built-in games, instant multi-profile switching',
          body: 'Genshin Impact, Honkai: Star Rail, and Zenless Zone Zero work out of the box. Keep multiple profiles per game, auto-discover local installs with region labels, and let every edit save automatically.',
          points: [
            'If a launch fails, the home screen explains what went wrong so you can fix it quickly.',
            'Zenless Zone Zero supports both the official launcher build and the Steam version.',
            'Minimize Sparxie to the system tray or close it—running games keep playing normally.',
          ],
          image: '/screenshots/game-switcher.webp',
          imageAlt: 'Sparxie multi-game and profile switcher menu',
        },
        {
          title: 'Tune frame rate and display per launch',
          body: 'Unlock FPS, cap background frame rate, and adjust process priority for Genshin Impact and Honkai: Star Rail. Temporary resolution and fullscreen overrides revert automatically when the game exits.',
          points: [
            'Lower the frame rate automatically in the background to reduce GPU load and power use.',
            'Scale Genshin Impact touch controls so tablets and smaller displays feel comfortable.',
            'Configure borderless mode and extra launch arguments independently for each profile.',
          ],
          image: '/screenshots/profile-settings.webp',
          imageAlt: 'Sparxie game settings, FPS unlock, and display overrides',
          linkLabel: 'Read games & profiles guide',
          linkHref: '/en/docs/games-and-profiles/',
        },
        {
          title: 'Deep native integration with Foundation Sunshine',
          body: 'If you stream with Foundation Sunshine, Sparxie is built directly into its Web UI. Detect installed games, choose Touch or Keyboard/Controller per app, sync official portrait and landscape cover art, and restore display settings automatically once the game exits.',
          points: [
            'Pick Touch or Keyboard/Controller per game entry to cover both tablet streaming and desktop play.',
            'Match target FPS to your streamed screen refresh rate automatically across 60Hz, 120Hz, and 144Hz tablets.',
            'Keep official 2:3 and 16:9 game posters updated automatically with an optional Sparxie badge.',
          ],
          image: '/screenshots/sunshine-apps-light.webp',
          darkImage: '/screenshots/sunshine-apps-dark.webp',
          imageAlt: 'Sparxie streaming apps inside Foundation Sunshine',
          secondaryImage: '/screenshots/sunshine-settings-light.webp',
          secondaryDarkImage: '/screenshots/sunshine-settings-dark.webp',
          secondaryImageAlt: 'Sparxie touch and FPS settings inside Foundation Sunshine',
          linkLabel: 'Read Foundation Sunshine integration guide',
          linkHref: '/en/docs/streaming/',
        },
        {
          title: 'Extend to more games with experimental plugins',
          body: 'Official builds ship completely clean with zero bundled plugins. Import community plugins via .zip or folder after reviewing the source and permission warnings.',
          points: [
            'Plugin games share the same full experience: multi-profile switching, auto-discovery, and custom backgrounds.',
            'File verification details and permission notices are shown up front before you trust and enable a plugin.',
            'Open-source templates and packaging tools make it easy for community authors to add new games.',
          ],
          image: '/screenshots/plugins.webp',
          imageAlt: 'Sparxie third-party game plugins drawer',
          linkLabel: 'Read plugin guide & developer docs',
          linkHref: '/en/docs/plugins/',
        },
      ],
    },
    setups: {
      title: 'One launcher across three ways to play',
      items: [
        {
          device: 'Game Streaming',
          detail:
            'Stream from your desktop PC to a tablet or phone. Natively integrated with Foundation Sunshine for per-app touch switching, cover sync, and display restore.',
          linkLabel: 'Read streaming guide',
          linkHref: '/en/docs/streaming/',
        },
        {
          device: 'Windows Tablets',
          detail:
            'Touch-friendly targets and a two-button home screen on Surface, ROG Flow Z13, and 2-in-1s—no keyboard required.',
        },
        {
          device: 'Windows Handhelds',
          detail:
            'Portable folder layout with compact scrollable menus built for smaller high-DPI screens.',
        },
      ],
    },
    install: {
      title: 'Running in three steps',
      subtitle: 'Self-contained portable folder—extract over your existing directory to upgrade without losing profiles.',
      steps: [
        {
          num: '01',
          title: 'Extract the archive',
          description: 'Download win-x64.zip into any writable folder and run Sparxie.exe. No .NET install needed.',
        },
        {
          num: '02',
          title: 'Auto-find your games',
          description: 'Use Auto-Find in settings to detect local installations and regions, then tune FPS or resolution.',
        },
        {
          num: '03',
          title: 'Launch & approve UAC',
          description: 'Tap Launch and approve admin elevation (required for runtime injection and FPS unlock).',
        },
      ],
      portableTitle: 'Portable layout',
      docsLink: 'Read full Getting Started guide',
    },
    legal: {
      title: 'Licensing and risk disclosure',
      licenseRows: [
        {
          component: 'Sparxie Core & Desktop',
          license: 'GNU GPLv3',
          note: 'Desktop, Shell, Broker, SessionHost, and all first-party source code.',
        },
        {
          component: 'ZZZ Touch Runtime',
          license: 'Closed-source (GPLv3 Exception)',
          note: 'Distributed under LICENSE-EXCEPTION.txt with SHA-256 verification.',
        },
        {
          component: 'Plugin C ABI Headers',
          license: 'MIT',
          note: 'In native/plugin-abi/ so community plugins can choose any license.',
        },
      ],
      riskTitle: 'Unofficial tool notice',
      riskBody:
        'Sparxie is an independent project with no affiliation to miHoYo / HoYoverse. Injecting a touch runtime and modifying FPS may violate game Terms of Service and carry account risk—use at your own discretion.',
      pluginRiskBody:
        'Third-party plugins are unaudited and unsandboxed native code running with administrator privileges. Only enable plugins from authors you trust.',
      readMore: 'Read full License & Safety documentation',
    },
    downloadPage: {
      title: 'Download Sparxie',
      subtitle: 'Portable, self-contained Windows 10 / 11 (64-bit) distribution—extract and run.',
      downloadBtn: 'Download ZIP Archive',
      shaLabel: 'SHA-256 Checksum',
      requirementsTitle: 'System Requirements',
      requirements: [
        'OS: Windows 10 (19041+) or Windows 11 x64',
        'Runtime: Self-contained—no separate .NET runtime required',
        'Privileges: UAC elevation is prompted when launching games',
        'Animated Backgrounds: WebM (VP9) requires the Windows VP9 Video Extensions; falls back to static images otherwise',
      ],
      upgradeTitle: 'Upgrading from an Earlier Version',
      upgradeBody:
        'Exit Sparxie, then extract the new ZIP archive over your existing folder. Your config.json, plugins, and cache remain intact.',
      portableTitle: 'Portable Directory Layout',
      allReleases: 'Browse all releases on GitHub',
    },
    changelogPage: {
      title: 'Changelog',
      subtitle: 'Release history, highlights, and downloads for Sparxie Launcher.',
      viewOnGithub: 'View Release on GitHub',
      downloadZip: 'Download ZIP',
    },
    footer: {
      tagline: 'Touch & streaming-first Windows game launcher built with WinUI 3.',
      product: 'Product',
      ecosystem: 'Ecosystem',
      legal: 'Legal & Support',
      disclaimer:
        'Unofficial open-source project, not affiliated with miHoYo / HoYoverse. All game titles and trademarks belong to their respective owners.',
    },
  },
};

export function localePrefix(locale: Locale): string {
  return locale === 'en' ? '/en' : '';
}

export function alternatePath(currentPath: string, locale: Locale): string {
  const normalized = currentPath.startsWith('/') ? currentPath : `/${currentPath}`;
  if (locale === 'zh') {
    return normalized === '/' ? '/en/' : `/en${normalized}`;
  }
  const stripped = normalized.replace(/^\/en(\/|$)/, '/');
  return stripped || '/';
}
