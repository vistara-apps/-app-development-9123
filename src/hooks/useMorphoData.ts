import { useState, useEffect } from 'react';
import { RateData } from '../App';

export function useMorphoData() {
  const [rateData, setRateData] = useState<RateData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMorphoData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Simulate API call to Morpho data
        // In production, this would fetch from Morpho smart contracts or a data provider
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Mock data - in production, replace with actual Morpho Protocol integration
        const mockData: RateData = {
          timestamp: new Date(),
          usdtRate: 4.25 + (Math.random() - 0.5) * 0.5, // 4.0-4.5% range
          usdcRate: 4.18 + (Math.random() - 0.5) * 0.4, // 3.98-4.38% range
          protocol: 'Morpho'
        };

        setRateData(mockData);
      } catch (err) {
        setError('Failed to fetch Morpho lending rates. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchMorphoData();

    // Set up real-time updates every 30 seconds
    const interval = setInterval(fetchMorphoData, 30000);

    return () => clearInterval(interval);
  }, []);

  return { rateData, isLoading, error };
}