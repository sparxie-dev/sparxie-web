export interface ReleaseAsset {
  name: string;
  sizeBytes: number;
  downloadUrl: string;
  sha256: string;
}

export interface ReleaseEntry {
  version: string;
  tag: string;
  date: string;
  isLatest?: boolean;
  summary: {
    zh: string;
    en: string;
  };
  highlights: {
    zh: string[];
    en: string[];
  };
  asset: ReleaseAsset;
  releaseUrl: string;
}

export const RELEASES: ReleaseEntry[] = [
  {
    version: '0.2.1',
    tag: 'v0.2.1',
    date: '2026-11-26',
    isLatest: true,
    summary: {
      zh: '修复纯触屏启动与管理员选择器问题、增强配置容错，并统一顶层 disableTouchUi 开关与插件 ABI 1.1 支持。',
      en: 'Fixes touch-only launch and elevated file picker issues, strengthens per-profile config recovery, and adds unified top-level disableTouchUi with Plugin ABI 1.1.',
    },
    highlights: {
      zh: [
        '修复原神 / 星铁关闭帧率解锁、仅启用触屏界面时启动失败的问题',
        '文件与目录选择器改用 Windows App SDK 选择器，修复提权运行下无法打开的问题',
        'config.json 改为逐条 Profile 校验与修复，单条异常不再清空整份配置',
        '新增统一顶层 disableTouchUi 开关，供 Sunshine 等外部启动器通过配置与 Broker gRPC 控制',
        '新增插件 ABI 1.1（向后兼容 1.0），支持可选 disableTouchUi 能力声明',
      ],
      en: [
        'Fixed touch-only launch failure for Genshin Impact / Honkai: Star Rail when FPS unlock is disabled',
        'Switched file/folder pickers to Windows App SDK pickers to work reliably under elevated privileges',
        'Per-profile validation and recovery for config.json so a single malformed entry never wipes the list',
        'Unified top-level disableTouchUi switch in config.json and Broker gRPC for Sunshine and external launchers',
        'Plugin ABI 1.1 (backward-compatible with 1.0) with optional disableTouchUi capability',
      ],
    },
    asset: {
      name: 'Sparxie-desktop-0.2.1-win-x64.zip',
      sizeBytes: 86295160,
      downloadUrl:
        'https://github.com/sparxie-dev/Sparxie/releases/download/v0.2.1/Sparxie-desktop-0.2.1-win-x64.zip',
      sha256: '53BC95771FB0F8883605B33AAE4ACB19F66FAC0D81323359488D57028763062A',
    },
    releaseUrl: 'https://github.com/sparxie-dev/Sparxie/releases/tag/v0.2.1',
  },
  {
    version: '0.2.0',
    tag: 'v0.2.0',
    date: '2026-11-26',
    summary: {
      zh: '支持第三方游戏插件（实验性），主页直接展示启动失败诊断信息，单实例运行，安装包体积缩减至约 79.6 MB。',
      en: 'Introduces experimental third-party game plugins, visible launch diagnostics, single-instance activation, and a slimmer package.',
    },
    highlights: {
      zh: [
        '新增第三方游戏插件（实验性）：支持拖放 .zip 或文件夹导入、SHA-256 哈希核对与风险确认',
        '启动失败在主页直接展示原因与处理建议，支持一键复制诊断信息',
        '单实例运行：重复启动时自动唤回已有窗口',
        '自动查找列出全部安装路径并标注已被其他配置占用的项',
        '移除未使用的 AI / ML 组件，安装包大幅瘦身',
      ],
      en: [
        'Experimental third-party game plugins with drag-and-drop import, SHA-256 verification, and trust prompts',
        'Clear launch failure diagnostics on the home screen with one-click copy',
        'Single-instance behavior that focuses the existing window on relaunch',
        'Auto-discovery lists all detected installations and flags paths already used by other profiles',
        'Removed unused AI/ML runtime components for a significantly smaller download',
      ],
    },
    asset: {
      name: 'Sparxie-desktop-0.2.0-win-x64.zip',
      sizeBytes: 83466000,
      downloadUrl:
        'https://github.com/sparxie-dev/Sparxie/releases/download/v0.2.0/Sparxie-desktop-0.2.0-win-x64.zip',
      sha256: 'FAD15AED3D516FDD76C2C093C4C6C2C615DC05BA8E81B40B66A815143DDB1A7B',
    },
    releaseUrl: 'https://github.com/sparxie-dev/Sparxie/releases/tag/v0.2.0',
  },
  {
    version: '0.1.0',
    tag: 'v0.1.0',
    date: '2026-11-12',
    summary: {
      zh: '首个公开发布版本：支持原神、崩坏：星穹铁道、绝区零触屏模式启动，内置多配置、官方动态背景与帧率解锁。',
      en: 'Initial public release supporting touch-mode launch for Genshin Impact, Honkai: Star Rail, and Zenless Zone Zero with multi-profile management and FPS unlock.',
    },
    highlights: {
      zh: [
        '三款游戏多配置管理、自动查找路径与按区服自动命名',
        '启动设置：无边框窗口、附加参数、分辨率与全屏退出即还原',
        '支持绝区零 Steam 版（steam://）启动与即时异常提示',
        '官方静态与动态背景切换、主题色自动跟随',
        '原神 / 星铁帧率解锁与后台限帧，关闭启动器后游戏照常运行',
      ],
      en: [
        'Multi-profile management with auto-discovery and automatic server region labeling',
        'Launch options: borderless window, extra arguments, and temporary resolution/fullscreen overrides',
        'Zenless Zone Zero Steam (steam://) launch support',
        'Official static and animated backgrounds with adaptive accent colors',
        'FPS unlock and background FPS cap for Genshin Impact & Honkai: Star Rail; games keep running after closing the launcher',
      ],
    },
    asset: {
      name: 'Sparxie-desktop-0.1.0-win-x64.zip',
      sizeBytes: 101290000,
      downloadUrl:
        'https://github.com/sparxie-dev/Sparxie/releases/download/v0.1.0/Sparxie-desktop-0.1.0-win-x64.zip',
      sha256: 'B317A4E0B66A98C9C0183E3090D9A736FE26E4B72F870CC2E4362E86CC7738AC',
    },
    releaseUrl: 'https://github.com/sparxie-dev/Sparxie/releases/tag/v0.1.0',
  },
];

export const LATEST_RELEASE = RELEASES[0];

export function formatBytes(bytes: number): string {
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}
