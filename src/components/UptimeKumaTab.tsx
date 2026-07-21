import React, { useState } from 'react';
import type { KumaMonitor } from '../types/monitoring';
import { 
  ShieldCheck, 
  ExternalLink, 
  CheckCircle2, 
  Globe, 
  RefreshCw
} from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, YAxis } from 'recharts';

export const UptimeKumaTab: React.FC = () => {
  const [monitors, setMonitors] = useState<KumaMonitor[]>([
    {
      id: '1',
      name: 'Prometheus Server API',
      target: 'http://localhost:9090/-/healthy',
      type: 'HTTP',
      status: 'UP',
      pingMs: 14,
      uptime24h: 100,
      history: [15, 14, 16, 13, 14, 18, 14, 15, 12, 14, 15, 14, 13, 16, 14]
    },
    {
      id: '2',
      name: 'Grafana Web Interface',
      target: 'http://localhost:3000/api/health',
      type: 'HTTP',
      status: 'UP',
      pingMs: 22,
      uptime24h: 99.98,
      history: [25, 22, 24, 21, 23, 22, 28, 22, 21, 24, 22, 23, 21, 22, 22]
    },
    {
      id: '3',
      name: 'Loki Ingestion Engine',
      target: 'http://localhost:3100/ready',
      type: 'HTTP',
      status: 'UP',
      pingMs: 9,
      uptime24h: 100,
      history: [10, 9, 8, 11, 9, 10, 9, 8, 9, 10, 9, 9, 8, 10, 9]
    },
    {
      id: '4',
      name: 'Uptime Kuma Status Node',
      target: 'http://localhost:3001',
      type: 'HTTP',
      status: 'UP',
      pingMs: 6,
      uptime24h: 100,
      certDaysRemaining: 84,
      history: [7, 6, 6, 8, 6, 7, 6, 6, 5, 7, 6, 6, 6, 7, 6]
    },
    {
      id: '5',
      name: 'Node Exporter Metrics',
      target: 'http://localhost:9100/metrics',
      type: 'HTTP',
      status: 'UP',
      pingMs: 11,
      uptime24h: 100,
      history: [12, 11, 13, 11, 10, 12, 11, 14, 11, 11, 12, 11, 10, 11, 11]
    }
  ]);

  const refreshPings = () => {
    setMonitors(prev => prev.map(m => {
      const delta = (Math.random() * 4 - 2);
      const newPing = Math.max(4, Math.round(m.pingMs + delta));
      return {
        ...m,
        pingMs: newPing,
        history: [...m.history.slice(1), newPing]
      };
    }));
  };

  return (
    <div className="space-y-8 md:space-y-10">
      
      {/* Top Banner */}
      <div className="glass-card p-6 md:p-8 border border-emerald-100 bg-gradient-to-r from-emerald-50/40 via-white to-teal-50/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="badge-kuma font-bold text-xs px-3 py-1 rounded-lg">
                Uptime Kuma v1.23.11
              </span>
              <span className="text-xs text-slate-500 font-mono">Port :3001</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
              <ShieldCheck className="w-7 h-7 text-emerald-600" />
              Synthetic Heartbeat &amp; Uptime Monitors
            </h2>
            <p className="text-sm text-slate-500 mt-1">Continuous ping checks, HTTP status validation, and SSL expiration alerts</p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <button
              onClick={refreshPings}
              className="p-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs transition-all flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4 text-emerald-600" />
              <span>Ping All</span>
            </button>

            <a 
              href="http://localhost:3001" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all"
            >
              <span>Launch Uptime Kuma UI</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* SLA Metric Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 md:p-7 border-l-4 border-l-emerald-500">
          <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Overall Stack Uptime</div>
          <div className="text-3xl md:text-4xl font-black text-slate-900 font-mono mt-2">99.996%</div>
          <div className="text-xs text-emerald-600 font-bold mt-1.5">0 downtime incidents reported</div>
        </div>

        <div className="glass-card p-6 md:p-7 border-l-4 border-l-indigo-500">
          <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Average Ping Latency</div>
          <div className="text-3xl md:text-4xl font-black text-slate-900 font-mono mt-2">12.4 ms</div>
          <div className="text-xs text-indigo-600 font-bold mt-1.5">Fast internal network response</div>
        </div>

        <div className="glass-card p-6 md:p-7 border-l-4 border-l-purple-500">
          <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Monitored Service Endpoints</div>
          <div className="text-3xl md:text-4xl font-black text-slate-900 font-mono mt-2">5 / 5 Active</div>
          <div className="text-xs text-purple-600 font-bold mt-1.5">All heartbeats returning 200 OK</div>
        </div>
      </div>

      {/* Monitors List */}
      <div className="space-y-5">
        {monitors.map((mon) => (
          <div 
            key={mon.id}
            className="glass-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-emerald-200 transition-all"
          >
            {/* Target Info */}
            <div className="flex items-center gap-4 min-w-[260px]">
              <div className="p-3.5 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 shadow-xs">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <h4 className="text-base font-bold text-slate-800">{mon.name}</h4>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                    {mon.type}
                  </span>
                </div>
                <div className="text-xs font-mono text-slate-400 mt-1">{mon.target}</div>
              </div>
            </div>

            {/* Sparkline chart */}
            <div className="w-full md:w-56 h-12">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mon.history.map((val, idx) => ({ idx, val }))}>
                  <YAxis domain={['dataMin - 2', 'dataMax + 2']} hide />
                  <Line type="monotone" dataKey="val" stroke="#10B981" strokeWidth={2.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
              <div className="text-[10px] text-center text-slate-400 font-mono mt-1">Last 15 checks latency</div>
            </div>

            {/* Latency & Uptime % */}
            <div className="flex items-center gap-8 justify-between md:justify-end">
              <div>
                <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Latency</div>
                <div className="text-base font-bold font-mono text-slate-800 mt-0.5">{mon.pingMs} ms</div>
              </div>

              <div>
                <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">24h Uptime</div>
                <div className="text-base font-bold font-mono text-emerald-600 mt-0.5">{mon.uptime24h}%</div>
              </div>

              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>UP</span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
