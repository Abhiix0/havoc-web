import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import { product } from './config/product'

describe('HAVOC homepage', () => {
  beforeEach(() => {
    sessionStorage.clear()
  })

  it('renders the complete editorial page hierarchy', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: /your code/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /passing tests/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /explore havoc/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /your agent writes/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /get havoc/i }),
    ).toBeInTheDocument()
  })

  it('shows unavailable distribution honestly and links the repository', () => {
    render(<App />)

    expect(screen.getAllByText(/release unavailable|download unavailable/i).length)
      .toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: /source/i })[0])
      .toHaveAttribute('href', product.websiteSourceRepositoryUrl)
  })

  it('connects primary section navigation to existing landmarks', () => {
    render(<App />)

    expect(screen.getAllByRole('link', { name: 'Problem' })[0]).toHaveAttribute(
      'href',
      '#problem',
    )
    expect(screen.getAllByRole('link', { name: 'Workspace' })[0]).toHaveAttribute(
      'href',
      '#workspace',
    )
    expect(screen.getAllByRole('link', { name: 'MCP' })[0]).toHaveAttribute(
      'href',
      '#mcp',
    )
  })
})
