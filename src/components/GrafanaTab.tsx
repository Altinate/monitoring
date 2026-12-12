import React, { useState } from 'react';
import { SERVICE_CONFIGS } from '../config/services';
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
  const [iframeLoaded, setIframeLoaded] = useState<boolean>(false);

  const dashboards = [
    { id: 'overview', name: 'Global System Overview', description: 'Prometheus Node Exporter & Loki system metrics unified view' },
    { id: 'loki-logs', name: 'Loki Container Logs Explorer', description: 'Log volume rate, error spikes, and container stdout/stderr' },
    { id: 'kuma-sla', name: 'Uptime Kuma Response SLA', description: 'HTTP latency percentile graphs and failure events' },
    { id: 'node-exporter', name: 'Host Hardware & Linux OS', description: 'CPU core breakdown, RAM caches, disk partition usage' },
  ];

  return (
    <div className="flex flex-col gap-3 lg:gap-4">
      
      {/* Grafana Header */}
      <div className="sys-card-outer border border-yellow-100 bg-gradient-to-r from-amber-50/40 via-white to-yellow-50/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="badge-grafana">
                Grafana Enterprise v10.2.2
              </span>
              <span className="text-xs text-slate-500 font-mono">Port :3005</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-6">
              <Activity className="w-7 h-7 text-amber-500" />
              Grafana Dashboard Portal &amp; Provisioning
            </h2>
            <p className="text-sm text-slate-500">Auto-configured datasources with pre-built pastel analytical dashboards</p>
          </div>

          <a 
            href={SERVICE_CONFIGS.grafana.url} 
            target="_blank" 
            rel="noreferrer"
            className="sys-badge-status bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md shadow-amber-500/20 transition-all self-start md:self-auto"
          >
            <span>Open Full Grafana Web App</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Auto-Provisioned Credentials Banner */}
      <div className="glass-card p-4 lg:p-5 bg-slate-900 text-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-4">
          <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Key className="w-5 h-5" />
          </div>
          <div className="flex flex-col gap-1">
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">Grafana Authentication</div>
            <div className="text-sm font-mono text-slate-300">
              Configured via <span className="text-amber-400 font-bold">$GRAFANA_ADMIN_USER</span> and <span className="text-amber-400 font-bold">$GRAFANA_ADMIN_PASSWORD</span> in environment
            </div>
          </div>
        </div>

        <div className="sys-badge-status text-slate-300 bg-slate-800/80 border border-slate-700">
          <Database className="w-3.5 h-3.5 text-emerald-400" />
          <span>Datasources: Prometheus &amp; Loki Auto-Provisioned</span>
        </div>
      </div>

      {/* Dashboard Switcher Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {dashboards.map((d) => (
          <button
            key={d.id}
            onClick={() => setSelectedDashboard(d.id)}
            className={`sys-switcher-card border ${
              selectedDashboard === d.id
                ? 'bg-white border-amber-400 shadow-md shadow-amber-500/10'
                : 'bg-white/60 border-slate-200 hover:bg-white'
            }`}
          >
            <div className="flex items-center justify-between">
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
      <div className="sys-card-outer border border-slate-200/80 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layout className="w-5 h-5 text-amber-500" />
            <h3 className="text-base font-bold text-slate-800">
              Interactive Panel Canvas ({dashboards.find(d => d.id === selectedDashboard)?.name})
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono px-2 py-1 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
              Theme: Pastel Light
            </span>
          </div>
        </div>

        {/* Embedded iframe container with fallback interactive visualization */}
        <div className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50 relative min-h-[460px] flex flex-col items-center justify-center p-6 text-center">
          
          <iframe 
            src={`${SERVICE_CONFIGS.grafana.url}/d-solo/overview?orgId=1&panelId=1&kiosk`}
            className="w-full h-[460px] border-0 rounded-xl"
            onLoad={() => setIframeLoaded(true)}
            onError={() => setIframeLoaded(false)}
            title="Grafana Embedded Panel"
          />

          {!iframeLoaded && (
            <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/90 to-white/95 p-8 flex flex-col items-center justify-center gap-6 text-center pointer-events-none">
              <div className="w-16 h-16 rounded-3xl bg-amber-50 text-amber-500 flex items-center justify-center border border-amber-100 shadow-sm">
                <Sparkles className="w-8 h-8 animate-pulse" />
              </div>

              <div className="flex flex-col gap-2 items-center">
                <h4 className="text-lg font-bold text-slate-800">Grafana Canvas Ready on Port 3005</h4>
                <p className="text-xs text-slate-500 max-w-md">
                  When running <code className="bg-slate-100 px-2 py-1 rounded text-purple-700">docker compose up -d</code>, Grafana will render live panels directly in this iframe with auto-provisioned Prometheus &amp; Loki data streams.
                </p>
              </div>

              <a
                href={SERVICE_CONFIGS.grafana.url}
                target="_blank"
                rel="noreferrer"
                className="pointer-events-auto sys-badge-status bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md shadow-amber-500/20 transition-all"
              >
                <span>Launch Grafana in New Tab</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>{/* end: iframe container */}

      </div>{/* end: sys-card-outer */}

    </div>
  );
};
