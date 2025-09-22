import { useState, useEffect } from 'react';
import { RateData } from '../App';

// Morpho Blue GraphQL API endpoint
const MORPHO_API_ENDPOINT = 'https://blue-api.morpho.org/graphql';

interface MorphoMarketResponse {
  data: {
    markets: {
      items: Array<{
        uniqueKey: string;
        loanAsset: {
          symbol: string;
        };
        supplyAPY: string;
        borrowAPY: string;
        state: {
          supplyAssetsUsd: string;
          borrowAssetsUsd: string;
        };
      }>;
    };
  };
}

export function useMorphoData() {
  const [rateData, setRateData] = useState<RateData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMorphoData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // GraphQL query to fetch stablecoin lending rates from Morpho Blue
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
        `;

        const response = await fetch(MORPHO_API_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ query }),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: MorphoMarketResponse = await response.json();

        if (!data.data || !data.data.markets || !data.data.markets.items) {
          throw new Error('Invalid response structure from Morpho API');
        }

        const markets = data.data.markets.items;

        // Find the largest USDC and USDT markets by TVL (Total Value Locked)
        const usdcMarket = markets
          .filter(market => market.loanAsset.symbol === 'USDC')
          .sort((a, b) => parseFloat(b.state.supplyAssetsUsd) - parseFloat(a.state.supplyAssetsUsd))[0];

        const usdtMarket = markets
          .filter(market => market.loanAsset.symbol === 'USDT')
          .sort((a, b) => parseFloat(b.state.supplyAssetsUsd) - parseFloat(a.state.supplyAssetsUsd))[0];

        // Convert APY from decimal to percentage
        const usdcRate = usdcMarket ? parseFloat(usdcMarket.supplyAPY) * 100 : 0;
        const usdtRate = usdtMarket ? parseFloat(usdtMarket.supplyAPY) * 100 : 0;

        const rateData: RateData = {
          timestamp: new Date(),
          usdcRate,
          usdtRate,
          protocol: 'Morpho Blue'
        };

        setRateData(rateData);
      } catch (err) {
        console.error('Error fetching Morpho data:', err);
        setError(
          err instanceof Error 
            ? `Failed to fetch Morpho lending rates: ${err.message}` 
            : 'Failed to fetch Morpho lending rates. Please try again.'
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchMorphoData();

    // Set up real-time updates every 60 seconds (to avoid rate limiting)
    const interval = setInterval(fetchMorphoData, 60000);

    return () => clearInterval(interval);
  }, []);

  return { rateData, isLoading, error };
}