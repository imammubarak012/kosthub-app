import { LayoutDashboard, BedDouble, Users, Wallet, LogOut, Menu, X, Building2, Settings } from 'lucide-react';
import { ActiveTab } from '../types';
import { motion } from 'motion/react';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onLogout: () => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  adminName?: string;
}

export default function Sidebar({ activeTab, setActiveTab, onLogout, isOpen, setIsOpen, adminName }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard' as ActiveTab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'kelola-kamar' as ActiveTab, label: 'Kelola Kamar', icon: BedDouble },
    { id: 'data-penghuni' as ActiveTab, label: 'Data Penghuni', icon: Users },
    { id: 'laporan-keuangan' as ActiveTab, label: 'Laporan Keuangan', icon: Wallet },
    { id: 'pengaturan' as ActiveTab, label: 'Pengaturan', icon: Settings },
  ];

  const displayName = adminName || localStorage.getItem('kost_admin_name') || 'Admin Pemilik Kost';
  
  // Calculate initials
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'AD';

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200 text-slate-850 fixed top-0 left-0 right-0 z-40 shadow-xs">
        <div className="flex items-center gap-2">
          <Building2 className="w-6 h-6 text-emerald-600" />
          <span className="font-bold tracking-tight text-lg text-slate-800">Kost<span className="text-emerald-600">Hub</span></span>
        </div>
        <button
          id="toggle-sidebar-btn"
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-600 focus:outline-none"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Wrapper */}
      <aside
        id="app-sidebar"
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-white border-r border-slate-200 text-slate-800 flex flex-col justify-between transform transition-transform duration-300 ease-in-out lg:translate-x-0 pt-16 lg:pt-0 shadow-sm ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Logo / Desktop Header */}
          <div className="hidden lg:flex items-center gap-3 px-6 py-8 border-b border-slate-100">
            <div className="p-2 bg-emerald-50 border border-emerald-100 rounded-xl">
              <Building2 className="w-6 h-6 text-emerald-600" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-800">Kost<span className="text-emerald-600">Hub</span></span>
          </div>

          {/* User Profile Info */}
          <div className="px-6 py-6 border-b border-slate-100 bg-slate-50">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center font-bold text-white text-xs">
                  {initials}
                </div>
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full animate-pulse" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-sm text-slate-800 truncate" title={displayName}>{displayName}</h3>
                <p className="text-xs text-slate-500">Utama • Online</p>
              </div>
            </div>
          </div>

          {/* Menu Navigation Items */}
          <nav className="px-4 py-6 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  id={`nav-item-${item.id}`}
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsOpen(false); // Close sidebar on mobile select
                  }}
                  className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 relative group cursor-pointer ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-900 border border-emerald-100 font-bold'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                  }`}
                >
                  {/* Active background bar */}
                  {isActive && (
                    <motion.div
                      layoutId="active-indicator"
                      className="absolute left-0 w-1 h-6 bg-emerald-600 rounded-r-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <Icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${isActive ? 'text-emerald-600' : 'text-slate-500 group-hover:text-slate-800'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Logout Button Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50">
          <button
            id="sidebar-logout-btn"
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl text-sm font-medium text-rose-600 hover:text-rose-500 hover:bg-rose-50 border border-transparent hover:border-rose-100 transition-all duration-200 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Keluar Sistem
          </button>
        </div>
      </aside>

      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          id="sidebar-backdrop"
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 z-30 bg-black/60 backdrop-blur-sm"
        />
      )}
    </>
  );
}
