import React, { useState, useEffect } from 'react';
import type { TabType, ServiceStatus } from '../types/monitoring';
import { 
  Activity, 
  BarChart3, 
  Terminal, 
  ShieldCheck, 
  LayoutDashboard, 
  ExternalLink, 
  BookOpen, 
  Sparkles,
  Server,
  RefreshCw
} from 'lucide-react';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  services: ServiceStatus[];
  onRefresh: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  services,
  onRefresh
}) => {
  const [timeStr, setTimeStr] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      setTimeStr(d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const tabs: { id: TabType; label: string; icon: React.ReactNode; color: string }[] = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" />, color: 'from-violet-500 to-indigo-500' },
    { id: 'prometheus', label: 'Prometheus', icon: <BarChart3 className="w-4 h-4" />, color: 'from-amber-500 to-orange-500' },
    { id: 'loki', label: 'Loki Logs', icon: <Terminal className="w-4 h-4" />, color: 'from-purple-500 to-pink-500' },
    { id: 'kuma', label: 'Uptime Kuma', icon: <ShieldCheck className="w-4 h-4" />, color: 'from-emerald-500 to-teal-500' },
    { id: 'grafana', label: 'Grafana Hub', icon: <Activity className="w-4 h-4" />, color: 'from-yellow-500 to-amber-600' },
    { id: 'setup', label: 'Docker & Guide', icon: <BookOpen className="w-4 h-4" />, color: 'from-blue-500 to-indigo-500' },
  ];

  return (
    <header className="sticky top-0 z-50 px-6 sm:px-10 lg:px-16 py-5 backdrop-blur-xl bg-white/85 border-b border-slate-200/60 shadow-xs">
      <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
        
        {/* Brand & Status */}
        <div className="flex items-center gap-5 w-full lg:w-auto justify-between lg:justify-start">
          <div className="flex items-center gap-4">
            <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-purple-500 via-pink-400 to-emerald-400 p-0.5 shadow-lg shadow-purple-500/10 shrink-0">
              <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-purple-600 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">AURA</h1>
                <span className="text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full bg-purple-100/90 text-purple-700 border border-purple-200/90">
                  Pastel Luxury
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium mt-1">Observability &amp; Stack Control Hub</p>
            </div>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button 
              onClick={onRefresh}
              className="p-3 text-slate-500 hover:text-purple-600 hover:bg-purple-50 focus:ring-2 focus:ring-purple-500 focus:outline-none rounded-2xl transition-all border border-slate-200/60"
              title="Refresh Metrics"
              aria-label="Refresh telemetry data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-2 overflow-x-auto max-w-full p-2 bg-slate-100/80 rounded-2xl border border-slate-200/60" role="tablist">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${tab.id}`}
                id={`tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-xl text-xs font-bold transition-all duration-200 whitespace-nowrap focus:ring-2 focus:ring-purple-500 focus:outline-none ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-md shadow-slate-200/80 border border-slate-200/80 scale-[1.02]'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60 hover:scale-[1.01]'
                }`}
              >
                <span className={isActive ? 'text-purple-600' : 'text-slate-400'}>
                  {tab.icon}
                </span>
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Quick External Service Launchers */}
        <div className="hidden lg:flex items-center gap-5">
          <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200/70 text-emerald-700 text-xs font-bold shadow-xs">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 pulse-emerald"></span>
            <span>All Systems 100%</span>
          </div>

          <div className="h-6 w-px bg-slate-200"></div>

          <div className="flex items-center gap-2 text-slate-600 text-xs font-mono bg-slate-100/90 px-4 py-2.5 rounded-xl border border-slate-200/60">
            {timeStr}
          </div>

          <button 
            onClick={onRefresh}
            className="p-3 text-slate-500 hover:text-purple-600 hover:bg-purple-50 focus:ring-2 focus:ring-purple-500 focus:outline-none rounded-2xl transition-all border border-slate-200/60 bg-white shadow-xs"
            title="Refresh Metrics"
            aria-label="Refresh telemetry data"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Services Port & Domain Quick Access Bar */}
      <div className="max-w-[1440px] mx-auto mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
        <div className="flex items-center gap-2.5 font-bold text-slate-700">
          <Server className="w-4 h-4 text-purple-600" />
          <span>Quick Launch Endpoints:</span>
        </div>
        <div className="flex items-center gap-3.5 overflow-x-auto pb-1">
          {services.map((s) => {
            const displayUrl = s.url.replace(/^https?:\/\//, '');
            return (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 hover:scale-[1.03] hover:shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none ${s.badgeClass}`}
                title={`Launch ${s.name} (${s.url})`}
              >
                <span>{s.name}</span>
                <span className="font-mono text-[10px] opacity-75">({displayUrl})</span>
                <ExternalLink className="w-3 h-3 ml-0.5 opacity-60" />
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
};
