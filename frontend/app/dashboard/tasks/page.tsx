'use client';

import { useState, useEffect } from 'react';
import { 
  Plus, Calendar, CheckSquare, Trash2, Clock, AlertCircle, RefreshCw,
  BellRing, CheckCircle2, ChevronRight, User, PlusCircle, Bell, X
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function TasksPage() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Form state
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [customerId, setCustomerId] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('MEDIUM');

  // Reminders trigger state
  const [processingReminders, setProcessingReminders] = useState(false);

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
      const [resTasks, resCusts] = await Promise.all([
        fetch(`${API_URL}/tasks/list`, { headers: getHeaders() }),
        fetch(`${API_URL}/customers/list?limit=100`, { headers: getHeaders() })
      ]);

      const tList = await resTasks.json();
      const cList = await resCusts.json();

      if (Array.isArray(tList)) setTasks(tList);
      if (cList?.success && Array.isArray(cList.data)) setCustomers(cList.data);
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
      const res = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({
          title,
          description: description || undefined,
          customerId: customerId || undefined,
          dueDate: dueDate || undefined,
          priority
        })
      });

      if (res.ok) {
        setIsCreateOpen(false);
        setTitle('');
        setDescription('');
        setCustomerId('');
        setDueDate('');
        loadData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleToggleStatus = async (taskId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'COMPLETED' ? 'PENDING' : 'COMPLETED';
    try {
      await fetch(`${API_URL}/tasks/${taskId}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify({ status: newStatus })
      });
      loadData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    try {
      await fetch(`${API_URL}/tasks/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
      });
      loadData();
    } catch (e) {
      console.error(e);
    }
  };

  const runRemindersTrigger = async () => {
    setProcessingReminders(true);
    try {
      const res = await fetch(`${API_URL}/reminders/process`, {
        method: 'POST',
        headers: getHeaders()
      });
      const data = await res.json();
      if (data.success) {
        alert(`System check complete! Processed customers: ${data.processedCustomersCount}, Reminders/Tasks generated: ${data.generatedRemindersCount}`);
        loadData();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setProcessingReminders(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Tasks & Reminders
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Delegate meeting follow-ups, custom reminders and automate alerts manually.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={runRemindersTrigger}
            disabled={processingReminders}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-gray-300 disabled:opacity-50 transition-all"
          >
            <BellRing size={16} className={processingReminders ? 'animate-bounce text-blue-400' : ''} />
            {processingReminders ? 'Processing Alerts...' : 'Trigger Automated Reminders'}
          </button>

          <button
            onClick={() => setIsCreateOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg transition-all"
          >
            <Plus size={16} />
            Assign Task
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Tasks Panel */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#080e1e]/40 border border-white/5 rounded-2xl p-4 backdrop-blur-xl">
            <h3 className="font-bold text-sm text-white mb-4">Pending Follow-ups</h3>

            {loading ? (
              <div className="flex justify-center p-8 text-gray-500">
                <RefreshCw className="animate-spin mr-2" size={16} />
                <span>Loading Tasks...</span>
              </div>
            ) : tasks.filter(t => t.status !== 'COMPLETED').length === 0 ? (
              <div className="text-center p-8 text-gray-500 text-sm">
                No pending tasks found. All follow-ups completed.
              </div>
            ) : (
              <div className="space-y-3">
                {tasks.filter(t => t.status !== 'COMPLETED').map((task) => (
                  <div key={task.id} className="p-4 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={false}
                        onChange={() => handleToggleStatus(task.id, task.status)}
                        className="rounded border-white/10 bg-white/5 text-blue-500 cursor-pointer w-4 h-4"
                      />
                      <div>
                        <h4 className="font-semibold text-white text-sm">{task.title}</h4>
                        {task.description && <p className="text-gray-400 text-xs mt-0.5">{task.description}</p>}
                        <div className="flex items-center gap-3 mt-1.5 text-[10px] text-gray-500">
                          {task.customer && <span>Customer: {task.customer.fullName}</span>}
                          {task.dueDate && (
                            <span className="flex items-center gap-1">
                              <Calendar size={10} />
                              {new Date(task.dueDate).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-semibold border ${
                        task.priority === 'HIGH' ? 'bg-red-500/10 border-red-500/20 text-red-400' : 'bg-blue-500/10 border-blue-500/20 text-blue-400'
                      }`}>
                        {task.priority}
                      </span>
                      <button
                        onClick={() => handleDelete(task.id)}
                        className="text-gray-500 hover:text-red-400 p-1 rounded hover:bg-white/5"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Completed Follow-ups Panel */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-[#080e1e]/60 border border-white/5 rounded-2xl p-5 backdrop-blur-xl">
            <h4 className="font-bold text-white text-sm mb-4">Completed Follow-ups</h4>
            <div className="space-y-3 max-h-[400px] overflow-y-auto">
              {tasks.filter(t => t.status === 'COMPLETED').map((task) => (
                <div key={task.id} className="p-3 bg-white/[0.02] border border-white/5 rounded-xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={true}
                      onChange={() => handleToggleStatus(task.id, task.status)}
                      className="rounded border-white/10 bg-white/5 text-blue-500 cursor-pointer w-3.5 h-3.5"
                    />
                    <span className="line-through text-gray-500 font-medium">{task.title}</span>
                  </div>
                  <button
                    onClick={() => handleDelete(task.id)}
                    className="text-gray-500 hover:text-red-400"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
              {tasks.filter(t => t.status === 'COMPLETED').length === 0 && (
                <div className="text-gray-500 text-[11px]">No completed tasks.</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CREATE TASK MODAL */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 bg-[#030712]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0c1324] border border-white/10 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl"
          >
            <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <h3 className="font-bold text-sm text-white">Assign Task</h3>
              <button onClick={() => setIsCreateOpen(false)} className="text-gray-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreate} className="p-5 space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-gray-400">Task Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-400">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-gray-400">Target Customer (Optional)</label>
                  <select
                    value={customerId}
                    onChange={(e) => setCustomerId(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-2 py-2 text-white focus:outline-none"
                  >
                    <option value="" className="bg-[#0c1324]">-- None --</option>
                    {customers.map((c) => (
                      <option key={c.id} value={c.id} className="bg-[#0c1324]">{c.fullName}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-gray-400">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-2 py-2 text-white focus:outline-none"
                  >
                    <option value="HIGH">High</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="LOW">Low</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-gray-400">Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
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
                  Save Task
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
