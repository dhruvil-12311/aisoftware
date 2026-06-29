'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Building, 
  Lock, 
  Key, 
  Save, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  AlertCircle,
  Copy,
  Eye,
  EyeOff
} from 'lucide-react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'profile' | 'company' | 'security' | 'apikeys'>('profile');
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Profile Tab state
  const [profileName, setProfileName] = useState('');

  // Company Tab state
  const [companyName, setCompanyName] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [country, setCountry] = useState('');
  const [timezone, setTimezone] = useState('');

  // Security Tab state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  // API Keys Tab state
  const [apiKeys, setApiKeys] = useState<any[]>([]);
  const [newKeyName, setNewKeyName] = useState('');
  const [generatedKeyResult, setGeneratedKeyResult] = useState<string | null>(null);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      const parsedUser = JSON.parse(userStr);
      setUser(parsedUser);
      setProfileName(parsedUser.name);
    }

    // Load initial data
    fetchCompanyDetails();
    fetchApiKeys();
  }, []);

  const fetchCompanyDetails = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/company/details`);
      const data = await response.json();
      if (data.success && data.company) {
        setCompanyName(data.company.name);
        setBusinessType(data.company.businessType || '');
        setCountry(data.company.country || '');
        setTimezone(data.company.timezone || '');
      }
    } catch (e) {
      console.error('Failed to load company details', e);
    }
  };

  const fetchApiKeys = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/settings/apikeys`);
      const data = await response.json();
      if (Array.isArray(data)) {
        setApiKeys(data);
      }
    } catch (e) {
      console.error('Failed to load API Keys', e);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/settings/profile`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: profileName }),
      });
      const data = await response.json();
      if (!response.ok || data.success === false) throw new Error(data.message || 'Profile update failed');

      setSuccess('Profile updated successfully!');
      // Update local storage
      const userStr = localStorage.getItem('user');
      if (userStr) {
        const u = JSON.parse(userStr);
        u.name = profileName;
        localStorage.setItem('user', JSON.stringify(u));
        setUser(u);
      }
    } catch (err: any) {
      setError(err.message || 'Profile update failed');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/company/update`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: companyName, businessType, country, timezone }),
      });
      const data = await response.json();
      if (!response.ok || data.success === false) throw new Error(data.message || 'Company update failed');

      setSuccess('Company settings updated successfully!');
    } catch (err: any) {
      setError(err.message || 'Company update failed');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/settings/change-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await response.json();
      if (!response.ok || data.success === false) throw new Error(data.message || 'Password update failed');

      setSuccess('Password updated successfully!');
      setCurrentPassword('');
      setNewPassword('');
    } catch (err: any) {
      setError(err.message || 'Password update failed');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateApiKey = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    setGeneratedKeyResult(null);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/settings/apikeys`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newKeyName }),
      });
      const data = await response.json();
      if (!response.ok || data.success === false) throw new Error(data.message || 'Failed to create API key');

      setSuccess('API Key generated successfully!');
      setNewKeyName('');
      setGeneratedKeyResult(data.apiKey.key);
      fetchApiKeys();
    } catch (err: any) {
      setError(err.message || 'Failed to create API key');
    } finally {
      setLoading(false);
    }
  };

  const handleRevokeApiKey = async (id: string) => {
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/settings/apikeys/${id}`, {
        method: 'DELETE',
      });
      const data = await response.json();
      if (!response.ok || data.success === false) throw new Error(data.message || 'Failed to revoke API key');

      setSuccess('API Key revoked successfully!');
      fetchApiKeys();
    } catch (err: any) {
      setError(err.message || 'Failed to revoke API key');
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const tabList = [
    { key: 'profile', name: 'General Profile', icon: User },
    { key: 'company', name: 'Company Settings', icon: Building },
    { key: 'security', name: 'Security & Access', icon: Lock },
    { key: 'apikeys', name: 'API Key Access', icon: Key },
  ] as const;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Workspace Settings</h1>
        <p className="text-gray-400 text-sm mt-1">Configure profile details, security access tokens, and API credential keys</p>
      </div>

      {/* Settings Navigation Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation tabs */}
        <div className="space-y-1">
          {tabList.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => {
                  setActiveTab(tab.key);
                  setError('');
                  setSuccess('');
                  setGeneratedKeyResult(null);
                }}
                className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
                  isActive
                    ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon size={16} />
                {tab.name}
              </button>
            );
          })}
        </div>

        {/* Tab Contents */}
        <div className="lg:col-span-3 space-y-6">
          {/* Feedback states */}
          {error && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2">
              <AlertCircle size={16} />
              {error}
            </div>
          )}
          {success && (
            <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm flex items-center gap-2">
              <CheckCircle2 size={16} />
              {success}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="glass-card p-8 rounded-2xl border border-white/5 space-y-6">
              <h3 className="text-lg font-semibold text-white tracking-tight">General Profile Details</h3>
              <form onSubmit={handleUpdateProfile} className="space-y-6 max-w-lg">
                <div>
                  <label htmlFor="pname" className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                  <input
                    id="pname"
                    type="text"
                    required
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50"
                  />
                </div>

                <div>
                  <label htmlFor="pemail" className="block text-sm font-medium text-gray-400 mb-2">Email Address (Read-only)</label>
                  <input
                    id="pemail"
                    type="email"
                    disabled
                    value={user?.email || ''}
                    className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-2.5 text-sm text-gray-500 cursor-not-allowed"
                  />
                </div>

                <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 text-sm">
                  <Save size={16} /> {loading ? 'Saving...' : 'Save Settings'}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'company' && (
            <div className="glass-card p-8 rounded-2xl border border-white/5 space-y-6">
              <h3 className="text-lg font-semibold text-white tracking-tight">Company Parameters</h3>
              <form onSubmit={handleUpdateCompany} className="space-y-6 max-w-lg">
                <div>
                  <label htmlFor="cname" className="block text-sm font-medium text-gray-300 mb-2">Company Name</label>
                  <input
                    id="cname"
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="btype" className="block text-sm font-medium text-gray-300 mb-2">Business Type</label>
                    <input
                      id="btype"
                      type="text"
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="ccountry" className="block text-sm font-medium text-gray-300 mb-2">Country</label>
                    <input
                      id="ccountry"
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="ctimezone" className="block text-sm font-medium text-gray-300 mb-2">Timezone</label>
                  <input
                    id="ctimezone"
                    type="text"
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>

                <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 text-sm">
                  <Save size={16} /> {loading ? 'Saving...' : 'Save Settings'}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="glass-card p-8 rounded-2xl border border-white/5 space-y-6">
              <h3 className="text-lg font-semibold text-white tracking-tight">Security Access Update</h3>
              <form onSubmit={handleChangePassword} className="space-y-6 max-w-lg">
                <div>
                  <label htmlFor="currpass" className="block text-sm font-medium text-gray-300 mb-2">Current Password</label>
                  <input
                    id="currpass"
                    type="password"
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="newpass" className="block text-sm font-medium text-gray-300 mb-2">New Password</label>
                  <input
                    id="newpass"
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>

                <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 text-sm">
                  <Save size={16} /> {loading ? 'Updating...' : 'Update Password'}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'apikeys' && (
            <div className="space-y-6">
              <div className="glass-card p-8 rounded-2xl border border-white/5 space-y-6">
                <h3 className="text-lg font-semibold text-white tracking-tight">Generate API Access Token</h3>
                
                {generatedKeyResult ? (
                  <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-sm space-y-3">
                    <p className="text-blue-400 font-semibold">Copy this API Key now. You won't be able to see it again!</p>
                    <div className="flex gap-2">
                      <div className="bg-[#030712] border border-white/10 rounded-lg p-3 font-mono text-xs text-white select-all break-all flex-grow">
                        {generatedKeyResult}
                      </div>
                      <button 
                        onClick={() => copyToClipboard(generatedKeyResult)}
                        className="p-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 text-gray-300 transition-colors"
                      >
                        <Copy size={16} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleCreateApiKey} className="flex gap-4 max-w-lg">
                    <input
                      type="text"
                      required
                      value={newKeyName}
                      onChange={(e) => setNewKeyName(e.target.value)}
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none flex-grow"
                      placeholder="e.g. Production Webhook Key"
                    />
                    <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 text-sm whitespace-nowrap">
                      <Plus size={16} /> Generate Key
                    </button>
                  </form>
                )}
              </div>

              <div className="glass-card p-8 rounded-2xl border border-white/5 space-y-6">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Active Workspace Keys</h3>
                
                {apiKeys.length === 0 ? (
                  <div className="text-center py-6 text-gray-500 text-sm">
                    No API keys active.
                  </div>
                ) : (
                  <div className="space-y-3 divide-y divide-white/5">
                    {apiKeys.map((key) => (
                      <div key={key.id} className="flex justify-between items-center py-3 first:pt-0 last:pb-0">
                        <div>
                          <h4 className="text-sm font-semibold text-white">{key.name}</h4>
                          <p className="text-xs text-gray-400 mt-1 font-mono">{key.key}</p>
                          <p className="text-[10px] text-gray-500 mt-0.5">Created on: {new Date(key.createdAt).toLocaleDateString()}</p>
                        </div>
                        <button
                          onClick={() => handleRevokeApiKey(key.id)}
                          className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg border border-transparent transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
