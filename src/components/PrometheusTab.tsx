import React, { useState } from 'react';
import { SERVICE_CONFIGS } from '../config/services';
import { TOOLTIP_STYLE_DARK } from '../utils/chartTheme';
import type { PrometheusTarget } from '../types/monitoring';
import { 
  BarChart3, 
  Play, 
  ExternalLink, 
  CheckCircle2, 
  Terminal,
  Layers,
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export const PrometheusTab: React.FC = () => {
  const [promql, setPromql] = useState<string>('rate(node_cpu_seconds_total{mode!="idle"}[5m]) * 100');
  const [activeQueryTitle, setActiveQueryTitle] = useState<string>('Node CPU Utilization Rate');
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const sampleQueries = [
    { name: 'CPU Utilization Rate', query: 'rate(node_cpu_seconds_total{mode!="idle"}[5m]) * 100' },
    { name: 'Available Memory (GB)', query: 'node_memory_MemAvailable_bytes / 1024 / 1024 / 1024' },
    { name: 'Network Inbound Traffic', query: 'rate(node_network_receive_bytes_total[1m])' },
    { name: 'Disk Write IOPS', query: 'rate(node_disk_writes_completed_total[5m])' },
    { name: 'HTTP 200 Success Rate', query: 'sum(rate(http_requests_total{status=~"2.."}[5m]))' },
  ];

  const chartData = [
    { time: '14:35', val1: 18.2, val2: 24.1 },
    { time: '14:36', val1: 22.4, val2: 28.5 },
    { time: '14:37', val1: 19.8, val2: 22.0 },
    { time: '14:38', val1: 25.1, val2: 31.2 },
    { time: '14:39', val1: 30.4, val2: 29.8 },
    { time: '14:40', val1: 24.0, val2: 25.4 },
    { time: '14:41', val1: 21.3, val2: 23.9 },
  ];

  const targets: PrometheusTarget[] = [
    { job: 'prometheus', instance: 'localhost:9090', health: 'up', lastScrape: '2s ago', scrapeDurationMs: 4.8, labels: { env: 'production', cluster: 'local' } },
    { job: 'node-exporter', instance: 'node-exporter:9100', health: 'up', lastScrape: '5s ago', scrapeDurationMs: 12.1, labels: { env: 'production', role: 'metrics' } },
    { job: 'loki', instance: 'loki:3100', health: 'up', lastScrape: '8s ago', scrapeDurationMs: 8.4, labels: { service: 'logging' } },
    { job: 'promtail', instance: 'promtail:9080', health: 'up', lastScrape: '3s ago', scrapeDurationMs: 6.2, labels: { service: 'log-collector' } },
    { job: 'grafana', instance: 'grafana:3000', health: 'up', lastScrape: '10s ago', scrapeDurationMs: 15.3, labels: { service: 'dashboards' } },
  ];

  const handleRunQuery = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
    }, 400);
  };

  return (
    <div className="flex flex-col gap-3 lg:gap-4">
      
      {/* Prometheus Tab Banner */}
      <div className="sys-card-outer border border-amber-100 bg-gradient-to-r from-amber-50/40 via-white to-orange-50/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="badge-prometheus">
                Prometheus v2.48.0
              </span>
              <span className="text-xs text-slate-500 font-mono">Port :9090</span>
            </div>
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
              <BarChart3 className="w-7 h-7 text-amber-500" />
              PromQL Time-Series Query Engine
            </h2>
            <p className="text-sm text-slate-500">Query dimensional metrics, evaluate alert rules, and inspect targets</p>
          </div>

          <a 
            href={SERVICE_CONFIGS.prometheus.url} 
            target="_blank" 
            rel="noreferrer"
            className="sys-badge-status bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md shadow-amber-500/20 transition-all self-start md:self-auto"
          >
            <span>Open Prometheus Web Console</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* PromQL Query Input Card */}
      <div className="sys-card-outer flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
            <Terminal className="w-4 h-4 text-amber-500" />
            PromQL Expression Input
          </label>
          <span className="text-xs font-mono text-slate-400">Step: 15s</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-stretch">
          <div className="relative flex-1">
            <input
              type="text"
              value={promql}
              onChange={(e) => setPromql(e.target.value)}
              className="sys-input-dark w-full font-mono text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-inner"
              placeholder="e.g. rate(http_requests_total[5m])"
            />
          </div>
          <button
            onClick={handleRunQuery}
            disabled={isRunning}
            className="sys-badge-status bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 transition-all"
          >
            {isRunning ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            Execute Query
          </button>
        </div>

        {/* Quick Query Selector Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1.5">
          <span className="text-xs text-slate-400 font-semibold whitespace-nowrap">Examples:</span>
          {sampleQueries.map((q, idx) => (
            <button
              key={idx}
              onClick={() => {
                setPromql(q.query);
                setActiveQueryTitle(q.name);
              }}
              className="sys-btn-secondary bg-slate-100/80 hover:bg-amber-50 hover:text-amber-800 border border-slate-200/80 text-slate-700 font-mono font-medium"
            >
              {q.name}
            </button>
          ))}
        </div>
      </div>

      {/* Query Result Visualization */}
      <div className="sys-card-outer flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              QueryResult Graph: {activeQueryTitle}
            </h3>
            <p className="text-xs font-mono text-slate-400">{promql}</p>
          </div>
          <span className="sys-badge-operational text-emerald-700 bg-emerald-50 border border-emerald-200 self-start sm:self-auto flex items-center gap-1.5 font-bold">
            Status: 200 OK (7 samples)
          </span>
        </div>

        <div className="h-72 md:h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="time" stroke="#94A3B8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE_DARK} />
              <Line type="monotone" dataKey="val1" name="Target: Node-01" stroke="#F59E0B" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="val2" name="Target: Node-02" stroke="#6366F1" strokeWidth={2} strokeDasharray="4 4" dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Scrape Targets Section */}
      <div className="sys-card-outer flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 border border-amber-200">
              <Layers className="w-5 h-5" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-bold text-slate-800">Scrape Targets ({targets.length})</h3>
              <p className="text-xs text-slate-500">Configured Prometheus scraping jobs and endpoint health</p>
            </div>
          </div>

          <span className="sys-badge-operational text-emerald-700 bg-emerald-50 border border-emerald-200 self-start sm:self-auto">
            100% Target Availability
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr>
                <th className="sys-table-header rounded-l-xl">State</th>
                <th className="sys-table-header">Job Name</th>
                <th className="sys-table-header">Endpoint Instance</th>
                <th className="sys-table-header">Last Scrape</th>
                <th className="sys-table-header">Scrape Duration</th>
                <th className="sys-table-header rounded-r-xl">Labels</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {targets.map((tgt, i) => (
                <tr key={i} className="hover:bg-slate-50/80 transition-all">
                  <td className="sys-table-cell">
                    <span className="flex items-center gap-1.5 text-emerald-600 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> UP
                    </span>
                  </td>
                  <td className="sys-table-cell font-bold text-slate-800">{tgt.job}</td>
                  <td className="sys-table-cell text-slate-600">{tgt.instance}</td>
                  <td className="sys-table-cell text-slate-500">{tgt.lastScrape}</td>
                  <td className="sys-table-cell text-slate-700">{tgt.scrapeDurationMs} ms</td>
                  <td className="sys-table-cell">
                    <div className="flex flex-wrap gap-1.5">
                      {Object.entries(tgt.labels).map(([k, v], idx) => (
                        <span key={idx} className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[10px] font-medium border border-slate-200/40">
                          {k}="{v}"
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
