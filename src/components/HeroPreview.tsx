import { useState } from 'preact/hooks';
import type { SiteCopy } from '../i18n';

interface Props {
  tabs: SiteCopy['preview']['tabs'];
  ariaLabel: string;
}

export default function HeroPreview({ tabs, ariaLabel }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = tabs[activeIndex] ?? tabs[0];

  return (
    <div class="relative">
      {/* Subtle adaptive stage glow echoing Sparxie's background-extracted accent */}
      <div
        class="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] opacity-40 blur-3xl transition-all duration-500 dark:opacity-45"
        style={{
          background: `radial-gradient(65% 65% at 50% 45%, rgba(${current.accentRgb}, 0.45) 0%, rgba(${current.accentRgb}, 0.05) 65%, transparent 100%)`,
        }}
      />

      {/* Frameless WinUI 3 Stage */}
      <div class="overflow-hidden rounded-[20px] border border-[var(--spx-border-strong)] bg-[#14111a] shadow-[0_28px_80px_-24px_rgba(0,0,0,0.65)]">
        <div class="relative aspect-[16/10] w-full overflow-hidden bg-[#14111a]">
          {tabs.map((tab, idx) => (
            <img
              key={tab.id}
              src={tab.image}
              alt={tab.label}
              loading={idx === 0 ? 'eager' : 'lazy'}
              data-zoomable={idx === activeIndex ? '' : undefined}
              class={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 ${
                idx === activeIndex ? 'cursor-zoom-in opacity-100' : 'pointer-events-none opacity-0'
              }`}
            />
          ))}
        </div>

        {/* Clean switcher bar */}
        <div
          class="flex flex-wrap items-center gap-1 border-t border-white/10 bg-[#17131f]/95 px-3 py-2 backdrop-blur-xl"
          role="tablist"
          aria-label={ariaLabel}
        >
          {tabs.map((tab, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                class={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-white/14 text-white'
                    : 'text-[#a69cac] hover:bg-white/6 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <p class="mt-3 text-sm leading-relaxed text-[var(--spx-muted)]">{current.caption}</p>
    </div>
  );
}
