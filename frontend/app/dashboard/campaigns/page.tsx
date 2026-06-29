'use client';

import { useState, useEffect } from 'react';
import { 
  Plus, Calendar, Play, FileText, BarChart3, AlertCircle, RefreshCw, X,
  CheckCircle2, AlertTriangle, Send, Sparkles, Megaphone, Users, Trash
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [templates, setTemplates] = useState<any[]>([]);
  const [segments, setSegments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // New Campaign Form state
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [name, setName] = useState('');
  const [type, setType] = useState('SMS');
  const [templateId, setTemplateId] = useState('');
  const [segmentId, setSegmentId] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');

  // Selected Campaign for detailed Analytics
  const [activeCampaign, setActiveCampaign] = useState<any>(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);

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
      const [resCamps, resTemps, resSegs] = await Promise.all([
        fetch(`${API_URL}/campaigns/list`, { headers: getHeaders() }),
        fetch(`${API_URL}/templates/list`, { headers: getHeaders() }),
        fetch(`${API_URL}/customers/segments/list`, { headers: getHeaders() })
      ]);

      const camps = await resCamps.json();
      const temps = await resTemps.json();
      const segs = await resSegs.json();

      if (Array.isArray(camps)) setCampaigns(camps);
      if (Array.isArray(temps)) setTemplates(temps);
      if (Array.isArray(segs)) setSegments(segs);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/campaigns`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({
          name,
          type,
          templateId: templateId || undefined,
          scheduleTime: scheduleTime || undefined,
          filters: segmentId ? { segmentId } : undefined
        })
      });

      if (res.ok) {
        setIsCreateOpen(false);
        setName('');
        setTemplateId('');
        setSegmentId('');
        setScheduleTime('');
        loadData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const triggerCampaign = async (id: string) => {
    if (!confirm('Are you sure you want to trigger this campaign broadcast immediately?')) return;
    try {
      const res = await fetch(`${API_URL}/campaigns/${id}/trigger`, {
        method: 'POST',
        headers: getHeaders()
      });
      const data = await res.json();
      if (data.success) {
        alert(`Campaign processed! Sent: ${data.sent}, Failed: ${data.failed}`);
        loadData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const loadAnalytics = async (id: string) => {
    setAnalyticsLoading(true);
    try {
      const res = await fetch(`${API_URL}/campaigns/${id}/analytics`, {
        headers: getHeaders()
      });
      const data = await res.json();
      setActiveCampaign(data);
    } catch (e) {
      console.error(e);
    } finally {
      setAnalyticsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Outbound Campaigns
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Build audience broadcasts, compose automated Twilio dispatches, and track analytics.
          </p>
        </div>

        <button
          onClick={() => setIsCreateOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg transition-all"
        >
          <Plus size={16} />
          Launch Campaign
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Campaigns List (Left 2 Columns) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#080e1e]/40 border border-white/5 rounded-2xl p-4 backdrop-blur-xl">
            <h3 className="font-bold text-sm text-white mb-4">All Broadcast Campaigns</h3>

            {loading ? (
              <div className="flex justify-center p-8 text-gray-500">
                <RefreshCw className="animate-spin mr-2" size={16} />
                <span>Loading Campaigns...</span>
              </div>
            ) : campaigns.length === 0 ? (
              <div className="text-center p-8 text-gray-500 text-sm">
                No campaigns found. Launch a new broadcast to reach your audience.
              </div>
            ) : (
              <div className="space-y-3">
                {campaigns.map((camp) => (
                  <div
                    key={camp.id}
                    onClick={() => loadAnalytics(camp.id)}
                    className={`p-4 bg-white/5 border rounded-xl hover:border-white/15 transition-all cursor-pointer flex items-center justify-between ${
                      activeCampaign?.id === camp.id ? 'border-blue-500/50 bg-blue-500/[0.02]' : 'border-white/10'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Megaphone size={14} className="text-blue-400" />
                        <span className="font-semibold text-white text-sm">{camp.name}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-400">
                        <span className="uppercase">{camp.type}</span>
                        <span>•</span>
                        <span>Template: {camp.template?.name || 'Custom body'}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      {/* Stats */}
                      <div className="text-right text-xs">
                        <div className="text-green-400 font-medium">Sent: {camp.sentCount}</div>
                        <div className="text-red-400 font-medium">Failed: {camp.failedCount}</div>
                      </div>

                      {/* Status indicator */}
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                        camp.status === 'COMPLETED'
                          ? 'bg-green-500/10 border-green-500/20 text-green-400'
                          : camp.status === 'RUNNING'
                          ? 'bg-blue-500/10 border-blue-500/20 text-blue-400'
                          : 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400'
                      }`}>
                        {camp.status}
                      </span>

                      {/* Trigger button */}
                      {camp.status === 'DRAFT' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            triggerCampaign(camp.id);
                          }}
                          className="p-2 hover:bg-white/10 rounded-lg text-blue-400 hover:text-white"
                          title="Trigger Broadcast Now"
                        >
                          <Play size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Analytics Pane (Right 1 Column) */}
        <div className="lg:col-span-1">
          {analyticsLoading ? (
            <div className="h-64 bg-[#080e1e]/60 border border-white/5 rounded-2xl flex items-center justify-center text-gray-400">
              <RefreshCw size={20} className="animate-spin" />
            </div>
          ) : !activeCampaign ? (
            <div className="h-64 border border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center p-6 text-center text-gray-500">
              <BarChart3 size={32} className="text-gray-600 mb-2" />
              <h4 className="font-semibold text-xs text-gray-400">Campaign Analytics</h4>
              <p className="text-[11px] max-w-[180px] mt-1">Select any campaign to view live delivery statuses, error reports, and recipient logs.</p>
            </div>
          ) : (
            <div className="bg-[#080e1e]/60 border border-white/5 rounded-2xl p-5 space-y-4 backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <h4 className="font-bold text-white text-sm">{activeCampaign.name}</h4>
                <button
                  onClick={() => setActiveCampaign(null)}
                  className="p-1 hover:bg-white/10 rounded-lg text-gray-400"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 bg-white/5 border border-white/5 rounded-xl">
                  <div className="text-[10px] text-gray-500">Queued</div>
                  <div className="font-bold text-white text-base mt-1">{activeCampaign.totalRows || 0}</div>
                </div>
                <div className="p-2 bg-white/5 border border-white/5 rounded-xl">
                  <div className="text-[10px] text-green-500">Sent</div>
                  <div className="font-bold text-green-400 text-base mt-1">{activeCampaign.sentCount}</div>
                </div>
                <div className="p-2 bg-white/5 border border-white/5 rounded-xl">
                  <div className="text-[10px] text-red-500">Failed</div>
                  <div className="font-bold text-red-400 text-base mt-1">{activeCampaign.failedCount}</div>
                </div>
              </div>

              {/* Recipient Logs */}
              <div className="space-y-2">
                <h5 className="text-[11px] font-bold text-gray-300">Recipient Dispatch Trail</h5>
                <div className="space-y-2 max-h-[300px] overflow-y-auto">
                  {activeCampaign.messages?.map((msg: any) => (
                    <div key={msg.id} className="p-2 bg-white/5 border border-white/5 rounded-lg flex items-center justify-between text-[11px]">
                      <div>
                        <div className="font-medium text-white">{msg.customer?.fullName}</div>
                        <div className="text-gray-500 text-[10px] mt-0.5">{msg.customer?.phone}</div>
                      </div>
                      <div className="text-right">
                        <span className={`inline-flex px-1.5 py-0.5 rounded text-[9px] font-semibold ${
                          msg.status === 'SENT' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                        }`}>
                          {msg.status}
                        </span>
                        {msg.errorMessage && (
                          <div className="text-red-400/80 text-[8px] mt-1 max-w-[120px] truncate" title={msg.errorMessage}>
                            {msg.errorMessage}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CREATE MODAL */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 bg-[#030712]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0c1324] border border-white/10 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl"
          >
            <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <h3 className="font-bold text-sm text-white">Create Broadcast Campaign</h3>
              <button onClick={() => setIsCreateOpen(false)} className="text-gray-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreate} className="p-5 space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-gray-400">Campaign Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-gray-400">Broadcast Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-2 py-2 text-white focus:outline-none"
                  >
                    <option value="SMS" className="bg-[#0c1324]">SMS</option>
                    <option value="WHATSAPP" className="bg-[#0c1324]">WhatsApp</option>
                    <option value="VOICE" className="bg-[#0c1324]">Voice Script</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-gray-400">Target Segment</label>
                  <select
                    value={segmentId}
                    onChange={(e) => setSegmentId(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-2 py-2 text-white focus:outline-none"
                  >
                    <option value="" className="bg-[#0c1324]">All Customers</option>
                    {segments.map((s) => (
                      <option key={s.id} value={s.id} className="bg-[#0c1324]">{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-gray-400">Message Template</label>
                <select
                  value={templateId}
                  onChange={(e) => setTemplateId(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-2 py-2 text-white focus:outline-none"
                >
                  <option value="" className="bg-[#0c1324]">-- Select Template --</option>
                  {templates.filter(t => t.category === type).map((t) => (
                    <option key={t.id} value={t.id} className="bg-[#0c1324]">{t.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-gray-400">Schedule Launch Time (Optional)</label>
                <input
                  type="datetime-local"
                  value={scheduleTime}
                  onChange={(e) => setScheduleTime(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none"
                />
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-3.5 py-2 rounded-xl border border-white/10 text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-semibold"
                >
                  Create Campaign
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
