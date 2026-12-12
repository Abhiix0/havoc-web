export type ProductDistribution = {
  releaseUrl: string | null
  installationCommand: string | null
  supportedPlatforms: readonly string[]
  supportedLanguages: readonly string[]
}

export type ProductMetadata = {
  name: 'HAVOC'
  description: string
  distribution: ProductDistribution
}

export const product: ProductMetadata = {
  name: 'HAVOC',
  description:
    'Evidence-driven production readiness workspace for developers and AI coding agents.',
  distribution: {
    releaseUrl: null,
    installationCommand: null,
    supportedPlatforms: [],
    supportedLanguages: [],
  },
}
