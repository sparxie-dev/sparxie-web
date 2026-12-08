export type PluginCapability =
  | 'createsProcess'
  | 'injects'
  | 'needsArgs'
  | 'hotParams'
  | 'disableTouchUi';

export interface LocalizedText {
  zh: string;
  en: string;
}

export interface PluginLatestRelease {
  version: string;
  publishedAt: string;
  releaseUrl: string;
  downloadUrl: string;
  sizeBytes: number;
  zipSha256: string;
  dllSha256: string;
  manifestSha256: string;
}

export interface PluginRegistryItem {
  id: string;
  displayName: LocalizedText;
  summary: LocalizedText;
  author: string;
  repo: string;
  homepage?: string;
  license: string;
  abiMajor: number;
  abiMinor: number;
  caps: PluginCapability[];
  iconUrl?: string;
  privacyNote?: LocalizedText;
  latest: PluginLatestRelease;
}

export interface PluginRegistryIndex {
  schemaVersion: 1;
  plugins: PluginRegistryItem[];
}

export const PLUGIN_REGISTRY_REPO_URL = 'https://github.com/sparxie-dev/plugin-registry';

export const PLUGIN_REGISTRY_SOURCES = [
  'https://cdn.jsdelivr.net/gh/sparxie-dev/plugin-registry@main/v1/index.json',
  'https://raw.githubusercontent.com/sparxie-dev/plugin-registry/main/v1/index.json',
] as const;

export const EMPTY_PLUGIN_INDEX: PluginRegistryIndex = {
  schemaVersion: 1,
  plugins: [],
};

const SHA256_RE = /^[0-9a-f]{64}$/;

export function isHttpsUrl(url: unknown): url is string {
  if (typeof url !== 'string') return false;
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
}

function isLocalizedText(value: unknown): value is LocalizedText {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as LocalizedText).zh === 'string' &&
    typeof (value as LocalizedText).en === 'string'
  );
}

function isValidItem(value: unknown): value is PluginRegistryItem {
  if (typeof value !== 'object' || value === null) return false;
  const item = value as PluginRegistryItem;
  const latest = item.latest;
  return (
    typeof item.id === 'string' &&
    item.id.length > 0 &&
    isLocalizedText(item.displayName) &&
    isLocalizedText(item.summary) &&
    typeof item.author === 'string' &&
    isHttpsUrl(item.repo) &&
    typeof item.license === 'string' &&
    Array.isArray(item.caps) &&
    typeof latest === 'object' &&
    latest !== null &&
    typeof latest.version === 'string' &&
    typeof latest.publishedAt === 'string' &&
    isHttpsUrl(latest.releaseUrl) &&
    isHttpsUrl(latest.downloadUrl) &&
    typeof latest.sizeBytes === 'number' &&
    SHA256_RE.test(latest.zipSha256) &&
    SHA256_RE.test(latest.dllSha256) &&
    SHA256_RE.test(latest.manifestSha256)
  );
}

export function isValidPluginIndex(value: unknown): value is PluginRegistryIndex {
  if (typeof value !== 'object' || value === null) return false;
  const index = value as PluginRegistryIndex;
  return (
    index.schemaVersion === 1 &&
    Array.isArray(index.plugins) &&
    index.plugins.every(isValidItem)
  );
}

export async function fetchPluginIndex(
  signal?: AbortSignal,
  timeoutMs = 8000,
): Promise<PluginRegistryIndex | null> {
  for (const url of PLUGIN_REGISTRY_SOURCES) {
    if (signal?.aborted) return null;
    const reqController = new AbortController();
    const timer = setTimeout(() => reqController.abort(), timeoutMs);
    const onParentAbort = () => reqController.abort();
    signal?.addEventListener('abort', onParentAbort, { once: true });
    try {
      const res = await fetch(url, {
        headers: { Accept: 'application/json' },
        signal: reqController.signal,
      });
      if (!res.ok) continue;
      const data: unknown = await res.json();
      if (isValidPluginIndex(data)) {
        return data;
      }
    } catch {
      if (signal?.aborted) return null;
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener('abort', onParentAbort);
    }
  }
  return null;
}

let cachedBuildIndex: Promise<PluginRegistryIndex> | undefined;

export function getBuildTimePluginIndex(): Promise<PluginRegistryIndex> {
  cachedBuildIndex ??= fetchPluginIndex().then((index) => index ?? EMPTY_PLUGIN_INDEX);
  return cachedBuildIndex;
}

export function formatPluginSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
