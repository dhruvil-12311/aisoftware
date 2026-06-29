'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Layers, 
  UploadCloud, 
  Key, 
  Activity, 
  CheckCircle2, 
  XCircle,
  FileText,
  Clock,
  Users,
  Megaphone,
  MessageSquare,
  CheckSquare
} from 'lucide-react';

export default function DashboardOverview() {
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState({
    customersCount: 0,
    campaignsCount: 0,
    smsCount: 0,
    whatsappCount: 0,
    tasksCount: 0,
    connectionsCount: 0,
    logs: [] as any[],
  });
  const [loading, setLoading] = useState(true);

  const getHeaders = () => {
    const userStr = localStorage.getItem('user');
    const token = userStr ? JSON.parse(userStr).token : '';
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };
  };

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      setUser(JSON.parse(userStr));
    }

    const fetchDashboardData = async () => {
      try {
        // Fetch real aggregated metrics
        const metricsRes = await fetch(`${API_URL}/dashboard/metrics`, { headers: getHeaders() });
        const metrics = await metricsRes.json();

        // Fetch audit logs
        const logsRes = await fetch(`${API_URL}/settings/audit-logs`, { headers: getHeaders() });
        const logsData = await logsRes.json();

        const auditLogs = logsData.success ? logsData.logs : [];

        setStats({
          customersCount: metrics.totalCustomers || 0,
          campaignsCount: metrics.totalCampaigns || 0,
          smsCount: metrics.totalSMS || 0,
          whatsappCount: metrics.totalWhatsApp || 0,
          tasksCount: metrics.pendingTasks || 0,
          connectionsCount: metrics.connectedProvidersCount || 0,
          logs: auditLogs,
        });
      } catch (e) {
        console.error('Error fetching dashboard stats', e);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative p-8 rounded-3xl border border-white/5 bg-gradient-to-br from-[#0c1324] to-[#080e1e] overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="relative z-10">
          <span className="text-blue-400 text-sm font-semibold tracking-wider uppercase">System Console</span>
          <h1 className="text-3xl font-bold text-white mt-2 tracking-tight">
            Hello, {user?.name || 'Operator'}
          </h1>
          <p className="text-gray-400 mt-2 max-w-xl text-sm leading-relaxed">
            Welcome to the NeuralCX OS admin portal. Your customer database, SMS broadcast pipelines, and automated follow-ups are fully synchronized.
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-card p-6 rounded-2xl border border-white/5 bg-[#080e1e]/60 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Total Customers</p>
            <p className="text-2xl font-bold text-white">{stats.customersCount}</p>
          </div>
          <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl">
            <Users size={20} />
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-white/5 bg-[#080e1e]/60 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Active Campaigns</p>
            <p className="text-2xl font-bold text-white">{stats.campaignsCount}</p>
          </div>
          <div className="p-3 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-xl">
            <Megaphone size={20} />
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-white/5 bg-[#080e1e]/60 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Pending Follow-ups</p>
            <p className="text-2xl font-bold text-white">{stats.tasksCount}</p>
          </div>
          <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 rounded-xl">
            <CheckSquare size={20} />
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-white/5 bg-[#080e1e]/60 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Twilio Integrations</p>
            <p className="text-2xl font-bold text-green-400">
              {stats.connectionsCount > 0 ? 'Optimal' : 'Needs Config'}
            </p>
          </div>
          <div className="p-3 bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl">
            <ShieldCheck size={20} />
          </div>
        </div>
      </div>

      {/* Grid of Logs & Communication Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="p-6 bg-[#080e1e]/60 border border-white/5 rounded-3xl space-y-4">
            <h3 className="text-base font-bold text-white">Outbound Metrics Dispatch Overview</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
                <span className="text-xs text-gray-500">Total SMS Dispatched</span>
                <div className="text-xl font-bold text-white mt-1">{stats.smsCount}</div>
              </div>
              <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
                <span className="text-xs text-gray-500">Total WhatsApp Dispatched</span>
                <div className="text-xl font-bold text-white mt-1">{stats.whatsappCount}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white tracking-tight">Audit Trail</h3>
            <span className="text-xs text-gray-400">Last 20 updates</span>
          </div>

          <div className="glass-card bg-[#080e1e]/60 p-5 rounded-2xl border border-white/5 max-h-[340px] overflow-y-auto space-y-4">
            {stats.logs.length === 0 ? (
              <div className="text-center py-8 text-gray-500 text-sm">
                <Clock size={24} className="mx-auto mb-2 opacity-50" />
                No logs recorded yet.
              </div>
            ) : (
              stats.logs.map((log) => (
                <div key={log.id} className="flex gap-3 text-xs">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                  <div className="space-y-1">
                    <p className="text-gray-300 leading-normal">{log.details}</p>
                    <div className="flex gap-2 text-[10px] text-gray-500">
                      <span>{log.action}</span>
                      <span>•</span>
                      <span>{new Date(log.createdAt).toLocaleTimeString()}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
