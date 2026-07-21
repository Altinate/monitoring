import React, { useState } from 'react';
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
    <div className="space-y-8 md:space-y-10">
      
      {/* Top Prometheus Banner */}
      <div className="glass-card p-6 md:p-8 border border-amber-100 bg-gradient-to-r from-amber-50/40 via-white to-orange-50/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="badge-prometheus font-bold text-xs px-3 py-1 rounded-lg">
                Prometheus v2.48.0
              </span>
              <span className="text-xs text-slate-500 font-mono">Port :9090</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
              <BarChart3 className="w-7 h-7 text-amber-500" />
              PromQL Time-Series Query Engine
            </h2>
            <p className="text-sm text-slate-500 mt-1">Query dimensional metrics, evaluate alert rules, and inspect targets</p>
          </div>

          <a 
            href="http://localhost:9090" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md shadow-amber-500/20 transition-all self-start md:self-auto"
          >
            <span>Open Prometheus Web Console</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* PromQL Console */}
      <div className="glass-card p-6 md:p-8">
        <div className="flex items-center justify-between mb-4">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
            <Terminal className="w-4 h-4 text-amber-500" />
            PromQL Expression Input
          </label>
          <span className="text-xs font-mono text-slate-400">Step: 15s</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <input
              type="text"
              value={promql}
              onChange={(e) => setPromql(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl bg-slate-900 text-amber-300 font-mono text-xs border border-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-inner"
              placeholder="e.g. rate(http_requests_total[5m])"
            />
          </div>
          <button
            onClick={handleRunQuery}
            disabled={isRunning}
            className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 transition-all"
          >
            {isRunning ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
            Execute Query
          </button>
        </div>

        {/* Quick Query Selector Chips */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
          <span className="text-xs text-slate-400 font-semibold whitespace-nowrap">Examples:</span>
          {sampleQueries.map((q, idx) => (
            <button
              key={idx}
              onClick={() => {
                setPromql(q.query);
                setActiveQueryTitle(q.name);
              }}
              className="px-3.5 py-1.5 rounded-xl text-xs bg-slate-100/80 hover:bg-amber-50 hover:text-amber-800 border border-slate-200/80 text-slate-700 font-mono font-medium transition-all whitespace-nowrap"
            >
              {q.name}
            </button>
          ))}
        </div>
      </div>

      {/* Query Result Visualization */}
      <div className="glass-card p-6 md:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              QueryResult Graph: {activeQueryTitle}
            </h3>
            <p className="text-xs font-mono text-slate-400 mt-1">{promql}</p>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 self-start sm:self-auto font-bold">
            Status: 200 OK (7 samples)
          </span>
        </div>

        <div className="h-72 md:h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="time" stroke="#94A3B8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(15, 23, 42, 0.95)', 
                  color: '#F8FAFC',
                  borderRadius: '16px',
                  borderColor: '#334155',
                  fontSize: '12px',
                  padding: '12px 16px'
                }} 
              />
              <Line type="monotone" dataKey="val1" name="Target: Node-01" stroke="#F59E0B" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="val2" name="Target: Node-02" stroke="#6366F1" strokeWidth={2} strokeDasharray="4 4" dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Scrape Targets Section */}
      <div className="glass-card p-6 md:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">Scrape Targets ({targets.length})</h3>
              <p className="text-xs text-slate-500 mt-0.5">Configured Prometheus scraping jobs and endpoint health</p>
            </div>
          </div>

          <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 self-start sm:self-auto">
            100% Target Availability
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200/70 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-3 px-4">State</th>
                <th className="py-3 px-4">Job Name</th>
                <th className="py-3 px-4">Endpoint Instance</th>
                <th className="py-3 px-4">Last Scrape</th>
                <th className="py-3 px-4">Scrape Duration</th>
                <th className="py-3 px-4">Labels</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {targets.map((tgt, i) => (
                <tr key={i} className="hover:bg-slate-50/80 transition-all">
                  <td className="py-3.5 px-4">
                    <span className="flex items-center gap-1.5 text-emerald-600 font-bold">
                      <CheckCircle2 className="w-4 h-4" /> UP
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-800">{tgt.job}</td>
                  <td className="py-3.5 px-4 text-slate-600">{tgt.instance}</td>
                  <td className="py-3.5 px-4 text-slate-500">{tgt.lastScrape}</td>
                  <td className="py-3.5 px-4 text-slate-700">{tgt.scrapeDurationMs} ms</td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1.5">
                      {Object.entries(tgt.labels).map(([k, v], idx) => (
                        <span key={idx} className="bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-md text-[10px] font-medium">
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
