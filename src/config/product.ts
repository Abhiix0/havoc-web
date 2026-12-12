export type ProductDistribution = {
  releaseUrl: string | null
  documentationUrl: string | null
  releaseState: 'pre-release' | 'available' | 'platform-unsupported'
  license: string | null
  releaseVersion: string | null
  installerAvailable: boolean
  installationCommand: string | null
  supportedPlatforms: readonly string[]
  supportedLanguages: readonly string[]
}

export type ProductMetadata = {
  name: 'HAVOC'
  description: string
  productRepositoryUrl: string | null
  websiteSourceRepositoryUrl: string
  distribution: ProductDistribution
}

export const product: ProductMetadata = {
  name: 'HAVOC',
  description:
    'Evidence-driven production readiness workspace for developers and AI coding agents.',
  productRepositoryUrl: null,
  websiteSourceRepositoryUrl: 'https://github.com/Abhiix0/havoc-web',
  distribution: {
    releaseUrl: null,
    documentationUrl: null,
    releaseState: 'pre-release',
    license: null,
    releaseVersion: null,
    installerAvailable: false,
    installationCommand: null,
    supportedPlatforms: [],
    supportedLanguages: [],
  },
}
