export type ReleaseState =
  | 'available'
  | 'pre-release'
  | 'platform-unsupported'
  | 'missing-metadata'
  | 'download-unavailable'

export type PlatformId = 'macos-arm64' | 'macos-x64' | 'linux-x64' | 'windows-x64'

export type PlatformOption = {
  id: PlatformId
  label: string
  architecture: string
  installerUrl: string | null
  command: string | null
  fileName: string | null
}

export type ReleaseAsset = {
  platform: PlatformId
  architecture: string
  url: string
  fileName: string
  checksumSha256?: string
}

export type ProductDistribution = {
  releaseUrl: string | null
  releaseNotesUrl: string | null
  documentationUrl: string | null
  mcpSetupUrl: string | null
  releaseState: ReleaseState
  releaseVersion: string | null
  license: string | null
  installerAvailable: boolean
  installationCommand: string | null
  prerequisites: readonly string[]
  supportedPlatforms: readonly PlatformId[]
  supportedArchitectures: readonly string[]
  supportedLanguages: readonly string[]
  releaseAssets: readonly ReleaseAsset[]
  platformOptions: readonly PlatformOption[]
}

export type ProductMetadata = {
  name: 'HAVOC'
  description: string
  productRepositoryUrl: string | null
  websiteSourceRepositoryUrl: string
  distribution: ProductDistribution
}

export function resolvePlatformAvailability(
  distribution: ProductDistribution,
  platformId: PlatformId | '',
): {
  state: ReleaseState
  message: string
  downloadUrl: string | null
  command: string | null
  canDownload: boolean
} {
  if (!platformId) {
    if (distribution.releaseState === 'missing-metadata') {
      return {
        state: 'missing-metadata',
        message: 'Release metadata is not yet available.',
        downloadUrl: null,
        command: null,
        canDownload: false,
      }
    }
    if (distribution.releaseState === 'pre-release' || !distribution.installerAvailable) {
      return {
        state: 'pre-release',
        message: 'Pre-release — no public installer has been published yet.',
        downloadUrl: null,
        command: distribution.installationCommand,
        canDownload: false,
      }
    }
    return {
      state: 'download-unavailable',
      message: 'Select a platform to inspect verified installer availability.',
      downloadUrl: null,
      command: distribution.installationCommand,
      canDownload: false,
    }
  }

  if (distribution.releaseState === 'missing-metadata') {
    return {
      state: 'missing-metadata',
      message: 'Release metadata is currently unavailable for this platform.',
      downloadUrl: null,
      command: null,
      canDownload: false,
    }
  }

  if (distribution.releaseState === 'pre-release' || !distribution.installerAvailable) {
    return {
      state: 'pre-release',
      message: 'No verified installer is published for this platform yet.',
      downloadUrl: null,
      command: distribution.installationCommand,
      canDownload: false,
    }
  }

  const asset = distribution.releaseAssets.find((item) => item.platform === platformId)
  const option = distribution.platformOptions.find((item) => item.id === platformId)

  if (!distribution.supportedPlatforms.includes(platformId)) {
    return {
      state: 'platform-unsupported',
      message: `${option?.label ?? 'Selected platform'} is not currently supported.`,
      downloadUrl: null,
      command: null,
      canDownload: false,
    }
  }

  if (asset?.url) {
    return {
      state: 'available',
      message: `Verified release${distribution.releaseVersion ? ` ${distribution.releaseVersion}` : ''} ready for ${option?.label ?? asset.platform}.`,
      downloadUrl: asset.url,
      command: option?.command ?? distribution.installationCommand,
      canDownload: true,
    }
  }

  return {
    state: 'download-unavailable',
    message: `No download asset is currently published for ${option?.label ?? platformId}.`,
    downloadUrl: null,
    command: option?.command ?? distribution.installationCommand,
    canDownload: false,
  }
}

export const product: ProductMetadata = {
  name: 'HAVOC',
  description:
    'Evidence-driven production readiness workspace for developers and AI coding agents.',
  productRepositoryUrl: null,
  websiteSourceRepositoryUrl: 'https://github.com/Abhiix0/havoc-web',
  distribution: {
    releaseUrl: null,
    releaseNotesUrl: null,
    documentationUrl: null,
    mcpSetupUrl: null,
    releaseState: 'pre-release',
    releaseVersion: null,
    license: null,
    installerAvailable: false,
    installationCommand: null,
    prerequisites: [],
    supportedPlatforms: [],
    supportedArchitectures: [],
    supportedLanguages: [],
    releaseAssets: [],
    platformOptions: [
      {
        id: 'macos-arm64',
        label: 'macOS (Apple Silicon)',
        architecture: 'arm64',
        installerUrl: null,
        command: null,
        fileName: null,
      },
      {
        id: 'macos-x64',
        label: 'macOS (Intel)',
        architecture: 'x64',
        installerUrl: null,
        command: null,
        fileName: null,
      },
      {
        id: 'linux-x64',
        label: 'Linux (x64)',
        architecture: 'x64',
        installerUrl: null,
        command: null,
        fileName: null,
      },
      {
        id: 'windows-x64',
        label: 'Windows (x64)',
        architecture: 'x64',
        installerUrl: null,
        command: null,
        fileName: null,
      },
    ],
  },
}
