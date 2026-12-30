import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'
import { product, resolvePlatformAvailability, type ProductDistribution } from './config/product'

const baseDistribution: ProductDistribution = {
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
    { id: 'macos-arm64', label: 'macOS (Apple Silicon)', architecture: 'arm64', installerUrl: null, command: null, fileName: null },
    { id: 'linux-x64', label: 'Linux (x64)', architecture: 'x64', installerUrl: null, command: null, fileName: null },
    { id: 'windows-x64', label: 'Windows (x64)', architecture: 'x64', installerUrl: null, command: null, fileName: null },
  ],
}

describe('HAVOC V2 homepage', () => {
  it('renders the four-section hierarchy without obsolete wrappers', () => {
    const { container } = render(<App />)

    expect(screen.getByRole('heading', { name: /your code works/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /passing tests aren't proof/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /your agent builds/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /get havoc/i })).toBeInTheDocument()

    expect(container.querySelector('#top')).toBeInTheDocument()
    expect(container.querySelector('#problem')).toBeInTheDocument()
    expect(container.querySelector('#workspace')).toBeInTheDocument()
    expect(container.querySelector('#mcp')).toBeInTheDocument()
    expect(container.querySelector('#download')).toBeInTheDocument()
    expect(container.querySelector('#footer')).toBeInTheDocument()
    expect(container.querySelector('.pixel-breach')).not.toBeInTheDocument()
    expect(container.querySelector('.ghost-journey')).not.toBeInTheDocument()
  })

  it('shows honest pre-release status and omits unverified external links', () => {
    render(<App />)

    expect(screen.getByRole('button', { name: /release unavailable/i })).toBeDisabled()
    expect(screen.getByText(/no public installer has been published yet/i)).toBeInTheDocument()
    expect(product.productRepositoryUrl).toBeNull()
    expect(screen.queryByRole('link', { name: /github/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /docs/i })).not.toBeInTheDocument()
  })

  it('connects navigation landmarks and supports mobile menu escape close', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getAllByRole('link', { name: 'Product' })[0]).toHaveAttribute('href', '#workspace')
    expect(screen.getAllByRole('link', { name: 'MCP' })[0]).toHaveAttribute('href', '#mcp')
    expect(screen.getAllByRole('link', { name: 'Download' })[0]).toHaveAttribute('href', '#download')
    expect(screen.getByRole('link', { name: /get havoc/i })).toHaveAttribute('href', '#download')
    expect(screen.getByRole('link', { name: /explore product/i })).toHaveAttribute('href', '#workspace')

    const ghostBtn = screen.getByRole('button', { name: /play havoc ghost peek/i })
    await user.click(ghostBtn)
    await user.click(ghostBtn)
    expect(ghostBtn).toBeEnabled()

    expect(document.querySelector('.hero-layer-tile')).toBeInTheDocument()
    expect(document.querySelector('.hero-layer-hand')).toBeInTheDocument()
    expect(document.querySelector('.hero-layer-breach')).toBeInTheDocument()
    expect(document.querySelector('.hero-layer-fracture')).toBeInTheDocument()
    expect(document.querySelector('.hero-layer-rays')).toBeInTheDocument()

    const toggle = screen.getByRole('button', { name: 'Navigation menu' })
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await user.keyboard('{Escape}')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveFocus()
  })

  it('defaults workspace to Mutation diff and supports tab switching and evidence jump', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByRole('tab', { name: 'Mutation' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent(/value <= max/)
    expect(screen.getByRole('tabpanel')).toHaveTextContent(/value < max/)

    await user.click(screen.getByRole('button', { name: /inspect evidence/i }))
    expect(screen.getByRole('tab', { name: 'Evidence' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent(/Boundary evidence artifact/i)

    const findingsTab = screen.getByRole('tab', { name: 'Findings' })
    findingsTab.focus()
    await user.keyboard('{ArrowLeft}')
    expect(screen.getByRole('tab', { name: 'Mutation' })).toHaveFocus()
  })

  it('updates platform availability notice when user picks a platform', async () => {
    const user = userEvent.setup()
    render(<App />)

    const select = screen.getByLabelText(/choose platform/i)
    await user.selectOptions(select, 'macos-arm64')
    expect(screen.getByRole('status')).toHaveTextContent(/no verified installer is published for this platform yet/i)
  })
})

describe('resolvePlatformAvailability', () => {
  it('handles pre-release, available, unsupported, missing-metadata, and download-unavailable states', () => {
    expect(resolvePlatformAvailability(baseDistribution, 'macos-arm64').state).toBe('pre-release')

    expect(
      resolvePlatformAvailability({ ...baseDistribution, releaseState: 'missing-metadata' }, 'macos-arm64').state,
    ).toBe('missing-metadata')

    const available: ProductDistribution = {
      ...baseDistribution,
      releaseState: 'available',
      releaseVersion: '1.0.0',
      installerAvailable: true,
      supportedPlatforms: ['macos-arm64', 'linux-x64'],
      releaseAssets: [
        {
          platform: 'macos-arm64',
          architecture: 'arm64',
          url: 'https://example.invalid/havoc-arm64.dmg',
          fileName: 'havoc-arm64.dmg',
        },
      ],
    }

    const mac = resolvePlatformAvailability(available, 'macos-arm64')
    expect(mac.state).toBe('available')
    expect(mac.canDownload).toBe(true)
    expect(mac.downloadUrl).toBe('https://example.invalid/havoc-arm64.dmg')

    expect(resolvePlatformAvailability(available, 'linux-x64').state).toBe('download-unavailable')
    expect(resolvePlatformAvailability(available, 'windows-x64').state).toBe('platform-unsupported')
  })
})
