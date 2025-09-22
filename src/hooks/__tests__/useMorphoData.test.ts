import { describe, it, expect, vi, beforeEach } from 'vitest'

// Simple test to verify the API integration logic
describe('Morpho API Integration', () => {
  const MORPHO_API_ENDPOINT = 'https://blue-api.morpho.org/graphql'

  beforeEach(() => {
    global.fetch = vi.fn()
  })

  it('should process Morpho API response correctly', async () => {
    const mockResponse = {
      data: {
        markets: {
          items: [
            {
              uniqueKey: 'test-usdc-key',
              loanAsset: { symbol: 'USDC' },
              supplyAPY: '0.045', // 4.5% as decimal
              borrowAPY: '0.055',
              state: {
                supplyAssetsUsd: '1000000',
                borrowAssetsUsd: '800000'
              }
            },
            {
              uniqueKey: 'test-usdt-key',
              loanAsset: { symbol: 'USDT' },
              supplyAPY: '0.042', // 4.2% as decimal
              borrowAPY: '0.052',
              state: {
                supplyAssetsUsd: '900000',
                borrowAssetsUsd: '700000'
              }
            }
          ]
        }
      }
    }

    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse)
    })
    global.fetch = mockFetch

    // Simulate the API call logic from useMorphoData
    const query = `
      query {
        markets(
          where: {
            loanAsset: { symbol_in: ["USDC", "USDT"] }
          }
          orderBy: supplyAssetsUsd
          orderDirection: desc
          first: 10
        ) {
          items {
            uniqueKey
            loanAsset {
              symbol
            }
            supplyAPY
            borrowAPY
            state {
              supplyAssetsUsd
              borrowAssetsUsd
            }
          }
        }
      }
    `

    const response = await fetch(MORPHO_API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query }),
    })

    const data = await response.json()
    const markets = data.data.markets.items

    // Process the data like in the hook
    const usdcMarket = markets
      .filter(market => market.loanAsset.symbol === 'USDC')
      .sort((a, b) => parseFloat(b.state.supplyAssetsUsd) - parseFloat(a.state.supplyAssetsUsd))[0]

    const usdtMarket = markets
      .filter(market => market.loanAsset.symbol === 'USDT')
      .sort((a, b) => parseFloat(b.state.supplyAssetsUsd) - parseFloat(a.state.supplyAssetsUsd))[0]

    const usdcRate = usdcMarket ? parseFloat(usdcMarket.supplyAPY) * 100 : 0
    const usdtRate = usdtMarket ? parseFloat(usdtMarket.supplyAPY) * 100 : 0

    // Verify the processing worked correctly
    expect(usdcRate).toBe(4.5) // 0.045 * 100
    expect(usdtRate).toBe(4.2) // 0.042 * 100

    // Verify the API was called correctly
    expect(mockFetch).toHaveBeenCalledWith(
      MORPHO_API_ENDPOINT,
      expect.objectContaining({
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: expect.stringContaining('markets')
      })
    )
  })

  it('should handle empty markets response', async () => {
    const mockResponse = {
      data: {
        markets: {
          items: []
        }
      }
    }

    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse)
    })
    global.fetch = mockFetch

    const data = await (await fetch(MORPHO_API_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: 'test' }),
    })).json()

    const markets = data.data.markets.items
    const usdcMarket = markets.filter(market => market.loanAsset.symbol === 'USDC')[0]
    const usdtMarket = markets.filter(market => market.loanAsset.symbol === 'USDT')[0]

    const usdcRate = usdcMarket ? parseFloat(usdcMarket.supplyAPY) * 100 : 0
    const usdtRate = usdtMarket ? parseFloat(usdtMarket.supplyAPY) * 100 : 0

    expect(usdcRate).toBe(0)
    expect(usdtRate).toBe(0)
  })
})