import React, { useState } from 'react';
import { 
  BookOpen, 
  Copy, 
  Check, 
  Server, 
  FileCode
} from 'lucide-react';

export const SetupGuideTab: React.FC = () => {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  const commands = [
    {
      id: 'cmd-start',
      title: '1. Start Complete Monitoring Stack (Detached)',
      command: 'docker compose up -d',
      desc: 'Launches Prometheus, Grafana, Loki, Promtail, Uptime Kuma, Node Exporter & Web UI'
    },
    {
      id: 'cmd-ps',
      title: '2. Verify Container Health Status',
      command: 'docker compose ps',
      desc: 'Checks running container states, healthy status, and bound localhost ports'
    },
    {
      id: 'cmd-logs',
      title: '3. Inspect Unified Container Logs',
      command: 'docker compose logs -f --tail=100',
      desc: 'Streams live stdout/stderr from all monitoring infrastructure containers'
    },
    {
      id: 'cmd-down',
      title: '4. Stop & Cleanup Services',
      command: 'docker compose down',
      desc: 'Stops containers gracefully while preserving persistent volume data'
    }
  ];

  const portMappings = [
    { name: 'Unified Luxury Dashboard Web UI', port: '5173', url: 'http://localhost:5173', badge: 'Vite / React' },
    { name: 'Grafana Dashboards', port: '3005', url: 'http://localhost:3005', badge: 'admin / ***REMOVED***' },
    { name: 'Prometheus Metrics Engine', port: '9090', url: 'http://localhost:9090', badge: 'Time-Series DB' },
    { name: 'Loki Log Aggregator', port: '3100', url: 'http://localhost:3100', badge: 'Log Storage' },
    { name: 'Promtail Log Collector', port: '9080', url: 'http://localhost:9080', badge: 'Syslog / Containers' },
    { name: 'Uptime Kuma Status Page', port: '3001', url: 'http://localhost:3001', badge: 'Synthetic Pings' },
    { name: 'Node Exporter Host Collector', port: '9100', url: 'http://localhost:9100', badge: 'Linux Metrics' },
  ];

  return (
    <div className="flex flex-col gap-3 lg:gap-4">
      
      {/* Setup Guide Banner */}
      <div className="sys-card-outer border border-indigo-100 bg-gradient-to-r from-indigo-50/40 via-white to-purple-50/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="sys-badge-status bg-indigo-100 text-indigo-700 border border-indigo-200">
                Docker Compose Stack
              </span>
              <span className="text-xs text-slate-500 font-mono">v3.8 Production Ready</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-6">
              <BookOpen className="w-7 h-7 text-indigo-600" />
              Infrastructure Deployment &amp; Architecture Guide
            </h2>
            <p className="text-sm text-slate-500">One-command orchestration for Grafana, Prometheus, Loki &amp; Uptime Kuma</p>
          </div>
        </div>
      </div>

      {/* Quick Command Execution Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {commands.map((c) => (
          <div key={c.id} className="sys-card-outer flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <h4 className="text-base font-bold text-slate-800">{c.title}</h4>
                <p className="text-xs text-slate-500">{c.desc}</p>
              </div>

              <div className="sys-terminal-block">
                <span>{c.command}</span>
                <button
                  onClick={() => copyToClipboard(c.command, c.id)}
                  className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all flex items-center justify-center"
                  title="Copy command"
                >
                  {copiedCmd === c.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Port Reference Table */}
      <div className="sys-card-outer flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <Server className="w-5 h-5 text-purple-600" />
          <div className="flex flex-col gap-1.5">
            <h3 className="text-lg font-bold text-slate-800">Network Ports Mapping Reference</h3>
            <p className="text-xs text-slate-500">Container exposing ports bound to host localhost</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr>
                <th className="sys-table-header rounded-l-xl">Service</th>
                <th className="sys-table-header">Port</th>
                <th className="sys-table-header">Direct URL</th>
                <th className="sys-table-header rounded-r-xl">Note / Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {portMappings.map((p, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-all">
                  <td className="sys-table-cell font-bold font-sans text-slate-800">{p.name}</td>
                  <td className="sys-table-cell text-purple-700 font-bold">:{p.port}</td>
                  <td className="sys-table-cell">
                    <a href={p.url} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline">
                      {p.url}
                    </a>
                  </td>
                  <td className="sys-table-cell text-slate-500">{p.badge}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Localhost Port Mapping Directory */}
      <div className="sys-card-outer flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <FileCode className="w-5 h-5 text-indigo-600" />
          <h3 className="text-base font-bold text-slate-800">Directory Configuration Structure</h3>
        </div>

        <div className="sys-terminal-block text-slate-300 font-mono text-xs leading-relaxed overflow-x-auto p-5">
          <pre>{`monitoring/
├── docker-compose.yml              # Complete 7-container stack orchestration
├── prometheus/
│   └── prometheus.yml              # Scrape targets & 15s evaluation config
├── loki/
│   └── loki-config.yaml            # TSDB storage schema & 3100 server rules
├── promtail/
│   └── promtail-config.yaml        # Log tailer shipping /var/log & docker containers
├── grafana/
│   └── provisioning/
│       ├── datasources/
│       │   └── datasources.yml     # Auto-connects Prometheus & Loki
│       └── dashboards/
│           └── dashboards.yml      # Auto-loads default overview dashboard
└── src/                            # Luxury Pastel React Unified Observability UI
    ├── components/
    └── index.css                   # Glassmorphism & Pastel design tokens`}</pre>
        </div>
      </div>

    </div>
  );
};
