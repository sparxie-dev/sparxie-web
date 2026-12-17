export type Locale = 'zh' | 'en';

export interface SiteCopy {
  lang: string;
  siteTitle: string;
  siteDescription: string;
  nav: {
    features: string;
    plugins: string;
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
  highlights: {
    title: string;
    items: {
      title: string;
      detail: string;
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
      secondaryLinkLabel?: string;
      secondaryLinkHref?: string;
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
  pluginsPage: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    searchLabel: string;
    filterAll: string;
    countSingular: string;
    countPlural: string;
    syncedNote: string;
    installHint: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    submitTitle: string;
    submitBody: string;
    submitCta: string;
    docsCta: string;
    emptyTitle: string;
    emptyBody: string;
    noResults: string;
    downloadBtn: string;
    releaseLink: string;
    repoLink: string;
    homepageLink: string;
    copySha: string;
    copiedSha: string;
    zipShaLabel: string;
    dllShaLabel: string;
    manifestShaLabel: string;
    capabilitiesLabel: string;
    authorLabel: string;
    licenseLabel: string;
    updatedLabel: string;
    privacyLabel: string;
    authorNote: string;
    capLabels: Record<string, string>;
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
    siteTitle: 'Sparxie — PC 画质与原生触屏体验的 Windows 游戏启动器',
    siteDescription:
      'Sparxie 把主力电脑的 PC 画质串流到平板或手机，直接使用游戏原生触屏操作。开箱支持原神、崩坏：星穹铁道、绝区零，也兼容第三方插件与 Sunshine 串流。',
    nav: {
      features: '特性',
      plugins: '插件列表',
      docs: '文档',
      download: '下载',
      changelog: '更新日志',
      downloadCta: '下载',
      switchLang: 'English',
      toggleTheme: '切换主题',
    },
    hero: {
      headline: 'PC 画质，',
      headlineAccent: '原生触屏开玩。',
      subtitle:
        '把主力电脑的 PC 端画质串流到平板或手机，直接用游戏自带的触屏界面操作，告别移动端画质缩水与虚拟手柄。开箱支持原神、星铁、绝区零，也兼容第三方插件与 Windows 平板、掌机。',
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
          id: 'marketplace',
          label: '插件市场',
          caption: '内置社区插件市场，按需浏览第三方游戏插件、核对 SHA-256 哈希与权限说明后下载启用。',
          image: '/screenshots/plugin-marketplace.webp',
          accent: '#6ec8ff',
          accentRgb: '110, 200, 255',
        },
        {
          id: 'plugins',
          label: '第三方插件',
          caption: '也支持在应用设置中拖入压缩包或文件夹手动导入插件，核对 SHA-256 哈希与风险提示后启用。',
          image: '/screenshots/plugins.webp',
          accent: '#d97398',
          accentRgb: '217, 115, 152',
        },
      ],
    },
    highlights: {
      title: 'PC 画质与触屏手感，不再二选一',
      items: [
        {
          title: '完整的 PC 端画质与细节',
          detail:
            '画面由主力电脑渲染，在平板或手机上也能享受 PC 端分辨率、视距与光影细节，不必妥协于移动端降质版本。',
        },
        {
          title: '游戏原生的触屏操作',
          detail:
            '直接调出 PC 版内置的触控界面，指尖点按与滑动自然跟手，不需要在画面上贴一层虚拟手柄。',
        },
        {
          title: '触屏与桌面互不打扰',
          detail:
            '为串流单独设定的分辨率和全屏会在游戏退出后自动还原，下次坐回电脑前依然是熟悉的键鼠设置。',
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
          title: '串流保留 PC 画质，原生适配 Foundation Sunshine',
          body: '用主力电脑跑满 PC 端分辨率与画质，再串流到平板或手机上直接用原生触屏游玩。配合 Foundation Sunshine，所有 Sparxie 功能都已原生接入控制台，在浏览器里就能扫描游戏、切换操作模式并自动还原画面设置。',
          points: [
            '直接启用游戏自带的触屏布局，告别移动端画质缩水和虚拟手柄遮挡。',
            '同一款游戏可按需选择触控或键鼠与手柄启动，目标帧率自动跟随平板刷新率。',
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
          title: '内置插件市场与第三方扩展，把选择权交给你',
          body: '官方安装包保持干净，不预装任何第三方插件。需要支持更多游戏时，可在内置插件市场按需下载，或直接拖入压缩包与文件夹导入，核对校验哈希与风险说明后再决定是否启用。',
          points: [
            '导入后的插件游戏和内置游戏体验一致，支持多配置、自动查找与自定义背景。',
            '插件市场直接展示作者声明的能力、源码仓库与 SHA-256 校验哈希，由你确认信任后再启用。',
            '提供开源的插件模板与打包工具，方便社区开发者扩展更多游戏。',
          ],
          image: '/screenshots/plugin-marketplace.webp',
          imageAlt: 'Sparxie 内置社区插件市场界面',
          linkLabel: '浏览插件列表',
          linkHref: '/plugins/',
          secondaryLinkLabel: '插件使用与开发文档',
          secondaryLinkHref: '/docs/plugins/',
        },
      ],
    },
    setups: {
      title: '一套启动器，覆盖三种常见游玩方式',
      items: [
        {
          device: '游戏串流',
          detail:
            '把主力电脑的 PC 画质串流到平板或手机，直接用游戏原生触屏游玩。原生深度适配 Foundation Sunshine，在控制台就能切触屏或键鼠、同步封面并自动还原画面设置。',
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
    pluginsPage: {
      title: '第三方插件列表',
      subtitle: '浏览社区作者维护的第三方游戏插件，查看说明、下载压缩包并核对 SHA-256。',
      searchPlaceholder: '搜索游戏名、插件名或作者…',
      searchLabel: '搜索插件',
      filterAll: '全部',
      countSingular: '个插件',
      countPlural: '个插件',
      syncedNote: '已同步最新索引',
      installHint:
        '下载压缩包后，在 Sparxie 的「应用设置 → 第三方游戏插件」拖入文件，核对哈希并确认启用。',
      disclaimerTitle: '启用前请先了解风险',
      disclaimerBody:
        '以下插件均由第三方作者独立开发和托管，未经 Sparxie 官方审计，也没有沙箱隔离。启用后会随游戏以管理员权限运行原生代码，请只下载你信任作者发布的版本。',
      submitTitle: '想收录你的插件？',
      submitBody: '使用官方插件模板发布 GitHub Release 后，即可向插件索引仓提交 Pull Request。',
      submitCta: '前往索引仓提交',
      docsCta: '查看插件文档',
      emptyTitle: '暂时还没有收录的插件',
      emptyBody: '社区插件索引已经就绪。你可以先阅读插件说明，或向索引仓提交第一个社区插件。',
      noResults: '没有找到匹配的插件，换个关键词试试。',
      downloadBtn: '下载插件包',
      releaseLink: '发布页',
      repoLink: '源码仓库',
      homepageLink: '主页',
      copySha: '复制',
      copiedSha: '已复制',
      zipShaLabel: '压缩包 SHA-256',
      dllShaLabel: 'module.dll SHA-256',
      manifestShaLabel: 'plugin.json SHA-256',
      capabilitiesLabel: '声明的能力',
      authorLabel: '作者',
      licenseLabel: '许可',
      updatedLabel: '更新于',
      privacyLabel: '数据与联网',
      authorNote: '以上内容由插件作者自行填写，未经 Sparxie 验证。',
      capLabels: {
        injects: '注入游戏进程',
        createsProcess: '插件拉起游戏',
        needsArgs: '使用启动参数',
        hotParams: '运行中调帧率',
        disableTouchUi: '支持切回键鼠',
      },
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
    siteTitle: 'Sparxie — PC Visuals with Native Touch Controls on Windows',
    siteDescription:
      'Sparxie streams full PC graphics from your desktop to a tablet or phone with each game’s native touch controls. Built-in support for Genshin Impact, Honkai: Star Rail, Zenless Zone Zero, Sunshine streaming, and third-party plugins.',
    nav: {
      features: 'Features',
      plugins: 'Plugins',
      docs: 'Docs',
      download: 'Download',
      changelog: 'Changelog',
      downloadCta: 'Download',
      switchLang: '简体中文',
      toggleTheme: 'Toggle theme',
    },
    hero: {
      headline: 'PC visuals.',
      headlineAccent: 'Native touch controls.',
      subtitle:
        'Stream full PC graphics to your tablet or phone and play with each game’s native touch interface instead of downgraded mobile builds or virtual gamepads. Works out of the box for Genshin Impact, Honkai: Star Rail, and Zenless Zone Zero, and supports third-party plugins as well as Windows tablets and handhelds.',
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
          id: 'marketplace',
          label: 'Marketplace',
          caption: 'Browse community game plugins in-app, inspect capabilities and SHA-256 hashes, then download and enable.',
          image: '/screenshots/plugin-marketplace.webp',
          accent: '#6ec8ff',
          accentRgb: '110, 200, 255',
        },
        {
          id: 'plugins',
          label: 'Plugins',
          caption: 'Or drag-and-drop .zip or folder plugins in settings with SHA-256 verification and explicit trust prompts.',
          image: '/screenshots/plugins.webp',
          accent: '#d97398',
          accentRgb: '217, 115, 152',
        },
      ],
    },
    highlights: {
      title: 'PC graphics and touch comfort, without compromise',
      items: [
        {
          title: 'Full PC graphics and detail',
          detail:
            'Let your desktop PC handle all the rendering so your tablet or phone shows desktop resolution, draw distance, and lighting instead of downgraded mobile graphics.',
        },
        {
          title: 'Native in-game touch controls',
          detail:
            'Use the touch interface built into the PC version for responsive taps and gestures, without covering the screen in a virtual gamepad overlay.',
        },
        {
          title: 'Touch and desktop stay separate',
          detail:
            'Resolution and fullscreen overrides revert automatically when you exit, leaving your regular keyboard and controller setup untouched.',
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
          title: 'Stream full PC visuals, natively integrated with Foundation Sunshine',
          body: 'Run games at desktop resolution and graphics settings on your PC, then play on a tablet or phone with native touch controls. With Foundation Sunshine, every Sparxie option lives right inside its Web UI for automatic game detection, input switching, and display restore.',
          points: [
            'Play with each game’s own touch interface instead of downgraded mobile clients or virtual gamepad overlays.',
            'Switch between Touch and Keyboard/Controller per entry, and match target FPS to your tablet’s refresh rate automatically.',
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
          title: 'Built-in plugin marketplace, always under your control',
          body: 'Official builds ship completely clean with zero bundled plugins. Browse and download community plugins in the built-in marketplace—or import .zip archives and folders manually—after reviewing capabilities and verification hashes.',
          points: [
            'Plugin games share the same full experience: multi-profile switching, auto-discovery, and custom backgrounds.',
            'The marketplace shows declared capabilities, source links, and SHA-256 hashes up front before you trust and enable.',
            'Open-source templates and packaging tools make it easy for community authors to add new games.',
          ],
          image: '/screenshots/plugin-marketplace.webp',
          imageAlt: 'Sparxie built-in community plugin marketplace',
          linkLabel: 'Browse plugin directory',
          linkHref: '/en/plugins/',
          secondaryLinkLabel: 'Plugin guide & developer docs',
          secondaryLinkHref: '/en/docs/plugins/',
        },
      ],
    },
    setups: {
      title: 'One launcher across three ways to play',
      items: [
        {
          device: 'Game Streaming',
          detail:
            'Stream desktop-grade visuals from your main PC to a tablet or phone and play with native touch controls. Natively integrated with Foundation Sunshine for per-app input switching, cover sync, and automatic display restore.',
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
    pluginsPage: {
      title: 'Community Plugins',
      subtitle:
        'Browse third-party game plugins maintained by community authors, download archives, and verify SHA-256 checksums.',
      searchPlaceholder: 'Search by game, plugin name, or author…',
      searchLabel: 'Search plugins',
      filterAll: 'All',
      countSingular: 'plugin',
      countPlural: 'plugins',
      syncedNote: 'Synced with latest index',
      installHint:
        'After downloading a ZIP, open Sparxie Settings → Third-Party Game Plugins, drop it in, verify the hashes, and enable it.',
      disclaimerTitle: 'Review the risks before enabling',
      disclaimerBody:
        'Every plugin listed here is built and hosted independently by third-party authors. Plugins are not audited by Sparxie, have no sandbox, and run native code with administrator privileges during gameplay. Only install releases from authors you trust.',
      submitTitle: 'Want to list your plugin?',
      submitBody:
        'Build with the official plugin template, publish a GitHub Release, and open a Pull Request to the registry repository.',
      submitCta: 'Submit on GitHub',
      docsCta: 'Read plugin guide',
      emptyTitle: 'No plugins listed yet',
      emptyBody:
        'The community plugin registry is live and ready. Read the plugin guide or open a Pull Request to list the first plugin.',
      noResults: 'No plugins match your search. Try a different keyword.',
      downloadBtn: 'Download ZIP',
      releaseLink: 'Release',
      repoLink: 'Repository',
      homepageLink: 'Homepage',
      copySha: 'Copy',
      copiedSha: 'Copied',
      zipShaLabel: 'ZIP SHA-256',
      dllShaLabel: 'module.dll SHA-256',
      manifestShaLabel: 'plugin.json SHA-256',
      capabilitiesLabel: 'Declared capabilities',
      authorLabel: 'Author',
      licenseLabel: 'License',
      updatedLabel: 'Updated',
      privacyLabel: 'Data & network',
      authorNote: 'Details are provided by the plugin author and not verified by Sparxie.',
      capLabels: {
        injects: 'Injects into game',
        createsProcess: 'Launches game',
        needsArgs: 'Uses launch args',
        hotParams: 'Live FPS tuning',
        disableTouchUi: 'Supports desktop mode',
      },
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
