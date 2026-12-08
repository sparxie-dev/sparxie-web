import { useEffect, useMemo, useState } from 'preact/hooks';
import type { Locale, SiteCopy } from '../i18n';
import {
  PLUGIN_REGISTRY_REPO_URL,
  fetchPluginIndex,
  formatPluginSize,
  isHttpsUrl,
  type PluginCapability,
  type PluginRegistryIndex,
  type PluginRegistryItem,
} from '../data/plugins';

interface Props {
  locale: Locale;
  initialIndex: PluginRegistryIndex;
  copy: SiteCopy['pluginsPage'];
  docsHref: string;
}

const FILTER_ORDER: PluginCapability[] = ['disableTouchUi', 'hotParams', 'injects'];

export default function PluginDirectory({ locale, initialIndex, copy, docsHref }: Props) {
  const [plugins, setPlugins] = useState<PluginRegistryItem[]>(initialIndex.plugins);
  const [query, setQuery] = useState('');
  const [activeCap, setActiveCap] = useState<'all' | PluginCapability>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [failedIcons, setFailedIcons] = useState<Record<string, boolean>>({});
  const [syncedLive, setSyncedLive] = useState(false);

  // Silent client refresh so visitors still see newly merged plugins between site deploys.
  useEffect(() => {
    const controller = new AbortController();
    fetchPluginIndex(controller.signal, 6000).then((fresh) => {
      if (!fresh || controller.signal.aborted) return;
      if (JSON.stringify(fresh.plugins) !== JSON.stringify(initialIndex.plugins)) {
        setPlugins(fresh.plugins);
        setSyncedLive(true);
      }
    });
    return () => controller.abort();
  }, [initialIndex]);

  const availableFilters = useMemo(
    () => FILTER_ORDER.filter((cap) => plugins.some((p) => p.caps.includes(cap))),
    [plugins],
  );

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return plugins.filter((item) => {
      if (activeCap !== 'all' && !item.caps.includes(activeCap)) {
        return false;
      }
      if (!keyword) return true;
      const haystack = [
        item.id,
        item.displayName.zh,
        item.displayName.en,
        item.summary.zh,
        item.summary.en,
        item.author,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(keyword);
    });
  }, [plugins, query, activeCap]);

  async function handleCopy(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1800);
    } catch {
      // Clipboard API may be unavailable on insecure origins; hash remains selectable.
    }
  }

  if (plugins.length === 0) {
    return (
      <div class="spx-panel mt-8 rounded-2xl p-8 text-center">
        <h2 class="font-display text-xl font-semibold text-[var(--spx-text)]">
          {copy.emptyTitle}
        </h2>
        <p class="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-[var(--spx-muted)]">
          {copy.emptyBody}
        </p>
        <div class="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm">
          <a
            href={PLUGIN_REGISTRY_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            class="spx-btn-primary inline-flex items-center rounded-full px-5 py-2.5 font-semibold"
          >
            {copy.submitCta}
          </a>
          <a
            href={docsHref}
            class="font-semibold text-[var(--spx-accent)] transition hover:underline"
          >
            {copy.docsCta} →
          </a>
        </div>
      </div>
    );
  }

  const colon = locale === 'zh' ? '：' : ': ';
  const countUnit = filtered.length === 1 ? copy.countSingular : copy.countPlural;

  return (
    <div class="mt-8">
      {/* Search & minimal filter controls */}
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label class="relative block flex-1">
          <span class="sr-only">{copy.searchLabel}</span>
          <svg
            class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--spx-muted)]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={query}
            onInput={(e) => setQuery((e.currentTarget as HTMLInputElement).value)}
            placeholder={copy.searchPlaceholder}
            class="spx-panel w-full rounded-xl py-2.5 pl-10 pr-4 text-sm text-[var(--spx-text)] placeholder:text-[var(--spx-muted)] focus:border-[var(--spx-accent)] focus:outline-none"
          />
        </label>

        <div class="flex items-center gap-3 text-xs text-[var(--spx-muted)]">
          <span class="font-mono-data">
            {filtered.length} {countUnit}
          </span>
          {syncedLive && <span>{copy.syncedNote}</span>}
        </div>
      </div>

      {availableFilters.length > 0 && (
        <div class="mt-3 flex flex-wrap items-center gap-1.5" role="group" aria-label={copy.capabilitiesLabel}>
          <button
            type="button"
            onClick={() => setActiveCap('all')}
            aria-pressed={activeCap === 'all'}
            class={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              activeCap === 'all'
                ? 'bg-[var(--spx-accent-soft)] text-[var(--spx-accent)]'
                : 'text-[var(--spx-muted)] hover:bg-[var(--spx-surface)] hover:text-[var(--spx-text)]'
            }`}
          >
            {copy.filterAll}
          </button>
          {availableFilters.map((cap) => {
            const active = activeCap === cap;
            return (
              <button
                key={cap}
                type="button"
                onClick={() => setActiveCap(cap)}
                aria-pressed={active}
                class={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[var(--spx-accent-soft)] text-[var(--spx-accent)]'
                    : 'text-[var(--spx-muted)] hover:bg-[var(--spx-surface)] hover:text-[var(--spx-text)]'
                }`}
              >
                {copy.capLabels[cap] ?? cap}
              </button>
            );
          })}
        </div>
      )}

      {filtered.length === 0 ? (
        <div class="spx-panel mt-6 rounded-2xl p-8 text-center text-sm text-[var(--spx-muted)]">
          {copy.noResults}
        </div>
      ) : (
        <div class="mt-6 space-y-5">
          {filtered.map((plugin) => {
            const name = plugin.displayName[locale];
            const summary = plugin.summary[locale];
            const privacy = plugin.privacyNote?.[locale];
            const showIcon = isHttpsUrl(plugin.iconUrl) && !failedIcons[plugin.id];
            const homepage =
              isHttpsUrl(plugin.homepage) && plugin.homepage !== plugin.repo
                ? plugin.homepage
                : null;
            const capText = plugin.caps
              .map((cap) => copy.capLabels[cap])
              .filter(Boolean)
              .join(locale === 'zh' ? '、' : ', ');

            const hashes = [
              { key: `${plugin.id}:zip`, label: copy.zipShaLabel, value: plugin.latest.zipSha256 },
              { key: `${plugin.id}:dll`, label: copy.dllShaLabel, value: plugin.latest.dllSha256 },
              {
                key: `${plugin.id}:manifest`,
                label: copy.manifestShaLabel,
                value: plugin.latest.manifestSha256,
              },
            ];

            return (
              <article key={plugin.id} class="spx-panel-strong rounded-2xl p-6 sm:p-7">
                <div class="flex flex-wrap items-start justify-between gap-4">
                  <div class="flex items-start gap-3.5">
                    {showIcon ? (
                      <img
                        src={plugin.iconUrl}
                        alt=""
                        loading="lazy"
                        width={44}
                        height={44}
                        onError={() =>
                          setFailedIcons((prev) => ({ ...prev, [plugin.id]: true }))
                        }
                        class="mt-0.5 h-11 w-11 shrink-0 rounded-xl border border-[var(--spx-border)] bg-[var(--spx-bg-subtle)] object-cover"
                      />
                    ) : (
                      <div
                        class="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--spx-border)] bg-[var(--spx-bg-subtle)] font-display text-base font-semibold text-[var(--spx-muted)]"
                        aria-hidden="true"
                      >
                        {name.slice(0, 1).toUpperCase()}
                      </div>
                    )}

                    <div>
                      <div class="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <h2 class="font-display text-xl font-bold text-[var(--spx-text)] sm:text-2xl">
                          {name}
                        </h2>
                        <span class="font-mono-data text-xs font-medium text-[var(--spx-accent)]">
                          v{plugin.latest.version}
                        </span>
                      </div>
                      <p class="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--spx-muted)]">
                        <span class="font-mono-data">{plugin.id}</span>
                        <span>
                          {copy.authorLabel}
                          {colon}
                          {plugin.author}
                        </span>
                        <span>
                          {copy.licenseLabel}
                          {colon}
                          {plugin.license}
                        </span>
                        <time class="font-mono-data">
                          {copy.updatedLabel} {plugin.latest.publishedAt.slice(0, 10)}
                        </time>
                      </p>
                    </div>
                  </div>

                  <a
                    href={plugin.latest.downloadUrl}
                    class="spx-btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                  >
                    <span>{copy.downloadBtn}</span>
                    <span class="font-mono-data text-xs opacity-75">
                      {formatPluginSize(plugin.latest.sizeBytes)}
                    </span>
                  </a>
                </div>

                <p class="mt-4 text-sm leading-relaxed text-[var(--spx-text)]/90">{summary}</p>

                {capText && (
                  <p class="mt-2.5 text-xs leading-relaxed text-[var(--spx-muted)]">
                    <span class="font-medium text-[var(--spx-text)]/80">
                      {copy.capabilitiesLabel}
                      {colon}
                    </span>
                    {capText}
                  </p>
                )}

                {privacy && (
                  <p class="mt-2 text-xs leading-relaxed text-[var(--spx-muted)]">
                    <span class="font-medium text-[var(--spx-text)]/80">
                      {copy.privacyLabel}
                      {colon}
                    </span>
                    {privacy}
                  </p>
                )}

                <p class="mt-2 text-xs text-[var(--spx-muted)]/85">{copy.authorNote}</p>

                {/* SHA-256 verification box aligned with DownloadPage */}
                <div class="mt-5 space-y-3 rounded-xl bg-black/5 p-4 text-xs dark:bg-black/40">
                  {hashes.map(({ key, label, value }) => {
                    const isCopied = copiedKey === key;
                    return (
                      <div key={key}>
                        <div class="flex items-center justify-between gap-2 text-[var(--spx-muted)]">
                          <span class="font-medium">{label}</span>
                          <button
                            type="button"
                            onClick={() => handleCopy(key, value)}
                            class="cursor-pointer rounded-md px-2 py-0.5 text-xs font-medium text-[var(--spx-accent)] transition hover:bg-[var(--spx-accent-soft)]"
                          >
                            {isCopied ? copy.copiedSha : copy.copySha}
                          </button>
                        </div>
                        <code class="font-mono-data mt-1 block break-all text-[var(--spx-text)]/90">
                          {value}
                        </code>
                      </div>
                    );
                  })}
                </div>

                <div class="mt-5 flex flex-wrap items-center gap-5 border-t border-[var(--spx-border)] pt-4 text-xs">
                  <a
                    href={plugin.latest.releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="font-semibold text-[var(--spx-accent)] hover:underline"
                  >
                    {copy.releaseLink} ↗
                  </a>
                  <a
                    href={plugin.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="text-[var(--spx-muted)] transition hover:text-[var(--spx-text)]"
                  >
                    {copy.repoLink} ↗
                  </a>
                  {homepage && (
                    <a
                      href={homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      class="text-[var(--spx-muted)] transition hover:text-[var(--spx-text)]"
                    >
                      {copy.homepageLink} ↗
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
