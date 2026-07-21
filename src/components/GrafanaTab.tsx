import React, { useState } from 'react';
import { 
  Activity, 
  ExternalLink, 
  Layout, 
  Database, 
  Key, 
  CheckCircle2, 
  Sparkles
} from 'lucide-react';

export const GrafanaTab: React.FC = () => {
  const [selectedDashboard, setSelectedDashboard] = useState<string>('overview');

  const dashboards = [
    { id: 'overview', name: 'Global System Overview', description: 'Prometheus Node Exporter & Loki system metrics unified view' },
    { id: 'loki-logs', name: 'Loki Container Logs Explorer', description: 'Log volume rate, error spikes, and container stdout/stderr' },
    { id: 'kuma-sla', name: 'Uptime Kuma Response SLA', description: 'HTTP latency percentile graphs and failure events' },
    { id: 'node-exporter', name: 'Host Hardware & Linux OS', description: 'CPU core breakdown, RAM caches, disk partition usage' },
  ];

  return (
    <div className="space-y-8 md:space-y-10">
      
      {/* Grafana Header */}
      <div className="glass-card p-6 md:p-8 border border-yellow-100 bg-gradient-to-r from-amber-50/40 via-white to-yellow-50/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="badge-grafana font-bold text-xs px-3 py-1 rounded-lg">
                Grafana Enterprise v10.2.2
              </span>
              <span className="text-xs text-slate-500 font-mono">Port :3005</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
              <Activity className="w-7 h-7 text-amber-500" />
              Grafana Dashboard Portal &amp; Provisioning
            </h2>
            <p className="text-sm text-slate-500 mt-1">Auto-configured datasources with pre-built pastel analytical dashboards</p>
          </div>

          <a 
            href="http://localhost:3005" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md shadow-amber-500/20 transition-all self-start md:self-auto"
          >
            <span>Open Full Grafana Web App</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Auto-Provisioned Credentials Banner */}
      <div className="glass-card p-5 md:p-6 bg-slate-900 text-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-5 border border-slate-800">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Key className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">Default Grafana Login Credentials</div>
            <div className="text-sm font-mono text-slate-300 mt-1">
              Username: <span className="text-white font-bold">admin</span> | Password: <span className="text-white font-bold">***REMOVED***</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 text-xs font-mono text-slate-300 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700">
          <Database className="w-4 h-4 text-emerald-400" />
          <span>Datasources: Prometheus &amp; Loki Auto-Provisioned</span>
        </div>
      </div>

      {/* Dashboard Switcher Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {dashboards.map((d) => (
          <button
            key={d.id}
            onClick={() => setSelectedDashboard(d.id)}
            className={`p-5 rounded-2xl border text-left transition-all ${
              selectedDashboard === d.id
                ? 'bg-white border-amber-400 shadow-md shadow-amber-500/10'
                : 'bg-white/60 border-slate-200 hover:bg-white'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className={`text-xs font-bold ${selectedDashboard === d.id ? 'text-amber-600' : 'text-slate-800'}`}>
                {d.name}
              </span>
              {selectedDashboard === d.id && <CheckCircle2 className="w-4 h-4 text-amber-500" />}
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">{d.description}</p>
          </button>
        ))}
      </div>

      {/* Dashboard Embedded Preview Frame */}
      <div className="glass-card p-6 border border-slate-200/80">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Layout className="w-5 h-5 text-amber-500" />
            <h3 className="text-base font-bold text-slate-800">
              Interactive Panel Canvas ({dashboards.find(d => d.id === selectedDashboard)?.name})
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
              Theme: Pastel Light
            </span>
          </div>
        </div>

        {/* Embedded iframe container with fallback interactive visualization */}
        <div className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50 relative min-h-[460px] flex flex-col items-center justify-center p-6 text-center">
          
          <iframe 
            src={`http://localhost:3005/d-solo/overview?orgId=1&panelId=1&kiosk`}
            className="w-full h-[460px] border-0 rounded-xl"
            onError={() => {}}
            title="Grafana Embedded Panel"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/90 to-white/95 p-8 flex flex-col items-center justify-center gap-4 text-center pointer-events-none">
            <div className="w-16 h-16 rounded-3xl bg-amber-50 text-amber-500 flex items-center justify-center border border-amber-100 shadow-sm">
              <Sparkles className="w-8 h-8 animate-pulse" />
            </div>

            <div>
              <h4 className="text-lg font-bold text-slate-800">Grafana Canvas Ready on Port 3005</h4>
              <p className="text-xs text-slate-500 max-w-md mt-1">
                When running <code className="bg-slate-100 px-1.5 py-0.5 rounded text-purple-700">docker compose up -d</code>, Grafana will render live panels directly in this iframe with auto-provisioned Prometheus &amp; Loki data streams.
              </p>
            </div>

            <a
              href="http://localhost:3005"
              target="_blank"
              rel="noreferrer"
              className="pointer-events-auto px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md shadow-amber-500/20 transition-all flex items-center gap-2"
            >
              <span>Launch Grafana in New Tab</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

        </div>
      </div>

    </div>
  );
};
