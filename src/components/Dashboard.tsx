import React from 'react';
import { TrendingUp, TrendingDown, Clock, AlertCircle, Bell } from 'lucide-react';
import { RateData } from '../App';

interface DashboardProps {
  rateData: RateData | null;
  isLoading: boolean;
  error: string | null;
}

export function Dashboard({ rateData, isLoading, error }: DashboardProps) {
  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <div className="animate-pulse-glow">
            <Clock className="w-12 h-12 mx-auto text-primary mb-4" />
          </div>
          <h2 className="text-xl font-semibold mb-2">Loading Real-time Rates</h2>
          <p className="text-muted_foreground">Fetching latest USDT and USDC lending rates from Morpho...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <AlertCircle className="w-12 h-12 mx-auto text-destructive mb-4" />
          <h2 className="text-xl font-semibold mb-2">Unable to Load Rates</h2>
          <p className="text-muted_foreground">{error}</p>
        </div>
      </div>
    );
  }

  const formatRate = (rate: number) => `${rate.toFixed(2)}%`;
  const formatTimestamp = (timestamp: Date) => 
    new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).format(timestamp);

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
        <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Live Lending Rates</h1>
        <p className="text-lg text-muted_foreground">Real-time USDT and USDC supply rates from {rateData?.protocol || 'Morpho Protocol'}</p>
        {rateData && (
          <p className="text-sm text-muted_foreground mt-2">
            Last updated: {formatTimestamp(rateData.timestamp)} • Data from largest markets by TVL
          </p>
        )}
      </div>

      {/* Rate Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* USDT Card */}
        <div className="card p-6 hover:shadow-lg transition-shadow duration-250">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-xl font-bold text-green-600">₮</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold">USDT</h3>
                <p className="text-sm text-muted_foreground">Tether USD</p>
              </div>
            </div>
            <TrendingUp className="w-6 h-6 text-green-500" />
          </div>
          
          <div className="space-y-2">
            <div className="text-3xl font-bold text-green-600">
              {rateData ? formatRate(rateData.usdtRate) : '-.--'}
            </div>
            <div className="text-sm text-muted_foreground">
              Annual Percentage Yield
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted_foreground">Protocol</span>
              <span className="font-medium">{rateData?.protocol || 'Morpho Blue'}</span>
            </div>
          </div>
        </div>

        {/* USDC Card */}
        <div className="card p-6 hover:shadow-lg transition-shadow duration-250">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-xl font-bold text-blue-600">$</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold">USDC</h3>
                <p className="text-sm text-muted_foreground">USD Coin</p>
              </div>
            </div>
            <TrendingUp className="w-6 h-6 text-blue-500" />
          </div>
          
          <div className="space-y-2">
            <div className="text-3xl font-bold text-blue-600">
              {rateData ? formatRate(rateData.usdcRate) : '-.--'}
            </div>
            <div className="text-sm text-muted_foreground">
              Annual Percentage Yield
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted_foreground">Protocol</span>
              <span className="font-medium">{rateData?.protocol || 'Morpho Blue'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Market Summary */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold mb-4">Market Summary</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">
              {rateData ? formatRate((rateData.usdtRate + rateData.usdcRate) / 2) : '-.--'}
            </div>
            <div className="text-sm text-muted_foreground">Average Rate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">↗</div>
            <div className="text-sm text-muted_foreground">Trend</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">Live</div>
            <div className="text-sm text-muted_foreground">Status</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button className="btn-outline p-4 text-left hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-3">
              <Bell className="w-5 h-5 text-primary" />
              <div>
                <div className="font-medium">Set Rate Alert</div>
                <div className="text-sm text-muted_foreground">Get notified when rates change</div>
              </div>
            </div>
          </button>
          <button className="btn-outline p-4 text-left hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-3">
              <TrendingUp className="w-5 h-5 text-primary" />
              <div>
                <div className="font-medium">View Historical Data</div>
                <div className="text-sm text-muted_foreground">Analyze rate trends over time</div>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}