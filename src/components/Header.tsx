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

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'overview',    label: 'Overview',       icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'prometheus',  label: 'Prometheus',      icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'loki',        label: 'Loki Logs',       icon: <Terminal className="w-4 h-4" /> },
    { id: 'kuma',        label: 'Uptime Kuma',     icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'grafana',     label: 'Grafana Hub',     icon: <Activity className="w-4 h-4" /> },
    { id: 'setup',       label: 'Docker & Guide',  icon: <BookOpen className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-50 px-4 sm:px-6 lg:px-8 py-4 backdrop-blur-xl bg-white/85 border-b border-slate-200/60 shadow-xs flex flex-col gap-4">
      <div className="content-shell flex flex-col xl:flex-row xl:items-center justify-between gap-4">

        {/* Brand & Status */}
        <div className="flex items-center gap-4 w-full lg:w-auto justify-between lg:justify-start">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-purple-500 via-pink-400 to-emerald-400 p-0.5 shadow-lg shadow-purple-500/10 shrink-0">
              <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-purple-600 animate-pulse" />
              </div>
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-800 tracking-tight">AURA</h1>
              <p className="text-xs text-slate-500 font-medium">Observability & Stack Control Hub</p>
            </div>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onRefresh}
              className="p-2.5 text-slate-500 hover:text-purple-600 hover:bg-purple-50 focus:ring-2 focus:ring-purple-500 focus:outline-none rounded-xl transition-all border border-slate-200/60"
              title="Refresh Metrics"
              aria-label="Refresh telemetry data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs — wrapper adds scroll-fade hint on mobile */}
        <div className="relative">
          <nav className="flex items-center gap-1.5 overflow-x-auto max-w-full p-1.5 bg-slate-100/80 rounded-2xl border border-slate-200/60" role="tablist">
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
                  className={`sys-nav-tab focus:ring-2 focus:ring-purple-500 focus:outline-none ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-md shadow-slate-200/80 border border-slate-200/80'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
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
          {/* Scroll-shadow hint — only visible on overflow/small screens */}
          <div className="pointer-events-none absolute right-0 top-0 h-full w-10 rounded-r-2xl bg-gradient-to-l from-slate-100/90 to-transparent xl:hidden" />
        </div>

        {/* Right-side indicators */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="sys-badge-status bg-emerald-50 border border-emerald-200/70 text-emerald-700 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 pulse-emerald"></span>
            <span>All Systems 100%</span>
          </div>

          <div className="h-5 w-px bg-slate-200"></div>

          <div className="sys-badge-status text-slate-600 font-mono bg-slate-100/90 border border-slate-200/60">
            {timeStr}
          </div>

          <button
            onClick={onRefresh}
            className="p-2.5 text-slate-500 hover:text-purple-600 hover:bg-purple-50 focus:ring-2 focus:ring-purple-500 focus:outline-none rounded-xl transition-all border border-slate-200/60 bg-white shadow-xs"
            title="Refresh Metrics"
            aria-label="Refresh telemetry data"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Services Quick Launch Bar */}
      <div className="content-shell pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
        <div className="flex items-center gap-2 font-bold text-slate-700">
          <Server className="w-4 h-4 text-purple-600" />
          <span>Quick Launch:</span>
        </div>
        <div className="flex items-center gap-3 overflow-x-auto pb-1">
          {services.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-1.5 transition-all duration-200 hover:opacity-80 hover:shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none rounded-lg ${s.badgeClass}`}
              style={{ padding: '0.45rem 1rem' }}
              title={`Launch ${s.name} (${s.url})`}
            >
              <span>{s.name}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};
