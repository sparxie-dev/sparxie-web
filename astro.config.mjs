import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import preact from '@astrojs/preact';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://sparxie.dev',
  integrations: [
    preact(),
    starlight({
      title: 'Sparxie',
      description: '面向触屏与串流设备的 Windows 游戏启动器（WinUI 3）',
      favicon: '/favicon.ico',
      logo: {
        src: './public/images/sparxie-mark.svg',
        alt: 'Sparxie',
      },
      defaultLocale: 'root',
      locales: {
        root: {
          label: '简体中文',
          lang: 'zh-CN',
        },
        en: {
          label: 'English',
          lang: 'en',
        },
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/sparxie-dev/Sparxie',
        },
      ],
      customCss: ['./src/styles/starlight.css'],
      sidebar: [
        {
          label: '使用指南',
          translations: { en: 'User Guide' },
          items: [
            {
              label: '快速上手',
              translations: { en: 'Getting Started' },
              slug: 'docs/getting-started',
            },
            {
              label: '游戏与配置管理',
              translations: { en: 'Games & Profiles' },
              slug: 'docs/games-and-profiles',
            },
            {
              label: 'Sunshine 串流联动',
              translations: { en: 'Sunshine Streaming' },
              slug: 'docs/streaming',
            },
            {
              label: '故障排查与配置恢复',
              translations: { en: 'Troubleshooting & Recovery' },
              slug: 'docs/troubleshooting',
            },
          ],
        },
        {
          label: '插件生态',
          translations: { en: 'Plugins' },
          items: [
            {
              label: '第三方游戏插件',
              translations: { en: 'Third-Party Plugins' },
              slug: 'docs/plugins',
            },
          ],
        },
        {
          label: '合规与致谢',
          translations: { en: 'Legal & Credits' },
          items: [
            {
              label: '开源许可与风险声明',
              translations: { en: 'License & Safety Notice' },
              slug: 'docs/license-and-safety',
            },
            {
              label: '致谢',
              translations: { en: 'Acknowledgements' },
              slug: 'docs/credits',
            },
          ],
        },
      ],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
