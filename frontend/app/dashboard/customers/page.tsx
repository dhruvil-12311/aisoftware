'use client';

import { useState, useEffect, useRef } from 'react';
import { 
  Plus, Search, SlidersHorizontal, ArrowUpDown, ChevronDown, CheckSquare, 
  Trash2, Tag, UserPlus, Download, Upload, AlertCircle, RefreshCw, X, 
  CheckCircle2, Clock, Calendar, MessageSquare, Phone, FileText, Settings,
  History, Eye, Paperclip, Pin, Sparkles, ChevronRight, User, MoreHorizontal,
  Mail, ExternalLink, ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CustomersPage() {
  // Lists
  const [customers, setCustomers] = useState<any[]>([]);
  const [tags, setTags] = useState<any[]>([]);
  const [customFields, setCustomFields] = useState<any[]>([]);
  const [segments, setSegments] = useState<any[]>([]);
  const [usersList, setUsersList] = useState<any[]>([]);
  
  // Loading & Pagination
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);

  // Filters & Search
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [tagFilter, setTagFilter] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Selections
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  
  // Active Customer Drawer
  const [activeCustomerId, setActiveCustomerId] = useState<string | null>(null);
  const [activeCustomer, setActiveCustomer] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'profile' | 'timeline' | 'notes' | 'tasks' | 'files' | 'custom' | 'comm' | 'campaigns' | 'merge'>('profile');

  // Modals state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isBulkTagModalOpen, setIsBulkTagModalOpen] = useState(false);
  const [isBulkAssignModalOpen, setIsBulkAssignModalOpen] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    companyName: '',
    email: '',
    phone: '',
    whatsappNumber: '',
    alternativePhone: '',
    gender: '',
    birthDate: '',
    anniversary: '',
    address: '',
    city: '',
    state: '',
    country: '',
    postalCode: '',
    leadSource: '',
    priority: 'MEDIUM',
    status: 'ACTIVE',
    type: 'INDIVIDUAL',
    tags: [] as string[],
    customFields: {} as Record<string, string>
  });

  // Import State
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [csvPreview, setCsvPreview] = useState<any>(null);
  const [csvString, setCsvString] = useState('');
  const [columnMap, setColumnMap] = useState<Record<string, number>>({});
  const [importResult, setImportResult] = useState<any>(null);
  const [importHistory, setImportHistory] = useState<any[]>([]);

  // Notes, Tasks, Comm states inside Drawer
  const [noteContent, setNoteContent] = useState('');
  const [notePinned, setNotePinned] = useState(false);
  const [notesList, setNotesList] = useState<any[]>([]);
  const [timelineList, setTimelineList] = useState<any[]>([]);
  const [tasksList, setTasksList] = useState<any[]>([]);
  const [commsList, setCommsList] = useState<any[]>([]);
  
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDue, setNewTaskDue] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState('MEDIUM');

  const [commType, setCommType] = useState<'SMS' | 'WHATSAPP' | 'VOICE'>('SMS');
  const [commBody, setCommBody] = useState('');
  const [voiceScript, setVoiceScript] = useState('Hello, this is an automated voice call reminder.');
  
  // Merge Target ID
  const [mergeTargetId, setMergeTargetId] = useState('');

  // Fetch Token Helper
  const getHeaders = () => {
    const userStr = localStorage.getItem('user');
    const token = userStr ? JSON.parse(userStr).token : '';
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };
  };

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

  // Load Main Data
  const loadData = async () => {
    setLoading(true);
    try {
      const qParams = new URLSearchParams({
        page: String(page),
        limit: '10',
        search,
        status: statusFilter,
        priority: priorityFilter,
        tag: tagFilter,
        sortBy,
        sortOrder
      });

      const res = await fetch(`${API_URL}/customers/list?${qParams.toString()}`, {
        headers: getHeaders()
      });
      const result = await res.json();
      if (result.success) {
        setCustomers(result.data);
        setTotalRecords(result.meta.total);
        setTotalPages(result.meta.totalPages);
      }
    } catch (e) {
      console.error('Error fetching customers:', e);
    } finally {
      setLoading(false);
    }
  };

  // Load Helpers (Tags, Custom Fields, Segments)
  const loadHelpers = async () => {
    try {
      const [resTags, resCFs, resSegs] = await Promise.all([
        fetch(`${API_URL}/customers/tags/list`, { headers: getHeaders() }),
        fetch(`${API_URL}/customers/custom-fields/list`, { headers: getHeaders() }),
        fetch(`${API_URL}/customers/segments/list`, { headers: getHeaders() })
      ]);

      const tagsData = await resTags.json();
      const cfsData = await resCFs.json();
      const segsData = await resSegs.json();

      if (Array.isArray(tagsData)) setTags(tagsData);
      if (Array.isArray(cfsData)) setCustomFields(cfsData);
      if (Array.isArray(segsData)) setSegments(segsData);
    } catch (e) {
      console.error('Error loading metadata helpers:', e);
    }
  };

  useEffect(() => {
    loadData();
  }, [page, search, statusFilter, priorityFilter, tagFilter, sortBy, sortOrder]);

  useEffect(() => {
    loadHelpers();
  }, []);

  // Fetch Single Customer Detail for Drawer
  const loadActiveCustomerDetails = async (id: string) => {
    try {
      const [resCust, resNotes, resTimeline, resTasks] = await Promise.all([
        fetch(`${API_URL}/customers/${id}`, { headers: getHeaders() }),
        fetch(`${API_URL}/customers/notes/customer/${id}`, { headers: getHeaders() }),
        fetch(`${API_URL}/customers/${id}/timeline`, { headers: getHeaders() }),
        fetch(`${API_URL}/tasks/list?customerId=${id}`, { headers: getHeaders() })
      ]);

      const custData = await resCust.json();
      const notesData = await resNotes.json();
      const timelineData = await resTimeline.json();
      const tasksData = await resTasks.json();

      setActiveCustomer(custData);
      if (Array.isArray(notesData)) setNotesList(notesData);
      if (timelineData?.success) setTimelineList(timelineData.activities);
      if (Array.isArray(tasksData)) setTasksList(tasksData);
    } catch (e) {
      console.error('Error loading active customer details:', e);
    }
  };

  useEffect(() => {
    if (activeCustomerId) {
      loadActiveCustomerDetails(activeCustomerId);
    }
  }, [activeCustomerId]);

  // Handle Create Customer
  const handleCreateCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const mappedCFs = Object.keys(formData.customFields).map(id => ({
        customFieldId: id,
        value: formData.customFields[id]
      }));

      const payload = {
        ...formData,
        customFields: mappedCFs
      };

      const res = await fetch(`${API_URL}/customers`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setIsCreateModalOpen(false);
        setFormData({
          firstName: '',
          lastName: '',
          companyName: '',
          email: '',
          phone: '',
          whatsappNumber: '',
          alternativePhone: '',
          gender: '',
          birthDate: '',
          anniversary: '',
          address: '',
          city: '',
          state: '',
          country: '',
          postalCode: '',
          leadSource: '',
          priority: 'MEDIUM',
          status: 'ACTIVE',
          type: 'INDIVIDUAL',
          tags: [],
          customFields: {}
        });
        loadData();
      } else {
        const error = await res.json();
        alert(error.message || 'Validation error creating customer');
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Note Action
  const handleAddNote = async () => {
    if (!noteContent || !activeCustomerId) return;
    try {
      const res = await fetch(`${API_URL}/customers/notes`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({
          customerId: activeCustomerId,
          content: noteContent,
          isPinned: notePinned
        })
      });

      if (res.ok) {
        setNoteContent('');
        setNotePinned(false);
        loadActiveCustomerDetails(activeCustomerId);
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Pin Note
  const handlePinNote = async (noteId: string, pinned: boolean) => {
    try {
      await fetch(`${API_URL}/customers/notes/${noteId}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify({ isPinned: pinned })
      });
      if (activeCustomerId) loadActiveCustomerDetails(activeCustomerId);
    } catch (e) {
      console.error(e);
    }
  };

  // Delete Note
  const handleDeleteNote = async (noteId: string) => {
    try {
      await fetch(`${API_URL}/customers/notes/${noteId}`, {
        method: 'DELETE',
        headers: getHeaders()
      });
      if (activeCustomerId) loadActiveCustomerDetails(activeCustomerId);
    } catch (e) {
      console.error(e);
    }
  };

  // Task Action
  const handleAddTask = async () => {
    if (!newTaskTitle || !activeCustomerId) return;
    try {
      const res = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({
          customerId: activeCustomerId,
          title: newTaskTitle,
          dueDate: newTaskDue || undefined,
          priority: newTaskPriority
        })
      });

      if (res.ok) {
        setNewTaskTitle('');
        setNewTaskDue('');
        setNewTaskPriority('MEDIUM');
        loadActiveCustomerDetails(activeCustomerId);
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Update Task Status
  const handleToggleTask = async (taskId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'COMPLETED' ? 'PENDING' : 'COMPLETED';
    try {
      await fetch(`${API_URL}/tasks/${taskId}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify({ status: newStatus })
      });
      if (activeCustomerId) loadActiveCustomerDetails(activeCustomerId);
    } catch (e) {
      console.error(e);
    }
  };

  // Dial Twilio Call / SMS Dispatch
  const handleSendMessage = async () => {
    if (!activeCustomer) return;
    const destination = activeCustomer.phone || activeCustomer.whatsappNumber;
    if (!destination) {
      alert('No target phone number configured on this profile');
      return;
    }

    try {
      let path = '';
      let body: any = { to: destination };

      if (commType === 'SMS') {
        path = 'send-sms';
        body.body = commBody;
      } else if (commType === 'WHATSAPP') {
        path = 'send-whatsapp';
        body.body = commBody;
      } else {
        path = 'make-call';
        body.voiceScript = voiceScript;
      }

      const res = await fetch(`${API_URL}/communication/${path}`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(body)
      });

      const result = await res.json();
      if (result.success) {
        alert(`${commType} triggered successfully! TWILIO SID: ${result.sid}`);
        setCommBody('');
        if (activeCustomerId) loadActiveCustomerDetails(activeCustomerId);
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Profile Merging
  const handleMerge = async () => {
    if (!activeCustomerId || !mergeTargetId) return;
    if (confirm('Are you sure you want to merge these two customer profiles? This action is irreversible.')) {
      try {
        const res = await fetch(`${API_URL}/customers/merge`, {
          method: 'POST',
          headers: getHeaders(),
          body: JSON.stringify({
            primaryId: activeCustomerId,
            secondaryId: mergeTargetId
          })
        });

        if (res.ok) {
          alert('Profiles merged successfully');
          setActiveCustomerId(null);
          setMergeTargetId('');
          loadData();
        }
      } catch (e) {
        console.error(e);
      }
    }
  };

  // CSV Drag/Drop Parser
  const handleCsvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCsvFile(file);

    const reader = new FileReader();
    reader.onload = async (event) => {
      const csvStrVal = event.target?.result as string;
      setCsvString(csvStrVal);

      // Parse headers
      const firstLine = csvStrVal.split('\n')[0];
      const headers = firstLine.split(',').map((h, i) => ({ name: h.trim(), idx: i }));
      
      // Auto mapping matches
      const defaultMappings: Record<string, number> = {};
      const fields = ['firstName', 'lastName', 'email', 'phone', 'companyName', 'address', 'city', 'state', 'country', 'postalCode'];
      
      fields.forEach((field) => {
        const match = headers.find(h => h.name.toLowerCase().replace(/[\s_]/g, '') === field.toLowerCase());
        if (match) {
          defaultMappings[field] = match.idx;
        }
      });

      setColumnMap(defaultMappings);
      
      // Preview mapping preview endpoint
      const res = await fetch(`${API_URL}/customers/imports/preview`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ csvData: csvStrVal, columnMap: defaultMappings })
      });
      const previewData = await res.json();
      setCsvPreview(previewData);
    };
    reader.readAsText(file);
  };

  // Execute Import
  const executeImport = async () => {
    if (!csvString || !csvFile) return;
    try {
      const res = await fetch(`${API_URL}/customers/imports/execute`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({
          csvData: csvString,
          columnMap,
          fileName: csvFile.name
        })
      });

      const data = await res.json();
      setImportResult(data);
      loadData();
      // Load import logs list
      const listRes = await fetch(`${API_URL}/customers/imports/list`, { headers: getHeaders() });
      const listData = await listRes.json();
      if (Array.isArray(listData)) setImportHistory(listData);
    } catch (e) {
      console.error(e);
    }
  };

  // Rollback Import Batch
  const rollbackImport = async (importId: string) => {
    if (confirm('Are you sure you want to rollback all customer profiles created in this import batch?')) {
      try {
        const res = await fetch(`${API_URL}/customers/imports/${importId}/rollback`, {
          method: 'POST',
          headers: getHeaders()
        });
        const data = await res.json();
        alert(data.message);
        loadData();
        // reload import history
        const listRes = await fetch(`${API_URL}/customers/imports/list`, { headers: getHeaders() });
        const listData = await listRes.json();
        if (Array.isArray(listData)) setImportHistory(listData);
      } catch (e) {
        console.error(e);
      }
    }
  };

  // Export Data Download
  const executeExport = async (format: 'CSV' | 'JSON', scope: 'ALL' | 'SELECTED') => {
    try {
      const res = await fetch(`${API_URL}/customers/exports/execute`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({
          format,
          scope,
          customerIds: scope === 'SELECTED' ? selectedIds : []
        })
      });

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `customers_export_${Date.now()}.${format.toLowerCase()}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setIsExportModalOpen(false);
    } catch (e) {
      console.error(e);
    }
  };

  // Bulk Actions triggers
  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    if (confirm(`Are you sure you want to delete ${selectedIds.length} selected customers?`)) {
      try {
        await fetch(`${API_URL}/customers/bulk-delete`, {
          method: 'POST',
          headers: getHeaders(),
          body: JSON.stringify({ ids: selectedIds })
        });
        setSelectedIds([]);
        loadData();
      } catch (e) {
        console.error(e);
      }
    }
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(customers.map(c => c.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectRow = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(selectedId => selectedId !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Upper Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Customer Workspace
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Organize customer profiles, manage tags, import/export databases, and handle communications.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setIsImportModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 transition-all"
          >
            <Upload size={16} />
            Import CSV
          </button>
          
          <button
            onClick={() => setIsExportModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 transition-all"
          >
            <Download size={16} />
            Export
          </button>

          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg shadow-blue-500/10 transition-all"
          >
            <Plus size={16} />
            Create Customer
          </button>
        </div>
      </div>

      {/* Main Workspace Frame */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Directory Table */}
        <div className="lg:col-span-2 space-y-4">
          {/* Filters Box */}
          <div className="p-4 bg-[#080e1e]/60 backdrop-blur-xl border border-white/5 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input
                type="text"
                placeholder="Search name, email, phone or company..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-gray-300 focus:outline-none focus:border-blue-500/50"
              >
                <option value="" className="bg-[#0c1324]">All Statuses</option>
                <option value="ACTIVE" className="bg-[#0c1324]">Active</option>
                <option value="INACTIVE" className="bg-[#0c1324]">Inactive</option>
                <option value="LEAD" className="bg-[#0c1324]">Lead</option>
              </select>

              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-gray-300 focus:outline-none focus:border-blue-500/50"
              >
                <option value="" className="bg-[#0c1324]">All Priorities</option>
                <option value="HIGH" className="bg-[#0c1324]">High</option>
                <option value="MEDIUM" className="bg-[#0c1324]">Medium</option>
                <option value="LOW" className="bg-[#0c1324]">Low</option>
              </select>

              <select
                value={tagFilter}
                onChange={(e) => setTagFilter(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-gray-300 focus:outline-none focus:border-blue-500/50"
              >
                <option value="" className="bg-[#0c1324]">All Tags</option>
                {tags.map((t) => (
                  <option key={t.id} value={t.name} className="bg-[#0c1324]">
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Bulk Controls Panel */}
          {selectedIds.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-between"
            >
              <div className="flex items-center gap-2 text-sm text-blue-400">
                <CheckSquare size={16} />
                <span>{selectedIds.length} profiles selected</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleBulkDelete}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-all"
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            </motion.div>
          )}

          {/* Directory Grid */}
          <div className="bg-[#080e1e]/40 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 bg-white/[0.02] text-xs text-gray-400 uppercase tracking-wider font-semibold">
                    <th className="p-4 w-12 text-center">
                      <input
                        type="checkbox"
                        onChange={handleSelectAll}
                        checked={customers.length > 0 && selectedIds.length === customers.length}
                        className="rounded border-white/10 bg-white/5 text-blue-500 focus:ring-0 focus:ring-offset-0 cursor-pointer"
                      />
                    </th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Company</th>
                    <th className="p-4">Contact</th>
                    <th className="p-4">Status / Priority</th>
                    <th className="p-4">Tags</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-sm">
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-gray-500">
                        <div className="flex items-center justify-center gap-2">
                          <RefreshCw className="animate-spin" size={16} />
                          <span>Loading database records...</span>
                        </div>
                      </td>
                    </tr>
                  ) : customers.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-gray-500">
                        No customer profiles found. Create or import your customer list.
                      </td>
                    </tr>
                  ) : (
                    customers.map((c) => (
                      <tr
                        key={c.id}
                        onClick={() => setActiveCustomerId(c.id)}
                        className={`hover:bg-white/[0.02] cursor-pointer transition-colors ${
                          activeCustomerId === c.id ? 'bg-blue-500/5 border-l-2 border-l-blue-500' : ''
                        }`}
                      >
                        <td className="p-4 text-center" onClick={(e) => e.stopPropagation()}>
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(c.id)}
                            onChange={() => handleSelectRow(c.id)}
                            className="rounded border-white/10 bg-white/5 text-blue-500 focus:ring-0 focus:ring-offset-0 cursor-pointer"
                          />
                        </td>
                        <td className="p-4">
                          <div className="font-semibold text-white">{c.fullName}</div>
                          <div className="text-xs text-gray-500 mt-0.5">{c.type}</div>
                        </td>
                        <td className="p-4 text-gray-300">
                          {c.companyName || '—'}
                        </td>
                        <td className="p-4">
                          <div className="text-gray-300 text-xs">{c.email || '—'}</div>
                          <div className="text-gray-500 text-[11px] mt-0.5">{c.phone || '—'}</div>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-1.5">
                            <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                              c.status === 'ACTIVE' 
                                ? 'bg-green-500/10 border-green-500/20 text-green-400'
                                : 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400'
                            }`}>
                              {c.status}
                            </span>
                            <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                              c.priority === 'HIGH'
                                ? 'bg-red-500/10 border-red-500/20 text-red-400'
                                : c.priority === 'MEDIUM'
                                ? 'bg-blue-500/10 border-blue-500/20 text-blue-400'
                                : 'bg-gray-500/10 border-gray-500/20 text-gray-400'
                            }`}>
                              {c.priority}
                            </span>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex flex-wrap gap-1">
                            {c.tags?.map((t: any) => (
                              <span
                                key={t.tag.id}
                                style={{ backgroundColor: t.tag.color + '15', borderColor: t.tag.color + '30', color: t.tag.color }}
                                className="inline-flex px-1.5 py-0.5 rounded text-[10px] font-medium border"
                              >
                                {t.tag.name}
                              </span>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination controls */}
            <div className="p-4 border-t border-white/5 flex items-center justify-between text-xs text-gray-400">
              <div>
                Showing {customers.length} of {totalRecords} records
              </div>
              <div className="flex items-center gap-2">
                <button
                  disabled={page <= 1}
                  onClick={() => setPage(page - 1)}
                  className="px-2.5 py-1.5 rounded-lg border border-white/10 bg-white/5 text-white disabled:opacity-50 hover:bg-white/10 transition-all"
                >
                  Previous
                </button>
                <span>Page {page} of {totalPages}</span>
                <button
                  disabled={page >= totalPages}
                  onClick={() => setPage(page + 1)}
                  className="px-2.5 py-1.5 rounded-lg border border-white/10 bg-white/5 text-white disabled:opacity-50 hover:bg-white/10 transition-all"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Column: Detail Workspace Pane */}
        <div className="lg:col-span-1">
          <AnimatePresence mode="wait">
            {!activeCustomerId ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-96 border border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center p-6 text-center text-gray-500"
              >
                <Sparkles size={32} className="text-gray-600 mb-2 animate-pulse" />
                <h3 className="font-semibold text-sm text-gray-400">No Profile Selected</h3>
                <p className="text-xs max-w-[200px] mt-1">Select a customer from the workspace directory to view timeline, notes, custom fields, and Twilio dials.</p>
              </motion.div>
            ) : !activeCustomer ? (
              <div className="h-96 bg-[#080e1e]/60 border border-white/5 rounded-2xl flex items-center justify-center text-gray-400">
                <RefreshCw size={20} className="animate-spin" />
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-[#080e1e]/60 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-xl flex flex-col h-[650px] shadow-2xl"
              >
                {/* Header */}
                <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold text-sm">
                      {activeCustomer.firstName[0]}{activeCustomer.lastName[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-white leading-none">{activeCustomer.fullName}</h4>
                      <span className="text-[11px] text-gray-500 mt-1 block">{activeCustomer.companyName || 'No Company'}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveCustomerId(null)}
                    className="p-1 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Micro Tabs */}
                <div className="flex border-b border-white/5 bg-white/[0.01] overflow-x-auto text-[11px] font-semibold text-gray-400 no-scrollbar">
                  {[
                    { key: 'profile', label: 'Profile' },
                    { key: 'notes', label: 'Notes' },
                    { key: 'tasks', label: 'Tasks' },
                    { key: 'timeline', label: 'Timeline' },
                    { key: 'comm', label: 'Twilio' },
                    { key: 'merge', label: 'Merge' }
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key as any)}
                      className={`px-4 py-3 border-b-2 whitespace-nowrap transition-colors ${
                        activeTab === tab.key 
                          ? 'border-blue-500 text-blue-400 bg-blue-500/5' 
                          : 'border-transparent hover:text-white hover:bg-white/[0.02]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab content wrapper */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {activeTab === 'profile' && (
                    <div className="space-y-3.5 text-xs">
                      <div>
                        <span className="text-gray-500 block">Email Address</span>
                        <span className="text-gray-200 font-medium block mt-0.5">{activeCustomer.email || '—'}</span>
                      </div>
                      <div>
                        <span className="text-gray-500 block">Phone Number</span>
                        <span className="text-gray-200 font-medium block mt-0.5">{activeCustomer.phone || '—'}</span>
                      </div>
                      <div>
                        <span className="text-gray-500 block">WhatsApp Number</span>
                        <span className="text-gray-200 font-medium block mt-0.5">{activeCustomer.whatsappNumber || '—'}</span>
                      </div>
                      <div>
                        <span className="text-gray-500 block">Lead Source</span>
                        <span className="text-gray-200 font-medium block mt-0.5">{activeCustomer.leadSource || '—'}</span>
                      </div>
                      <div>
                        <span className="text-gray-500 block">Timezone</span>
                        <span className="text-gray-200 font-medium block mt-0.5">{activeCustomer.timezone || 'UTC'}</span>
                      </div>
                    </div>
                  )}

                  {activeTab === 'notes' && (
                    <div className="space-y-4">
                      {/* Create Note input */}
                      <div className="space-y-2">
                        <textarea
                          placeholder="Type customer updates, follow-ups or pinning logs..."
                          value={noteContent}
                          onChange={(e) => setNoteContent(e.target.value)}
                          rows={3}
                          className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-blue-500/50"
                        />
                        <div className="flex items-center justify-between">
                          <label className="flex items-center gap-1.5 text-xs text-gray-400 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={notePinned}
                              onChange={(e) => setNotePinned(e.target.checked)}
                              className="rounded border-white/10 bg-white/5 text-blue-500"
                            />
                            <Pin size={12} className={notePinned ? 'text-blue-400' : 'text-gray-500'} />
                            Pin Note
                          </label>
                          <button
                            onClick={handleAddNote}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-500 hover:bg-blue-600 text-white"
                          >
                            Add Note
                          </button>
                        </div>
                      </div>

                      {/* Notes list */}
                      <div className="space-y-2">
                        {notesList.map((note) => (
                          <div key={note.id} className="p-3 bg-white/5 border border-white/10 rounded-xl relative group">
                            {note.isPinned && (
                              <Pin size={12} className="absolute top-2 right-2 text-blue-400" />
                            )}
                            <p className="text-xs text-gray-200 pr-4 whitespace-pre-wrap">{note.content}</p>
                            <div className="mt-2 flex items-center justify-between text-[10px] text-gray-500">
                              <span>By {note.user?.name}</span>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => handlePinNote(note.id, !note.isPinned)}
                                  className="hover:text-blue-400"
                                >
                                  {note.isPinned ? 'Unpin' : 'Pin'}
                                </button>
                                <button
                                  onClick={() => handleDeleteNote(note.id)}
                                  className="hover:text-red-400"
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'tasks' && (
                    <div className="space-y-4">
                      {/* Create Task input */}
                      <div className="space-y-2 bg-white/[0.02] border border-white/5 p-3 rounded-xl">
                        <input
                          type="text"
                          placeholder="Task title..."
                          value={newTaskTitle}
                          onChange={(e) => setNewTaskTitle(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
                        />
                        <div className="grid grid-cols-2 gap-2 mt-2">
                          <input
                            type="date"
                            value={newTaskDue}
                            onChange={(e) => setNewTaskDue(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-lg px-2 py-1.5 text-[10px] text-gray-300 focus:outline-none"
                          />
                          <select
                            value={newTaskPriority}
                            onChange={(e) => setNewTaskPriority(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-lg px-2 py-1.5 text-[10px] text-gray-300 focus:outline-none"
                          >
                            <option value="HIGH">High</option>
                            <option value="MEDIUM">Medium</option>
                            <option value="LOW">Low</option>
                          </select>
                        </div>
                        <button
                          onClick={handleAddTask}
                          className="w-full mt-2 py-1.5 rounded-lg text-xs font-semibold bg-blue-500 hover:bg-blue-600 text-white"
                        >
                          Add Task
                        </button>
                      </div>

                      {/* Tasks List */}
                      <div className="space-y-2">
                        {tasksList.map((t) => (
                          <div key={t.id} className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={t.status === 'COMPLETED'}
                                onChange={() => handleToggleTask(t.id, t.status)}
                                className="rounded border-white/10 bg-white/5 text-blue-500 focus:ring-0 focus:ring-offset-0 cursor-pointer"
                              />
                              <div>
                                <p className={`text-xs font-medium ${t.status === 'COMPLETED' ? 'line-through text-gray-500' : 'text-gray-200'}`}>
                                  {t.title}
                                </p>
                                {t.dueDate && (
                                  <div className="flex items-center gap-1 mt-1 text-[9px] text-gray-500">
                                    <Calendar size={10} />
                                    <span>{new Date(t.dueDate).toLocaleDateString()}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                            <span className={`px-2 py-0.5 rounded text-[9px] font-semibold border ${
                              t.priority === 'HIGH' ? 'bg-red-500/10 border-red-500/20 text-red-400' : 'bg-blue-500/10 border-blue-500/20 text-blue-400'
                            }`}>
                              {t.priority}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'timeline' && (
                    <div className="relative border-l border-white/10 pl-4 space-y-4 py-2 ml-2">
                      {timelineList.length === 0 ? (
                        <p className="text-xs text-gray-500 pl-2">No activity events logged yet.</p>
                      ) : (
                        timelineList.map((a) => (
                          <div key={a.id} className="relative text-xs">
                            <span className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-blue-500 border-2 border-[#080e1e]" />
                            <div className="text-gray-300 font-semibold">{a.type.replace(/_/g, ' ')}</div>
                            <div className="text-gray-500 text-[10px] mt-0.5">{a.description}</div>
                            <div className="text-gray-600 text-[9px] mt-1">{new Date(a.createdAt).toLocaleString()}</div>
                          </div>
                        ))
                      )}
                    </div>
                  )}

                  {activeTab === 'comm' && (
                    <div className="space-y-4">
                      <div className="flex border border-white/10 rounded-xl overflow-hidden p-0.5 bg-white/5">
                        {['SMS', 'WHATSAPP', 'VOICE'].map((type) => (
                          <button
                            key={type}
                            onClick={() => setCommType(type as any)}
                            className={`flex-1 py-1.5 text-center text-xs font-semibold rounded-lg transition-colors ${
                              commType === type ? 'bg-blue-500 text-white shadow' : 'text-gray-400 hover:text-white'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>

                      {commType === 'VOICE' ? (
                        <div className="space-y-2">
                          <label className="text-[10px] text-gray-500">Voice Script (Alice voice synthezier TwiML)</label>
                          <textarea
                            value={voiceScript}
                            onChange={(e) => setVoiceScript(e.target.value)}
                            rows={3}
                            className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none"
                          />
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <label className="text-[10px] text-gray-500">Message Content</label>
                          <textarea
                            placeholder="Type outbound text campaign templates or custom message..."
                            value={commBody}
                            onChange={(e) => setCommBody(e.target.value)}
                            rows={3}
                            className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none"
                          />
                        </div>
                      )}

                      <button
                        onClick={handleSendMessage}
                        className="w-full py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl text-xs font-bold transition-all shadow-lg"
                      >
                        {commType === 'VOICE' ? 'Dial Call via Twilio' : 'Send Message'}
                      </button>
                    </div>
                  )}

                  {activeTab === 'merge' && (
                    <div className="space-y-4">
                      <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex gap-2">
                        <ShieldAlert className="text-red-400 shrink-0" size={16} />
                        <div className="text-[11px] text-red-300">
                          Merging will move all Notes, Tasks, Files, and Communication logs to the target customer profile, and then delete this current profile permanently.
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[11px] text-gray-400 block">Target Customer Profile ID</label>
                        <input
                          type="text"
                          placeholder="Paste target profile uuid..."
                          value={mergeTargetId}
                          onChange={(e) => setMergeTargetId(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                        />
                      </div>

                      <button
                        onClick={handleMerge}
                        disabled={!mergeTargetId}
                        className="w-full py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-semibold disabled:opacity-50 transition-colors"
                      >
                        Execute Merge
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* MODALS */}
      {/* 1. Create Customer Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#030712]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0c1324] border border-white/10 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
          >
            <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <h3 className="font-bold text-base text-white">Create New Customer</h3>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1 hover:bg-white/5 rounded-lg text-gray-400"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateCustomer} className="p-6 overflow-y-auto space-y-4 flex-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-medium">First Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-medium">Last Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-medium">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-medium">Phone Number</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-medium">Company Name</label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-medium">WhatsApp Number</label>
                  <input
                    type="text"
                    value={formData.whatsappNumber}
                    onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-gray-400 font-medium">Street Address</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-medium">City</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-medium">State</label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-medium">Country</label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Custom fields schema render */}
              {customFields.length > 0 && (
                <div className="space-y-3 pt-3 border-t border-white/5">
                  <h4 className="text-xs font-semibold text-gray-300">Custom Fields Data</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {customFields.map((cf) => (
                      <div key={cf.id} className="space-y-1">
                        <label className="text-xs text-gray-400">{cf.name}</label>
                        <input
                          type={cf.type === 'NUMBER' ? 'number' : cf.type === 'DATE' ? 'date' : 'text'}
                          value={formData.customFields[cf.id] || ''}
                          onChange={(e) => setFormData({
                            ...formData,
                            customFields: { ...formData.customFields, [cf.id]: e.target.value }
                          })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-white/5 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-sm font-medium border border-white/10 text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-sm font-medium bg-blue-500 hover:bg-blue-600 text-white"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* 2. Import CSV Modal */}
      {isImportModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#030712]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0c1324] border border-white/10 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
          >
            <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <h3 className="font-bold text-base text-white">Import CSV Customer Database</h3>
              <button
                onClick={() => setIsImportModalOpen(false)}
                className="p-1 hover:bg-white/5 rounded-lg text-gray-400"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 flex-1 text-sm">
              <div className="border border-dashed border-white/10 hover:border-white/20 bg-white/5 p-8 rounded-2xl text-center relative cursor-pointer">
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleCsvUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <Upload size={32} className="mx-auto text-gray-500 mb-2" />
                <p className="text-xs text-gray-400">Drag and drop customer CSV file, or click to browse</p>
                {csvFile && <p className="text-blue-400 font-medium text-xs mt-2">{csvFile.name}</p>}
              </div>

              {csvPreview && (
                <div className="space-y-4">
                  <h4 className="font-bold text-xs text-gray-300">Column Mapping Schema</h4>
                  <div className="grid grid-cols-3 gap-3">
                    {['firstName', 'lastName', 'email', 'phone', 'companyName', 'address'].map((field) => (
                      <div key={field} className="space-y-1 text-xs">
                        <span className="text-gray-400 uppercase tracking-tight text-[10px] block">{field}</span>
                        <select
                          value={columnMap[field] ?? ''}
                          onChange={(e) => setColumnMap({ ...columnMap, [field]: parseInt(e.target.value) })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-white focus:outline-none"
                        >
                          <option value="">-- Ignore --</option>
                          {csvPreview.headers.map((h: string, i: number) => (
                            <option key={i} value={i}>{h}</option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>

                  <h4 className="font-bold text-xs text-gray-300 mt-4">Preview Columns Mapping (Max 10 rows)</h4>
                  <div className="overflow-x-auto border border-white/5 rounded-xl">
                    <table className="w-full text-left text-xs text-gray-400 border-collapse">
                      <thead>
                        <tr className="bg-white/5 text-[10px] uppercase font-semibold">
                          <th className="p-2 border-b border-white/5">Row</th>
                          <th className="p-2 border-b border-white/5">Name</th>
                          <th className="p-2 border-b border-white/5">Email</th>
                          <th className="p-2 border-b border-white/5">Valid</th>
                        </tr>
                      </thead>
                      <tbody>
                        {csvPreview.preview.map((row: any) => (
                          <tr key={row.rowNumber} className="hover:bg-white/[0.01]">
                            <td className="p-2 border-b border-white/5">{row.rowNumber}</td>
                            <td className="p-2 border-b border-white/5 text-white">{row.data.firstName} {row.data.lastName}</td>
                            <td className="p-2 border-b border-white/5">{row.data.email || '—'}</td>
                            <td className="p-2 border-b border-white/5">
                              {row.isValid ? (
                                <span className="text-green-400">✓</span>
                              ) : (
                                <span className="text-red-400 font-semibold" title={row.errors.join(', ')}>✕</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {importResult && (
                <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl space-y-2 text-xs">
                  <div className="font-semibold text-blue-400">Import Batch Finished</div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>Total: <span className="font-bold text-white">{importResult.totalRows}</span></div>
                    <div className="text-green-400">Success: <span className="font-bold">{importResult.successRows}</span></div>
                    <div className="text-red-400">Failed: <span className="font-bold">{importResult.failedRows}</span></div>
                  </div>
                  {importResult.successRows > 0 && (
                    <button
                      onClick={() => rollbackImport(importResult.importId)}
                      className="mt-2 flex items-center gap-1.5 px-3 py-1.5 rounded bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-300 font-bold transition-all"
                    >
                      <RefreshCw size={12} />
                      Rollback Batch
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="p-4 border-t border-white/5 flex items-center justify-end gap-3 bg-white/[0.01]">
              <button
                onClick={() => setIsImportModalOpen(false)}
                className="px-4 py-2 rounded-xl text-sm font-medium border border-white/10 text-gray-400 hover:text-white"
              >
                Close
              </button>
              <button
                onClick={executeImport}
                disabled={!csvFile}
                className="px-4 py-2 rounded-xl text-sm font-medium bg-blue-500 hover:bg-blue-600 text-white disabled:opacity-50"
              >
                Execute Import Queue
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* 3. Export Modal */}
      {isExportModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#030712]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0c1324] border border-white/10 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <h3 className="font-bold text-base text-white">Export Customer Database</h3>
              <button onClick={() => setIsExportModalOpen(false)} className="text-gray-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <p className="text-xs text-gray-400">Download your workspace customer profiles containing all addresses, custom field metrics, and status flags.</p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => executeExport('CSV', 'ALL')}
                className="p-4 border border-white/10 hover:border-blue-500/30 bg-white/5 rounded-xl text-left space-y-1 transition-all"
              >
                <div className="font-bold text-xs text-white">CSV format</div>
                <div className="text-[10px] text-gray-500">Excel compatible CSV raw dump</div>
              </button>

              <button
                onClick={() => executeExport('JSON', 'ALL')}
                className="p-4 border border-white/10 hover:border-blue-500/30 bg-white/5 rounded-xl text-left space-y-1 transition-all"
              >
                <div className="font-bold text-xs text-white">JSON format</div>
                <div className="text-[10px] text-gray-500">Full JSON attributes array</div>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
