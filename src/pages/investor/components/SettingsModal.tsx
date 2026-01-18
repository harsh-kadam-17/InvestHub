import { X, Bell, Globe, Lock, Eye, Download, Trash2, Shield, Smartphone, Mail, MessageCircle } from 'lucide-react';
import { useState } from 'react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    tradeAlerts: true,
    advisorUpdates: true,
    weeklyReports: false,
    profileVisibility: 'public',
    showActivity: true,
    twoFactor: false,
    biometric: true,
  });

  if (!isOpen) return null;

  const toggleSetting = (key: string) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key as keyof typeof prev] }));
  };

  return (
    <>
      {/* Backdrop with blur */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100000]"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-[100001] p-4">
        <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-2xl h-[600px] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-700 flex-shrink-0">
            <div>
              <h2 className="text-2xl font-bold text-white">Settings</h2>
              <p className="text-sm text-slate-400 mt-1">Manage your preferences and account</p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-slate-300" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-8">
              {/* Language & Region */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-blue-400" />
                  Language & Region
                </h3>
                <div className="space-y-3">
                  <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl">
                    <label className="text-sm text-slate-400 block mb-2">Language</label>
                    <select className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>English</option>
                      <option>Hindi</option>
                      <option>Spanish</option>
                    </select>
                  </div>
                  <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl">
                    <label className="text-sm text-slate-400 block mb-2">Currency</label>
                    <select className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>INR (₹)</option>
                      <option>USD ($)</option>
                      <option>EUR (€)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Notifications */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Bell className="w-5 h-5 text-blue-400" />
                  Notifications
                </h3>
                <div className="space-y-3">
                  <SettingToggle
                    icon={<Mail className="w-5 h-5 text-slate-300" />}
                    title="Email Notifications"
                    description="Receive updates via email"
                    enabled={settings.emailNotifications}
                    onToggle={() => toggleSetting('emailNotifications')}
                  />
                  <SettingToggle
                    icon={<Bell className="w-5 h-5 text-slate-300" />}
                    title="Push Notifications"
                    description="Receive push notifications on your device"
                    enabled={settings.pushNotifications}
                    onToggle={() => toggleSetting('pushNotifications')}
                  />
                  <SettingToggle
                    icon={<Bell className="w-5 h-5 text-slate-300" />}
                    title="Trade Alerts"
                    description="Get notified about new trade signals"
                    enabled={settings.tradeAlerts}
                    onToggle={() => toggleSetting('tradeAlerts')}
                  />
                  <SettingToggle
                    icon={<Bell className="w-5 h-5 text-slate-300" />}
                    title="Advisor Updates"
                    description="Updates from advisors you follow"
                    enabled={settings.advisorUpdates}
                    onToggle={() => toggleSetting('advisorUpdates')}
                  />
                  <SettingToggle
                    icon={<MessageCircle className="w-5 h-5 text-slate-300" />}
                    title="Weekly Reports"
                    description="Get weekly performance summaries"
                    enabled={settings.weeklyReports}
                    onToggle={() => toggleSetting('weeklyReports')}
                  />
                </div>
              </div>

              {/* Privacy */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Lock className="w-5 h-5 text-blue-400" />
                  Privacy
                </h3>
                <div className="space-y-3">
                  <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl">
                    <label className="text-sm text-slate-400 block mb-2">Profile Visibility</label>
                    <select 
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={settings.profileVisibility}
                      onChange={(e) => setSettings(prev => ({ ...prev, profileVisibility: e.target.value }))}
                    >
                      <option value="public">Public</option>
                      <option value="private">Private</option>
                      <option value="connections">Connections Only</option>
                    </select>
                  </div>
                  <SettingToggle
                    icon={<Eye className="w-5 h-5 text-slate-300" />}
                    title="Show Activity"
                    description="Let others see your trading activity"
                    enabled={settings.showActivity}
                    onToggle={() => toggleSetting('showActivity')}
                  />
                  <button className="w-full flex items-center gap-3 p-4 bg-slate-800/50 border border-slate-700 hover:border-blue-600 rounded-xl transition-colors">
                    <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center">
                      <Download className="w-5 h-5 text-slate-300" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-white">Download Your Data</p>
                      <p className="text-xs text-slate-400">Export all your account data</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Security */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-blue-400" />
                  Security
                </h3>
                <div className="space-y-3">
                  <SettingToggle
                    icon={<Shield className="w-5 h-5 text-slate-300" />}
                    title="Two-Factor Authentication"
                    description="Add an extra layer of security"
                    enabled={settings.twoFactor}
                    onToggle={() => toggleSetting('twoFactor')}
                  />
                  <SettingToggle
                    icon={<Smartphone className="w-5 h-5 text-slate-300" />}
                    title="Biometric Login"
                    description="Use fingerprint or face ID"
                    enabled={settings.biometric}
                    onToggle={() => toggleSetting('biometric')}
                  />
                  <button className="w-full flex items-center gap-3 p-4 bg-slate-800/50 border border-slate-700 hover:border-blue-600 rounded-xl transition-colors">
                    <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center">
                      <Lock className="w-5 h-5 text-slate-300" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-white">Change Password</p>
                      <p className="text-xs text-slate-400">Update your account password</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Danger Zone */}
              <div>
                <h3 className="text-lg font-semibold text-red-400 mb-4 flex items-center gap-2">
                  <Trash2 className="w-5 h-5 text-red-400" />
                  Danger Zone
                </h3>
                <div className="space-y-3">
                  <button className="w-full flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 hover:border-red-500/40 rounded-xl transition-colors">
                    <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                      <Trash2 className="w-5 h-5 text-red-400" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-red-400">Delete Account</p>
                      <p className="text-xs text-red-400/70">Permanently delete your account and data</p>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

interface SettingToggleProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
}

function SettingToggle({ icon, title, description, enabled, onToggle }: SettingToggleProps) {
  return (
    <div className="flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700 rounded-xl">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center">
          {icon}
        </div>
        <div>
          <p className="text-sm font-medium text-white">{title}</p>
          <p className="text-xs text-slate-400">{description}</p>
        </div>
      </div>
      <button
        onClick={onToggle}
        className={`relative w-12 h-6 rounded-full transition-colors ${
          enabled ? 'bg-blue-600' : 'bg-slate-700'
        }`}
      >
        <div
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
            enabled ? 'translate-x-6' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}
