import { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Package,
  Settings,
  LogOut,
  X,
  Bell,
  User,
} from 'lucide-react';
import { useAdmin } from '../contexts/AdminContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Logo } from './Logo';
import { ProductManagement } from './admin/ProductManagement';
import { DashboardStats } from './admin/DashboardStats';
import { SettingsPanel } from './admin/SettingsPanel';

interface AdminDashboardProps {
  onClose: () => void;
}

type Tab = 'dashboard' | 'products' | 'settings';

export function AdminDashboard({ onClose }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { logout } = useAdmin();
  const { language } = useLanguage();

  const handleLogout = () => {
    logout();
    onClose();
  };

  const tabs = [
    {
      id: 'dashboard' as Tab,
      label: language === 'fr' ? 'Dashboard' : 'Dashboard',
      fullLabel: language === 'fr' ? 'Tableau de Bord' : 'Admin Dashboard',
      icon: LayoutDashboard
    },
    {
      id: 'products' as Tab,
      label: language === 'fr' ? 'Gestion Produits' : 'Manage Products',
      fullLabel: language === 'fr' ? 'Gestion des Produits' : 'Product Management',
      icon: Package
    },
    {
      id: 'settings' as Tab,
      label: language === 'fr' ? 'Paramètres' : 'Settings',
      fullLabel: language === 'fr' ? 'Paramètres Généraux' : 'Global Settings',
      icon: Settings
    },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col overflow-hidden">
      {/* TOP HEADER - ADAPTIVE */}
      <header className="h-16 sm:h-20 bg-background/80 backdrop-blur-md border-b border-border sticky top-0 z-30">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between">
          {/* Logo & Branding */}
          <div className="flex items-center gap-3">
            <Logo className="scale-75 sm:scale-90" />
            <div className="h-6 w-px bg-border mx-1" />
            <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase opacity-70">Admin</span>
          </div>

          {/* Desktop Nav Links (Center) */}
          <div className="hidden lg:flex items-center gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all relative ${isActive
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                    }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-purple-500' : ''}`} />
                  <span className="font-semibold text-sm">{tab.fullLabel}</span>
                  {isActive && (
                    <div className="absolute -bottom-[26px] left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-[0_2px_10px_rgba(168,85,247,0.4)]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Profile & Notifications */}
            <div className="flex items-center gap-1 sm:gap-3 bg-secondary/50 p-1 sm:p-1.5 rounded-2xl border border-border">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 px-1.5 sm:px-2 py-1 transition-all active:scale-95"
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-[10px] font-bold shadow-md">
                  <User className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
              </button>
              {isProfileOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsProfileOpen(false)} />
                  <div className="absolute right-12 sm:right-20 mt-12 w-48 bg-background border border-border rounded-xl shadow-2xl p-1 z-20 animate-in fade-in zoom-in-95">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-destructive hover:bg-destructive/10 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-tight">{language === 'fr' ? 'Quitter' : 'Logout'}</span>
                    </button>
                  </div>
                </>
              )}
              <div className="h-4 w-px bg-border" />
              <button
                onClick={onClose}
                className="p-1.5 sm:p-2 rounded-lg bg-foreground text-background hover:scale-105 transition-transform"
              >
                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 overflow-y-auto bg-secondary/5 pb-20 lg:pb-8 custom-scrollbar relative">
        <div className="max-w-7xl mx-auto p-4 sm:p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Section Header */}
          <div className="mb-6 sm:mb-10">
            <h1 className="text-2xl sm:text-4xl font-black tracking-tighter mb-1 uppercase italic">
              {tabs.find(t => t.id === activeTab)?.fullLabel}
            </h1>
            <div className="flex items-center gap-3">
              <div className="h-1 w-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
              <p className="text-[10px] sm:text-xs font-bold text-muted-foreground tracking-[0.3em] uppercase">
                Aura Control Panel
              </p>
            </div>
          </div>

          <div className="relative z-0">
            {activeTab === 'dashboard' && <DashboardStats />}
            {activeTab === 'products' && <ProductManagement />}
            {activeTab === 'settings' && <SettingsPanel />}
          </div>
        </div>
      </main>

      {/* PERSISTENT BOTTOM NAV FOR MOBILE */}
      <footer className="lg:hidden h-16 sm:h-20 bg-background/95 backdrop-blur-xl border-t border-border fixed bottom-0 left-0 right-0 z-[60] flex items-center justify-around px-2 shadow-[0_-8px_30px_rgba(0,0,0,0.12)]">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-1 flex-1 py-1 transition-all relative ${isActive ? 'text-purple-500' : 'text-muted-foreground'
                }`}
            >
              <div className={`p-2 rounded-xl transition-all duration-300 ${isActive ? 'bg-purple-100 text-purple-600' : ''}`}>
                <Icon className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform ${isActive ? 'scale-110' : 'scale-100'}`} />
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-widest transition-opacity ${isActive ? 'opacity-100' : 'opacity-60'}`}>
                {tab.label}
              </span>
              {isActive && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-purple-500 rounded-full animate-in fade-in slide-in-from-top-1" />
              )}
            </button>
          );
        })}
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(139, 92, 246, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(139, 92, 246, 0.2);
        }
      `}</style>
    </div>
  );
}
