import { FORK_APK_URL, FORK_MOBILE_GUIDE } from '../../../../shared/updater/fork-releases'
import type { Platform } from './MobileHero'
import { translate } from '@/i18n/i18n'
import type { Translate } from '@/i18n/use-translate'

export type InstallCopy = { ctaLabel: string; url: string }

export const ANDROID_INSTALL_GUIDE_URL = FORK_MOBILE_GUIDE

export function getInstallCopy(platform: Platform, t: Translate = translate): InstallCopy {
  return platform === 'ios'
    ? {
        ctaLabel: t('fork.iosGuide', 'iOS build guide'),
        url: `${FORK_MOBILE_GUIDE}#ios`
      }
    : {
        ctaLabel: t('auto.components.mobile.mobile.platform.copy.downloadApk', 'Download APK'),
        url: FORK_APK_URL
      }
}
