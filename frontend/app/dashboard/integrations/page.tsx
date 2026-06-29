'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Layers, 
  CheckCircle2, 
  AlertCircle, 
  HelpCircle,
  Cpu, 
  MessageSquare, 
  PhoneCall, 
  MessageCircle,
  Save
} from 'lucide-react';

export default function IntegrationsPage() {
  const [connections, setConnections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form states for credentials
  const [geminiApiKey, setGeminiApiKey] = useState('');
  const [twilioAccountSid, setTwilioAccountSid] = useState('');
  const [twilioAuthToken, setTwilioAuthToken] = useState('');
  const [twilioPhoneSid, setTwilioPhoneSid] = useState('');
  const [msg91AuthKey, setMsg91AuthKey] = useState('');
  const [msg91SenderId, setMsg91SenderId] = useState('');
  const [whatsappToken, setWhatsappToken] = useState('');
  const [whatsappAppId, setWhatsappAppId] = useState('');
  const [whatsappSecret, setWhatsappSecret] = useState('');

  const fetchConnections = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/integrations/list`);
      const data = await response.json();
      if (Array.isArray(data)) {
        setConnections(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  const handleSaveConnection = async (provider: string, payload: any) => {
    setSaving(provider);
    setError('');
    setSuccess('');

    try {
      let endpoint = '';
      if (provider === 'GEMINI') endpoint = 'gemini';
      if (provider === 'TWILIO') endpoint = 'twilio';
      if (provider === 'MSG91') endpoint = 'msg91';
      if (provider === 'META_WHATSAPP') endpoint = 'whatsapp';

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/integrations/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || 'Failed to save integration');
      }

      setSuccess(`${provider} connection saved successfully!`);
      fetchConnections();
    } catch (err: any) {
      setError(err.message || 'Saving connection credentials failed.');
    } finally {
      setSaving(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  const isConnected = (provider: string) => {
    return connections.some((c) => c.provider === provider);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Provider Integrations</h1>
        <p className="text-gray-400 text-sm mt-1">Configure API connections to link Gemini AI, Twilio, MSG91 or Meta WhatsApp to your workspace</p>
      </div>

      {/* Global Alerts */}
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Google Gemini Card */}
        <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl">
                  <Cpu size={22} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">Google Gemini AI API</h3>
                  <p className="text-xs text-gray-400">Large language model semantic processor</p>
                </div>
              </div>

              {isConnected('GEMINI') ? (
                <span className="text-[11px] font-semibold text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle2 size={10} /> Active
                </span>
              ) : (
                <span className="text-[11px] font-semibold text-gray-500 bg-white/5 border border-white/5 px-2 py-0.5 rounded-full">
                  Inactive
                </span>
              )}
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">API Key</label>
                <input
                  type="password"
                  value={geminiApiKey}
                  onChange={(e) => setGeminiApiKey(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-colors"
                  placeholder={isConnected('GEMINI') ? '••••••••••••••••••••' : 'Enter Gemini API Key'}
                />
              </div>
            </div>
          </div>

          <button
            onClick={() => handleSaveConnection('GEMINI', { apiKey: geminiApiKey })}
            disabled={saving === 'GEMINI'}
            className="btn-primary w-full py-2.5 justify-center flex items-center gap-2 mt-4 text-sm font-medium"
          >
            {saving === 'GEMINI' ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Save size={16} /> Save Credentials
              </>
            )}
          </button>
        </div>

        {/* Twilio Card */}
        <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl">
                  <PhoneCall size={22} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">Twilio Communications</h3>
                  <p className="text-xs text-gray-400">Voice calling and messaging provider</p>
                </div>
              </div>

              {isConnected('TWILIO') ? (
                <span className="text-[11px] font-semibold text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle2 size={10} /> Active
                </span>
              ) : (
                <span className="text-[11px] font-semibold text-gray-500 bg-white/5 border border-white/5 px-2 py-0.5 rounded-full">
                  Inactive
                </span>
              )}
            </div>

            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Account SID</label>
                  <input
                    type="text"
                    value={twilioAccountSid}
                    onChange={(e) => setTwilioAccountSid(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-colors"
                    placeholder="AC..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Auth Token</label>
                  <input
                    type="password"
                    value={twilioAuthToken}
                    onChange={(e) => setTwilioAuthToken(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-colors"
                    placeholder="Enter Token"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Phone Number SID</label>
                <input
                  type="text"
                  value={twilioPhoneSid}
                  onChange={(e) => setTwilioPhoneSid(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-colors"
                  placeholder="PN..."
                />
              </div>
            </div>
          </div>

          <button
            onClick={() => handleSaveConnection('TWILIO', { accountSid: twilioAccountSid, authToken: twilioAuthToken, phoneNumberSid: twilioPhoneSid })}
            disabled={saving === 'TWILIO'}
            className="btn-primary w-full py-2.5 justify-center flex items-center gap-2 mt-4 text-sm font-medium"
          >
            {saving === 'TWILIO' ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Save size={16} /> Save Credentials
              </>
            )}
          </button>
        </div>

        {/* MSG91 Card */}
        <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-xl">
                  <MessageSquare size={22} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">MSG91 messaging</h3>
                  <p className="text-xs text-gray-400">Enterprise SMS & WhatsApp routing gateway</p>
                </div>
              </div>

              {isConnected('MSG91') ? (
                <span className="text-[11px] font-semibold text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle2 size={10} /> Active
                </span>
              ) : (
                <span className="text-[11px] font-semibold text-gray-500 bg-white/5 border border-white/5 px-2 py-0.5 rounded-full">
                  Inactive
                </span>
              )}
            </div>

            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Auth Key</label>
                  <input
                    type="password"
                    value={msg91AuthKey}
                    onChange={(e) => setMsg91AuthKey(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-colors"
                    placeholder="Enter Key"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Sender ID</label>
                  <input
                    type="text"
                    value={msg91SenderId}
                    onChange={(e) => setMsg91SenderId(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-colors"
                    placeholder="NCXOS"
                  />
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => handleSaveConnection('MSG91', { authKey: msg91AuthKey, senderId: msg91SenderId })}
            disabled={saving === 'MSG91'}
            className="btn-primary w-full py-2.5 justify-center flex items-center gap-2 mt-4 text-sm font-medium"
          >
            {saving === 'MSG91' ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Save size={16} /> Save Credentials
              </>
            )}
          </button>
        </div>

        {/* WhatsApp Business API Card */}
        <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl">
                  <MessageCircle size={22} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">Meta WhatsApp Business</h3>
                  <p className="text-xs text-gray-400">Official Facebook Graph conversational APIs</p>
                </div>
              </div>

              {isConnected('META_WHATSAPP') ? (
                <span className="text-[11px] font-semibold text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle2 size={10} /> Active
                </span>
              ) : (
                <span className="text-[11px] font-semibold text-gray-500 bg-white/5 border border-white/5 px-2 py-0.5 rounded-full">
                  Inactive
                </span>
              )}
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Access Token</label>
                <input
                  type="password"
                  value={whatsappToken}
                  onChange={(e) => setWhatsappToken(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-colors"
                  placeholder="EAAB..."
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">App ID</label>
                  <input
                    type="text"
                    value={whatsappAppId}
                    onChange={(e) => setWhatsappAppId(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-colors"
                    placeholder="Enter App ID"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">App Secret</label>
                  <input
                    type="password"
                    value={whatsappSecret}
                    onChange={(e) => setWhatsappSecret(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-colors"
                    placeholder="Enter App Secret"
                  />
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => handleSaveConnection('META_WHATSAPP', { accessToken: whatsappToken, appId: whatsappAppId, appSecret: whatsappSecret })}
            disabled={saving === 'META_WHATSAPP'}
            className="btn-primary w-full py-2.5 justify-center flex items-center gap-2 mt-4 text-sm font-medium"
          >
            {saving === 'META_WHATSAPP' ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Save size={16} /> Save Credentials
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
