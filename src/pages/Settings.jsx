import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import Card from '../components/Card'
import { User, CreditCard, Settings as SettingsIcon, Bell, Shield, Key } from 'lucide-react'

const Settings = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'api', label: 'API Keys', icon: Key },
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-md">
            <div>
              <label className="block text-body text-textPrimary mb-2">Email</label>
              <input
                type="email"
                value={user?.email || ''}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-textPrimary focus:outline-none focus:border-primary"
                readOnly
              />
            </div>
            <div>
              <label className="block text-body text-textPrimary mb-2">Subscription Plan</label>
              <div className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-textPrimary capitalize">
                {user?.subscriptionPlan || 'Not set'}
              </div>
            </div>
            <div>
              <label className="block text-body text-textPrimary mb-2">Member Since</label>
              <div className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-textPrimary">
                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Not available'}
              </div>
            </div>
          </div>
        )

      case 'billing':
        return (
          <div className="space-y-md">
            <div>
              <h3 className="text-heading2 text-textPrimary mb-2">Current Plan</h3>
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-heading2 text-textPrimary capitalize">{user?.subscriptionPlan}</h4>
                    <p className="text-body text-textSecondary">Unlimited agents and workflows</p>
                  </div>
                  <div className="text-right">
                    <p className="text-heading2 text-textPrimary">$299/month</p>
                    <p className="text-caption text-textSecondary">Billed monthly</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-heading2 text-textPrimary mb-2">Usage This Month</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center p-3 bg-gray-700/30 rounded-lg">
                  <span className="text-body text-textPrimary">Agents Deployed</span>
                  <span className="text-body text-textSecondary">3 / Unlimited</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-700/30 rounded-lg">
                  <span className="text-body text-textPrimary">Documents Processed</span>
                  <span className="text-body text-textSecondary">2,595</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-700/30 rounded-lg">
                  <span className="text-body text-textPrimary">API Calls</span>
                  <span className="text-body text-textSecondary">45,231</span>
                </div>
              </div>
            </div>
          </div>
        )

      case 'notifications':
        return (
          <div className="space-y-md">
            <div>
              <h3 className="text-heading2 text-textPrimary mb-2">Email Notifications</h3>
              <div className="space-y-3">
                {[
                  { label: 'Agent deployment notifications', checked: true },
                  { label: 'Error alerts', checked: true },
                  { label: 'Performance reports', checked: false },
                  { label: 'Billing notifications', checked: true },
                ].map((item, index) => (
                  <label key={index} className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={item.checked}
                      className="w-4 h-4 text-primary bg-gray-700 border-gray-600 rounded focus:ring-primary"
                    />
                    <span className="text-body text-textPrimary">{item.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )

      case 'security':
        return (
          <div className="space-y-md">
            <div>
              <h3 className="text-heading2 text-textPrimary mb-2">Password</h3>
              <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                Change Password
              </button>
            </div>
            <div>
              <h3 className="text-heading2 text-textPrimary mb-2">Two-Factor Authentication</h3>
              <div className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                <div>
                  <p className="text-body text-textPrimary">2FA Status</p>
                  <p className="text-caption text-textSecondary">Add an extra layer of security</p>
                </div>
                <button className="px-3 py-1 bg-green-500 text-white text-caption rounded hover:bg-green-600 transition-colors">
                  Enable
                </button>
              </div>
            </div>
          </div>
        )

      case 'api':
        return (
          <div className="space-y-md">
            <div>
              <h3 className="text-heading2 text-textPrimary mb-2">API Keys</h3>
              <p className="text-body text-textSecondary mb-4">
                Use these keys to authenticate with the ParallelAI API
              </p>
              <div className="space-y-3">
                <div className="p-3 bg-gray-700/30 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-body text-textPrimary">Production Key</p>
                      <p className="text-caption text-textSecondary font-mono">pk_live_••••••••••••••••</p>
                    </div>
                    <button className="text-caption text-primary hover:text-primary/80 transition-colors">
                      Reveal
                    </button>
                  </div>
                </div>
                <button className="w-full px-4 py-2 border border-gray-700 text-textPrimary rounded-lg hover:bg-gray-700/50 transition-colors">
                  Generate New Key
                </button>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="space-y-lg animate-fade-in">
      <div>
        <h1 className="text-display text-textPrimary mb-2">Settings</h1>
        <p className="text-body text-textSecondary">
          Manage your account, billing, and platform preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-lg">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-textSecondary hover:text-textPrimary hover:bg-gray-700/50'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span className="text-body">{tab.label}</span>
                </button>
              ))}
            </nav>
          </Card>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <Card>
            <div className="flex items-center gap-2 mb-lg">
              <SettingsIcon className="w-5 h-5 text-primary" />
              <h2 className="text-heading1 text-textPrimary">
                {tabs.find(tab => tab.id === activeTab)?.label}
              </h2>
            </div>
            {renderTabContent()}
            <div className="flex items-center justify-end gap-3 mt-lg pt-lg border-t border-gray-700">
              <button className="px-4 py-2 text-textSecondary hover:text-textPrimary transition-colors">
                Cancel
              </button>
              <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                Save Changes
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Settings