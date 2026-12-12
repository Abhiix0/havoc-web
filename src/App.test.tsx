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
      screen.getByRole('heading', { name: /tests pass/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /investigate/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /your agent builds/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /get havoc/i }),
    ).toBeInTheDocument()
  })

  it('shows unavailable distribution honestly and omits an unverified repository', () => {
    render(<App />)

    expect(screen.getAllByText(/release unavailable|download unavailable/i).length)
      .toBeGreaterThan(0)
    expect(product.productRepositoryUrl).toBeNull()
    expect(screen.queryByRole('link', { name: /github/i })).not.toBeInTheDocument()
  })

  it('connects primary section navigation to existing landmarks', () => {
    render(<App />)

    expect(screen.getAllByRole('link', { name: 'Product' })[0]).toHaveAttribute(
      'href',
      '#workspace',
    )
    expect(screen.getAllByRole('link', { name: 'MCP' })[0]).toHaveAttribute(
      'href',
      '#mcp',
    )
  })
})
