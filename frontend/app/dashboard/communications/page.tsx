'use client';

import { useState, useEffect } from 'react';
import { 
  Send, Phone, MessageSquare, RefreshCw, X, Folder, AlertCircle,
  FileText, ArrowRight, User, Settings, CheckCircle2, History, Plus
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function CommunicationCenterPage() {
  const [templates, setTemplates] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Send state
  const [customerId, setCustomerId] = useState('');
  const [type, setType] = useState<'SMS' | 'WHATSAPP' | 'VOICE'>('SMS');
  const [content, setContent] = useState('');
  const [voiceScript, setVoiceScript] = useState('Hello, this is an automated meeting alert.');
  const [selectedTemplateId, setSelectedTemplateId] = useState('');

  // Create Template state
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [newTemplateName, setNewTemplateName] = useState('');
  const [newTemplateCategory, setNewTemplateCategory] = useState('SMS');
  const [newTemplateContent, setNewTemplateContent] = useState('');
  const [newTemplateFolder, setNewTemplateFolder] = useState('General');

  const getHeaders = () => {
    const userStr = localStorage.getItem('user');
    const token = userStr ? JSON.parse(userStr).token : '';
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };
  };

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

  const loadData = async () => {
    setLoading(true);
    try {
      const [resTemps, resCusts] = await Promise.all([
        fetch(`${API_URL}/templates/list`, { headers: getHeaders() }),
        fetch(`${API_URL}/customers/list?limit=100`, { headers: getHeaders() })
      ]);

      const temps = await resTemps.json();
      const custs = await resCusts.json();

      if (Array.isArray(temps)) setTemplates(temps);
      if (custs?.success && Array.isArray(custs.data)) setCustomers(custs.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/templates`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({
          name: newTemplateName,
          category: newTemplateCategory,
          folder: newTemplateFolder,
          content: newTemplateContent
        })
      });

      if (res.ok) {
        setIsTemplateModalOpen(false);
        setNewTemplateName('');
        setNewTemplateContent('');
        loadData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleTemplateChange = async (tid: string) => {
    setSelectedTemplateId(tid);
    if (!tid || !customerId) return;

    try {
      const res = await fetch(`${API_URL}/templates/${tid}/render/${customerId}`, {
        headers: getHeaders()
      });
      const data = await res.json();
      if (data.rendered) {
        if (type === 'VOICE') {
          setVoiceScript(data.rendered);
        } else {
          setContent(data.rendered);
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSend = async () => {
    if (!customerId) {
      alert('Please select a target customer profile');
      return;
    }

    const customer = customers.find(c => c.id === customerId);
    const destination = type === 'WHATSAPP' ? customer?.whatsappNumber || customer?.phone : customer?.phone;

    if (!destination) {
      alert('No destination phone number found on this profile');
      return;
    }

    try {
      let path = '';
      let body: any = { to: destination };

      if (type === 'SMS') {
        path = 'send-sms';
        body.body = content;
      } else if (type === 'WHATSAPP') {
        path = 'send-whatsapp';
        body.body = content;
      } else {
        path = 'make-call';
        body.voiceScript = voiceScript;
      }

      const res = await fetch(`${API_URL}/communication/${path}`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(body)
      });

      const data = await res.json();
      if (data.success) {
        alert(`${type} dispatch triggered! Twilio SID: ${data.sid}`);
        setContent('');
        setSelectedTemplateId('');
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Communication Center
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Dial outbound messages, organize templates by folder, and substitute fields dynamically.
          </p>
        </div>

        <button
          onClick={() => setIsTemplateModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg transition-all"
        >
          <Plus size={16} />
          Create Template
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Composer Panel (Left 2 Columns) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#080e1e]/40 border border-white/5 rounded-2xl p-6 backdrop-blur-xl space-y-4">
            <h3 className="font-bold text-sm text-white">Outbound Console</h3>

            {/* Target selection */}
            <div className="space-y-1">
              <label className="text-xs text-gray-400">Target Customer Profile</label>
              <select
                value={customerId}
                onChange={(e) => {
                  setCustomerId(e.target.value);
                  setSelectedTemplateId('');
                  setContent('');
                }}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500/50"
              >
                <option value="" className="bg-[#0c1324]">-- Select Customer --</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id} className="bg-[#0c1324]">
                    {c.fullName} ({c.phone || c.email})
                  </option>
                ))}
              </select>
            </div>

            {/* Select Channel */}
            <div className="flex border border-white/10 rounded-xl overflow-hidden p-0.5 bg-white/5">
              {(['SMS', 'WHATSAPP', 'VOICE'] as const).map((chan) => (
                <button
                  key={chan}
                  onClick={() => {
                    setType(chan);
                    setSelectedTemplateId('');
                    setContent('');
                  }}
                  className={`flex-1 py-2 text-center text-xs font-semibold rounded-lg transition-colors ${
                    type === chan ? 'bg-blue-500 text-white shadow' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {chan}
                </button>
              ))}
            </div>

            {/* Template select */}
            <div className="space-y-1">
              <label className="text-xs text-gray-400">Message Template (Dynamic substitution matches channel)</label>
              <select
                value={selectedTemplateId}
                onChange={(e) => handleTemplateChange(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none"
              >
                <option value="" className="bg-[#0c1324]">-- Custom Draft / No Template --</option>
                {templates.filter(t => t.category === type).map((t) => (
                  <option key={t.id} value={t.id} className="bg-[#0c1324]">
                    [{t.folder}] {t.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Content Textarea */}
            {type === 'VOICE' ? (
              <div className="space-y-1">
                <label className="text-xs text-gray-400">Voice synthesized script payload</label>
                <textarea
                  value={voiceScript}
                  onChange={(e) => setVoiceScript(e.target.value)}
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none"
                />
              </div>
            ) : (
              <div className="space-y-1">
                <label className="text-xs text-gray-400">Message content body</label>
                <textarea
                  placeholder="Compose text or select custom template..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none"
                />
              </div>
            )}

            <button
              onClick={handleSend}
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl text-sm font-bold shadow-lg transition-all"
            >
              Dispatch Twilio Outbound Request
            </button>
          </div>
        </div>

        {/* Templates folders list (Right 1 Column) */}
        <div className="lg:col-span-1">
          <div className="bg-[#080e1e]/60 border border-white/5 rounded-2xl p-5 space-y-4 backdrop-blur-xl">
            <h4 className="font-bold text-white text-sm">Library Templates</h4>

            {templates.length === 0 ? (
              <div className="text-xs text-gray-500">No templates added yet. Create one to standardise messaging.</div>
            ) : (
              <div className="space-y-2">
                {templates.map((temp) => (
                  <div key={temp.id} className="p-3 bg-white/5 border border-white/5 rounded-xl space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">{temp.name}</span>
                      <span className="text-[9px] uppercase bg-blue-500/10 text-blue-400 px-1.5 py-0.5 rounded font-bold">
                        {temp.category}
                      </span>
                    </div>
                    <div className="text-gray-500 text-[10px]">Folder: {temp.folder}</div>
                    <p className="text-gray-400 text-[11px] italic line-clamp-2 mt-1">"{temp.content}"</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* TEMPLATE MODAL */}
      {isTemplateModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#030712]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0c1324] border border-white/10 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl"
          >
            <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <h3 className="font-bold text-sm text-white">Create Message Template</h3>
              <button onClick={() => setIsTemplateModalOpen(false)} className="text-gray-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateTemplate} className="p-5 space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-gray-400">Template Name</label>
                <input
                  type="text"
                  required
                  value={newTemplateName}
                  onChange={(e) => setNewTemplateName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-gray-400">Channel Category</label>
                  <select
                    value={newTemplateCategory}
                    onChange={(e) => setNewTemplateCategory(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-2 py-2 text-white focus:outline-none"
                  >
                    <option value="SMS">SMS</option>
                    <option value="WHATSAPP">WhatsApp</option>
                    <option value="VOICE">Voice script</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-gray-400">Folder</label>
                  <input
                    type="text"
                    value={newTemplateFolder}
                    onChange={(e) => setNewTemplateFolder(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-gray-400">Template Body (supports dynamic interpolation values like `{"{{firstName}}"}`)</label>
                <textarea
                  required
                  value={newTemplateContent}
                  onChange={(e) => setNewTemplateContent(e.target.value)}
                  rows={4}
                  placeholder="Hello {{firstName}} {{lastName}}, your payment is scheduled for..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none"
                />
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsTemplateModalOpen(false)}
                  className="px-3.5 py-2 rounded-xl border border-white/10 text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-semibold"
                >
                  Save Template
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
