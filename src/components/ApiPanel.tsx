import React, { useState } from 'react';
import { Code, Copy, ExternalLink, Lock, CheckCircle } from 'lucide-react';
import { User } from '../App';

interface ApiPanelProps {
  user: User;
  upgradeToProHandler: () => Promise<void>;
}

export function ApiPanel({ user, upgradeToProHandler }: ApiPanelProps) {
  const [apiKey, setApiKey] = useState<string | null>(user.subscriptionTier !== 'free' ? 'mp_' + Math.random().toString(36).substr(2, 32) : null);
  const [copied, setCopied] = useState(false);

  const generateApiKey = () => {
    const newKey = 'mp_' + Math.random().toString(36).substr(2, 32);
    setApiKey(newKey);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const apiLimits = {
    free: { requests: 0, rateLimitPerMinute: 0 },
    pro: { requests: 10000, rateLimitPerMinute: 100 },
    enterprise: { requests: 100000, rateLimitPerMinute: 1000 }
  };

  const currentLimits = apiLimits[user.subscriptionTier];

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">API Access</h1>
        <p className="text-muted_foreground">
          Integrate Morpho lending rates into your applications
        </p>
      </div>

      {/* API Limits */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold mb-4">Current Plan Limits</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">
              {currentLimits.requests.toLocaleString()}
            </div>
            <div className="text-sm text-muted_foreground">Requests/Month</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">
              {currentLimits.rateLimitPerMinute}
            </div>
            <div className="text-sm text-muted_foreground">Requests/Minute</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">
              {user.subscriptionTier.charAt(0).toUpperCase() + user.subscriptionTier.slice(1)}
            </div>
            <div className="text-sm text-muted_foreground">Current Plan</div>
          </div>
        </div>
      </div>

      {/* API Key Section */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">API Key</h2>
          {user.subscriptionTier !== 'free' && (
            <button
              onClick={generateApiKey}
              className="btn-outline px-3 py-1 text-sm"
            >
              Regenerate
            </button>
          )}
        </div>

        {user.subscriptionTier === 'free' ? (
          <div className="bg-muted p-4 rounded-lg text-center">
            <Lock className="w-8 h-8 mx-auto text-muted_foreground mb-2" />
            <p className="text-sm text-muted_foreground mb-3">
              API access requires a Pro subscription
            </p>
            <button
              onClick={upgradeToProHandler}
              className="btn-primary px-4 py-2"
            >
              Upgrade to Pro ($5/mo)
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={apiKey || ''}
                readOnly
                className="flex-1 p-2 border border-input rounded-md bg-muted font-mono text-sm"
              />
              <button
                onClick={() => apiKey && copyToClipboard(apiKey)}
                className="btn-outline p-2"
                title="Copy API key"
              >
                {copied ? <CheckCircle className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-xs text-muted_foreground">
              Keep your API key secure. Do not share it publicly.
            </p>
          </div>
        )}
      </div>

      {/* API Documentation */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">API Documentation</h2>
          <button className="btn-outline px-3 py-1 text-sm flex items-center space-x-1">
            <ExternalLink className="w-3 h-3" />
            <span>Full Docs</span>
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <h3 className="font-medium mb-2">Base URL</h3>
            <code className="block p-2 bg-muted rounded text-sm font-mono">
              https://api.morphopulse.com/v1
            </code>
          </div>

          <div>
            <h3 className="font-medium mb-2">Get Current Rates</h3>
            <div className="bg-muted p-3 rounded text-sm font-mono">
              <div className="text-green-600">GET</div>
              <div className="mt-1">/rates</div>
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-2">Authentication</h3>
            <code className="block p-2 bg-muted rounded text-sm font-mono">
              Authorization: Bearer {apiKey || 'your_api_key'}
            </code>
          </div>

          <div>
            <h3 className="font-medium mb-2">Example Response</h3>
            <pre className="bg-muted p-3 rounded text-sm font-mono overflow-x-auto">
{`{
  "data": {
    "usdt_rate": 4.25,
    "usdc_rate": 4.18,
    "timestamp": "2024-01-01T12:00:00Z",
    "protocol": "morpho"
  },
  "meta": {
    "requests_remaining": 9950,
    "rate_limit_reset": "2024-01-01T13:00:00Z"
  }
}`}
            </pre>
          </div>
        </div>
      </div>

      {/* Code Examples */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold mb-4">Code Examples</h2>
        
        <div className="space-y-4">
          <div>
            <h3 className="font-medium mb-2 flex items-center space-x-2">
              <Code className="w-4 h-4" />
              <span>JavaScript</span>
            </h3>
            <pre className="bg-muted p-3 rounded text-sm font-mono overflow-x-auto">
{`const response = await fetch('https://api.morphopulse.com/v1/rates', {
  headers: {
    'Authorization': 'Bearer ${apiKey || 'your_api_key'}'
  }
});

const data = await response.json();
console.log('USDT Rate:', data.data.usdt_rate + '%');`}
            </pre>
          </div>

          <div>
            <h3 className="font-medium mb-2">Python</h3>
            <pre className="bg-muted p-3 rounded text-sm font-mono overflow-x-auto">
{`import requests

headers = {'Authorization': 'Bearer ${apiKey || 'your_api_key'}'}
response = requests.get('https://api.morphopulse.com/v1/rates', headers=headers)

data = response.json()
print(f"USDT Rate: {data['data']['usdt_rate']}%")`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}