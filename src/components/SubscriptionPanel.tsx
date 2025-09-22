import React from 'react';
import { Check, Zap, Crown, Star } from 'lucide-react';
import { User } from '../App';

interface SubscriptionPanelProps {
  user: User;
  upgradeToProHandler: () => Promise<void>;
}

export function SubscriptionPanel({ user, upgradeToProHandler }: SubscriptionPanelProps) {
  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: 'forever',
      icon: Star,
      features: [
        'View live rates',
        'Basic dashboard',
        'Up to 2 alerts',
        'Community support'
      ],
      limitations: [
        'No API access',
        'Limited alerts',
        'No historical data'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$5',
      period: 'per month',
      icon: Zap,
      popular: true,
      features: [
        'Everything in Free',
        'API access (10,000 requests/month)',
        'Up to 10 alerts',
        'Historical data',
        'Priority support',
        'Custom notification channels'
      ],
      limitations: []
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      period: 'pricing',
      icon: Crown,
      features: [
        'Everything in Pro',
        'Unlimited API requests',
        'Unlimited alerts',
        'Custom integrations',
        'Dedicated support',
        'SLA guarantee',
        'White-label options'
      ],
      limitations: []
    }
  ];

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-foreground mb-2">Subscription Plans</h1>
        <p className="text-muted_foreground">
          Choose the plan that fits your needs
        </p>
      </div>

      {/* Current Plan Status */}
      <div className="card p-4 bg-accent text-accent_foreground">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium">
              Current Plan: {user.subscriptionTier.charAt(0).toUpperCase() + user.subscriptionTier.slice(1)}
            </div>
            <div className="text-sm opacity-90">
              {user.subscriptionTier === 'free' 
                ? 'Upgrade anytime to unlock more features' 
                : 'Thank you for your subscription!'}
            </div>
          </div>
          {user.subscriptionTier !== 'free' && (
            <Check className="w-6 h-6" />
          )}
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const isCurrentPlan = user.subscriptionTier === plan.id;
          
          return (
            <div
              key={plan.id}
              className={`card p-6 relative ${
                plan.popular ? 'ring-2 ring-primary' : ''
              } ${isCurrentPlan ? 'bg-muted' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary_foreground px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <div className="w-12 h-12 mx-auto mb-3 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-1">{plan.name}</h3>
                <div className="text-3xl font-bold mb-1">{plan.price}</div>
                <div className="text-sm text-muted_foreground">{plan.period}</div>
              </div>

              <div className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-auto">
                {isCurrentPlan ? (
                  <div className="btn btn-outline w-full opacity-60 cursor-not-allowed">
                    Current Plan
                  </div>
                ) : plan.id === 'pro' ? (
                  <button
                    onClick={upgradeToProHandler}
                    className="btn-primary w-full p-3"
                  >
                    Upgrade to Pro
                  </button>
                ) : plan.id === 'enterprise' ? (
                  <button className="btn-outline w-full p-3">
                    Contact Sales
                  </button>
                ) : (
                  <div className="btn btn-outline w-full opacity-60 cursor-not-allowed">
                    Current Plan
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* FAQ Section */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold mb-4">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium mb-1">Can I change plans anytime?</h3>
            <p className="text-sm text-muted_foreground">
              Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.
            </p>
          </div>
          <div>
            <h3 className="font-medium mb-1">What payment methods do you accept?</h3>
            <p className="text-sm text-muted_foreground">
              We accept cryptocurrency payments through your connected wallet for seamless Web3 integration.
            </p>
          </div>
          <div>
            <h3 className="font-medium mb-1">Is there a free trial for Pro?</h3>
            <p className="text-sm text-muted_foreground">
              The Free plan gives you access to core features. You can upgrade to Pro anytime to unlock advanced features.
            </p>
          </div>
          <div>
            <h3 className="font-medium mb-1">How accurate are the rates?</h3>
            <p className="text-sm text-muted_foreground">
              Our rates are pulled directly from Morpho Protocol smart contracts and updated in real-time for maximum accuracy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}