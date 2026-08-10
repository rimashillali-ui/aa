function isCloudflare(url: string) {
  return url.includes('.workers.dev') || url.includes('devoiratouna.')
}

function isGitHub(url: string) {
  return url.includes('github.com') || url.includes('raw.githubusercontent.com')
}

function isGoogleDrive(url: string) {
  return url.includes('drive.google.com')
}

function isOneDrive(url: string) {
  return url.includes('1drv.ms') || url.includes('onedrive.live.com')
}

function toGitHubRaw(url: string) {
  return url.replace('github.com', 'raw.githubusercontent.com').replace('/blob/', '/')
}

function toGDriveEmbed(url: string) {
  const id = url.match(/\/d\/(.+?)\//)?.[1]
  return id ? `https://drive.google.com/file/d/${id}/preview` : url
}

function toGDriveDownload(url: string) {
  const id = url.match(/\/d\/(.+?)\//)?.[1]
  return id ? `https://drive.google.com/uc?export=download&id=${id}` : url
}

function toOneDriveEmbed(url: string) {
  return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(url)}`
}

export function toPreviewUrl(source: string): string {
  const base = source.split('?')[0] ?? source
  if (isCloudflare(source)) return base
  if (isGitHub(source)) {
    const raw = toGitHubRaw(base)
    return `https://docs.google.com/gview?url=${encodeURIComponent(raw)}&embedded=true`
  }
  if (isGoogleDrive(source)) return toGDriveEmbed(base)
  if (isOneDrive(source)) return toOneDriveEmbed(base)
  return source
}

export function toDownloadUrl(source: string): string {
  const base = source.split('?')[0] ?? source
  if (isCloudflare(source)) return `${base}?download`
  if (isGitHub(source)) return toGitHubRaw(base)
  if (isGoogleDrive(source)) return toGDriveDownload(base)
  return source
}
