import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { TrendingUp, Bell, Code, CreditCard } from 'lucide-react';

interface HeaderProps {
  activeTab: 'dashboard' | 'alerts' | 'api' | 'subscription';
  setActiveTab: (tab: 'dashboard' | 'alerts' | 'api' | 'subscription') => void;
  isConnected: boolean;
}

export function Header({ activeTab, setActiveTab, isConnected }: HeaderProps) {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
    { id: 'alerts', label: 'Alerts', icon: Bell },
    { id: 'api', label: 'API', icon: Code },
    { id: 'subscription', label: 'Plans', icon: CreditCard },
  ] as const;

  return (
    <header className="bg-surface border-b border-border shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 max-w-screen-lg">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary_foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Morpho Pulse</h1>
              <p className="text-xs text-muted_foreground hidden sm:block">Real-time DeFi lending rates</p>
            </div>
          </div>

          {/* Navigation - Hidden on mobile, shown on larger screens */}
          <nav className="hidden md:flex items-center space-x-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-accent text-accent_foreground'
                      : 'text-muted_foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Connect Button */}
          <div className="flex items-center">
            <ConnectButton />
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex md:hidden border-t border-border bg-surface">
          <nav className="flex w-full">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-1 flex-col items-center space-y-1 px-2 py-3 text-xs font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-accent text-accent_foreground'
                      : 'text-muted_foreground hover:text-foreground'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}