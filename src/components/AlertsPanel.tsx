import React, { useState } from 'react';
import { Bell, Plus, Trash2, Check, X } from 'lucide-react';
import { User, Alert } from '../App';

interface AlertsPanelProps {
  user: User;
  setUser: (user: User) => void;
  isConnected: boolean;
}

export function AlertsPanel({ user, setUser, isConnected }: AlertsPanelProps) {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newAlert, setNewAlert] = useState<Partial<Alert>>({
    currencyPair: 'USDT',
    thresholdType: 'above',
    thresholdValue: 5,
    notificationChannel: 'email'
  });

  const handleCreateAlert = () => {
    if (!isConnected) {
      alert('Please connect your wallet to create alerts');
      return;
    }

    const alert: Alert = {
      alertId: `alert_${Date.now()}`,
      userId: user.userId,
      currencyPair: newAlert.currencyPair as 'USDT' | 'USDC',
      thresholdType: newAlert.thresholdType as 'above' | 'below',
      thresholdValue: newAlert.thresholdValue || 0,
      notificationChannel: newAlert.notificationChannel as 'discord' | 'telegram' | 'email',
      createdAt: new Date(),
      status: 'active'
    };

    setUser({
      ...user,
      alertThresholds: [...user.alertThresholds, alert]
    });

    setShowCreateForm(false);
    setNewAlert({
      currencyPair: 'USDT',
      thresholdType: 'above',
      thresholdValue: 5,
      notificationChannel: 'email'
    });
  };

  const handleDeleteAlert = (alertId: string) => {
    setUser({
      ...user,
      alertThresholds: user.alertThresholds.filter(alert => alert.alertId !== alertId)
    });
  };

  const toggleAlertStatus = (alertId: string) => {
    setUser({
      ...user,
      alertThresholds: user.alertThresholds.map(alert =>
        alert.alertId === alertId
          ? { ...alert, status: alert.status === 'active' ? 'inactive' : 'active' }
          : alert
      )
    });
  };

  const maxAlerts = user.subscriptionTier === 'free' ? 2 : user.subscriptionTier === 'pro' ? 10 : 100;

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Rate Alerts</h1>
          <p className="text-muted_foreground">
            Get notified when USDT or USDC rates hit your target thresholds
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          disabled={user.alertThresholds.length >= maxAlerts}
          className="btn-primary px-4 py-2 flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create Alert</span>
        </button>
      </div>

      {/* Subscription Limits */}
      <div className="card p-4 bg-muted">
        <div className="flex items-center justify-between">
          <div className="text-sm">
            <span className="font-medium">{user.alertThresholds.length}</span> of{' '}
            <span className="font-medium">{maxAlerts}</span> alerts used
          </div>
          <div className="text-sm text-muted_foreground">
            {user.subscriptionTier.charAt(0).toUpperCase() + user.subscriptionTier.slice(1)} Plan
          </div>
        </div>
        <div className="mt-2 w-full bg-border rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${(user.alertThresholds.length / maxAlerts) * 100}%` }}
          />
        </div>
      </div>

      {/* Create Alert Form */}
      {showCreateForm && (
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Create New Alert</h2>
            <button
              onClick={() => setShowCreateForm(false)}
              className="p-1 hover:bg-muted rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Currency Pair</label>
              <select
                value={newAlert.currencyPair}
                onChange={(e) => setNewAlert({ ...newAlert, currencyPair: e.target.value as 'USDT' | 'USDC' })}
                className="w-full p-2 border border-input rounded-md bg-surface"
              >
                <option value="USDT">USDT</option>
                <option value="USDC">USDC</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Condition</label>
              <select
                value={newAlert.thresholdType}
                onChange={(e) => setNewAlert({ ...newAlert, thresholdType: e.target.value as 'above' | 'below' })}
                className="w-full p-2 border border-input rounded-md bg-surface"
              >
                <option value="above">Above</option>
                <option value="below">Below</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Threshold Rate (%)</label>
              <input
                type="number"
                step="0.1"
                value={newAlert.thresholdValue}
                onChange={(e) => setNewAlert({ ...newAlert, thresholdValue: parseFloat(e.target.value) })}
                className="w-full p-2 border border-input rounded-md bg-surface"
                placeholder="5.0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Notification Method</label>
              <select
                value={newAlert.notificationChannel}
                onChange={(e) => setNewAlert({ ...newAlert, notificationChannel: e.target.value as 'discord' | 'telegram' | 'email' })}
                className="w-full p-2 border border-input rounded-md bg-surface"
              >
                <option value="email">Email</option>
                <option value="discord">Discord</option>
                <option value="telegram">Telegram</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end space-x-3 mt-6">
            <button
              onClick={() => setShowCreateForm(false)}
              className="btn-outline px-4 py-2"
            >
              Cancel
            </button>
            <button
              onClick={handleCreateAlert}
              className="btn-primary px-4 py-2"
            >
              Create Alert
            </button>
          </div>
        </div>
      )}

      {/* Alerts List */}
      <div className="space-y-4">
        {user.alertThresholds.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="w-12 h-12 mx-auto text-muted_foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Alerts Yet</h3>
            <p className="text-muted_foreground mb-4">
              Create your first alert to get notified when rates change
            </p>
            {!isConnected && (
              <p className="text-sm text-destructive">
                Connect your wallet to create alerts
              </p>
            )}
          </div>
        ) : (
          user.alertThresholds.map((alert) => (
            <div key={alert.alertId} className="card p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${alert.status === 'active' ? 'bg-green-500' : 'bg-gray-400'}`} />
                  <div>
                    <div className="font-medium">
                      {alert.currencyPair} {alert.thresholdType} {alert.thresholdValue}%
                    </div>
                    <div className="text-sm text-muted_foreground">
                      Via {alert.notificationChannel} • Created {alert.createdAt.toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => toggleAlertStatus(alert.alertId)}
                    className={`p-1 rounded ${alert.status === 'active' ? 'text-green-600 hover:bg-green-50' : 'text-gray-400 hover:bg-gray-50'}`}
                    title={alert.status === 'active' ? 'Disable alert' : 'Enable alert'}
                  >
                    <Check className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteAlert(alert.alertId)}
                    className="p-1 text-destructive hover:bg-red-50 rounded"
                    title="Delete alert"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}