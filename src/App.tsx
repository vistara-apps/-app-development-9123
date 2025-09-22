import React, { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { AlertsPanel } from './components/AlertsPanel';
import { ApiPanel } from './components/ApiPanel';
import { SubscriptionPanel } from './components/SubscriptionPanel';
import { useMorphoData } from './hooks/useMorphoData';
import { usePaymentContext } from './hooks/usePaymentContext';

export type SubscriptionTier = 'free' | 'pro' | 'enterprise';

export interface User {
  userId: string;
  email?: string;
  discordId?: string;
  telegramId?: string;
  subscriptionTier: SubscriptionTier;
  alertThresholds: Alert[];
}

export interface Alert {
  alertId: string;
  userId: string;
  currencyPair: 'USDT' | 'USDC';
  thresholdType: 'above' | 'below';
  thresholdValue: number;
  notificationChannel: 'discord' | 'telegram' | 'email';
  createdAt: Date;
  status: 'active' | 'inactive';
}

export interface RateData {
  timestamp: Date;
  usdtRate: number;
  usdcRate: number;
  protocol: string;
}

function App() {
  const { address, isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'alerts' | 'api' | 'subscription'>('dashboard');
  const [user, setUser] = useState<User>({
    userId: address || 'anonymous',
    subscriptionTier: 'free',
    alertThresholds: []
  });

  const { rateData, isLoading, error } = useMorphoData();
  const { createSession } = usePaymentContext();

  useEffect(() => {
    if (address) {
      setUser(prev => ({ ...prev, userId: address }));
    }
  }, [address]);

  const upgradeToProHandler = async () => {
    try {
      await createSession();
      setUser(prev => ({ ...prev, subscriptionTier: 'pro' }));
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        isConnected={isConnected}
      />
      
      <main className="container mx-auto px-4 py-6 max-w-screen-lg">
        <div className="animate-fade-in">
          {activeTab === 'dashboard' && (
            <Dashboard 
              rateData={rateData}
              isLoading={isLoading}
              error={error}
            />
          )}
          
          {activeTab === 'alerts' && (
            <AlertsPanel 
              user={user}
              setUser={setUser}
              isConnected={isConnected}
            />
          )}
          
          {activeTab === 'api' && (
            <ApiPanel 
              user={user}
              upgradeToProHandler={upgradeToProHandler}
            />
          )}
          
          {activeTab === 'subscription' && (
            <SubscriptionPanel 
              user={user}
              upgradeToProHandler={upgradeToProHandler}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;