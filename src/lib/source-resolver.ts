import { toPreviewUrl, toDownloadUrl } from './url-helpers'

export async function resolveSource(
  sources: string[],
  mode: 'preview' | 'download'
): Promise<string | null> {
  for (const src of sources) {
    try {
      const base = src.split('?')[0] ?? src
      const res = await fetch(base, {
        method: 'HEAD',
        signal: AbortSignal.timeout(3000),
      })
      if (res.ok) return mode === 'preview' ? toPreviewUrl(src) : toDownloadUrl(src)
    } catch {
      /* essayer la suivante */
    }
  }
  return null
}
