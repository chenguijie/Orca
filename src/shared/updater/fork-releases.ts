export const FORK_REPO = 'chenguijie/Orca'
export const FORK_URL = `https://github.com/${FORK_REPO}`
export const UPSTREAM_REPO = 'stablyai/orca'
export const FORK_MOBILE_GUIDE = `${FORK_URL}/blob/main/mobile/DISTRIBUTION.md`
export const FORK_SUPPORT_URL = `${FORK_URL}/blob/main/PUMPKII.md#support`
export const FORK_APK_URL = `${FORK_URL}/releases/download/pumpkii-android/Orca-Pumpkii.apk`

export type UpstreamRelease = {
  installed: string
  version: string
  newer: boolean
  ahead: number | null
}

export function upstreamComparison(version: string): string {
  return `compare/main...stablyai:v${version}`
}
