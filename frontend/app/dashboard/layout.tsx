'use client';
import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Settings, 
  UploadCloud, 
  Layers, 
  LogOut, 
  Bell, 
  Search, 
  User, 
  Menu, 
  X, 
  Sun, 
  Moon, 
  ChevronRight,
  ShieldCheck,
  Users,
  Megaphone,
  MessageSquare,
  CheckSquare
} from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      router.push('/login');
      return;
    }
    const parsedUser = JSON.parse(userStr);
    setUser(parsedUser);
  }, [router]);

  const handleLogout = async () => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/auth/logout`, {
        method: 'POST',
      });
    } catch (e) {
      console.error(e);
    }
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  const breadcrumbs = pathname
    .split('/')
    .filter(Boolean)
    .map((path) => path.charAt(0).toUpperCase() + path.slice(1));

  const navItems = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Customers', href: '/dashboard/customers', icon: Users },
    { name: 'Campaigns', href: '/dashboard/campaigns', icon: Megaphone },
    { name: 'Communication', href: '/dashboard/communications', icon: MessageSquare },
    { name: 'Tasks & Reminders', href: '/dashboard/tasks', icon: CheckSquare },
    { name: 'File Vault', href: '/dashboard/uploads', icon: UploadCloud },
    { name: 'Integrations', href: '/dashboard/integrations', icon: Layers },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#030712] text-white flex">
      {/* Sidebar - Desktop */}
      <aside className={`hidden md:flex flex-col w-64 bg-[#080e1e]/60 backdrop-blur-xl border-r border-white/5 transition-all duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-64 w-0 overflow-hidden'}`}>
        <div className="h-16 flex items-center px-6 border-b border-white/5 gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <svg viewBox="0 0 36 36" className="w-5 h-5 p-0.5" fill="none">
              <circle cx="18" cy="18" r="8" stroke="white" strokeWidth="2" />
              <circle cx="18" cy="18" r="3" fill="white" />
            </svg>
          </div>
          <span className="font-bold text-base tracking-tight">NeuralCX OS</span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1.5">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white border border-transparent'
                }`}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors border border-transparent"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="h-16 border-b border-white/5 bg-[#030712]/50 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white"
            >
              <Menu size={20} />
            </button>

            {/* Breadcrumbs */}
            <div className="hidden sm:flex items-center gap-2 text-sm text-gray-400">
              <span className="hover:text-white cursor-pointer">Console</span>
              {breadcrumbs.map((crumb, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <ChevronRight size={14} className="text-gray-600" />
                  <span className={idx === breadcrumbs.length - 1 ? 'text-white font-medium' : 'hover:text-white cursor-pointer'}>
                    {crumb}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Search Bar */}
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input
                type="text"
                placeholder="Search resources..."
                className="bg-white/5 border border-white/10 rounded-full pl-9 pr-4 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500/50 w-56 transition-all"
              />
            </div>

            {/* Dark Mode */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="p-2 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white relative"
              >
                <Bell size={18} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full" />
              </button>

              <AnimatePresence>
                {notificationsOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setNotificationsOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-80 bg-[#0c1324] border border-white/10 rounded-2xl p-4 shadow-2xl z-50 space-y-3"
                    >
                      <h4 className="text-sm font-semibold border-b border-white/5 pb-2">Notifications</h4>
                      <div className="space-y-2">
                        <div className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-xs text-left">
                          <p className="text-white font-medium">System Update Complete</p>
                          <p className="text-gray-400 mt-1">Foundational credentials system fully loaded.</p>
                        </div>
                        <div className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-xs text-left">
                          <p className="text-white font-medium">New Integration Live</p>
                          <p className="text-gray-400 mt-1">Google Gemini API Connection validated.</p>
                        </div>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 p-1 hover:bg-white/5 rounded-full text-gray-300"
              >
                <div className="w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold text-sm">
                  {user.name?.charAt(0).toUpperCase()}
                </div>
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-56 bg-[#0c1324] border border-white/10 rounded-2xl p-2 shadow-2xl z-50 text-sm"
                    >
                      <div className="px-4 py-3 border-b border-white/5">
                        <p className="font-semibold text-white truncate">{user.name}</p>
                        <p className="text-xs text-gray-400 truncate mt-0.5">{user.email}</p>
                        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] text-blue-400 font-medium mt-2">
                          <ShieldCheck size={10} />
                          {user.role}
                        </div>
                      </div>
                      <div className="p-1.5 space-y-0.5">
                        <Link
                          href="/dashboard/settings"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
                        >
                          <Settings size={16} />
                          Workspace Settings
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors text-left"
                        >
                          <LogOut size={16} />
                          Sign Out
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-grow p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
