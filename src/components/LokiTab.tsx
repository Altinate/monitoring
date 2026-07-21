import React, { useState, useEffect, useRef } from 'react';
import type { LogEntry } from '../types/monitoring';
import { 
  Terminal, 
  Play, 
  Pause, 
  Search, 
  Trash2, 
  ExternalLink
} from 'lucide-react';

export const LokiTab: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isLive, setIsLive] = useState<boolean>(true);
  const [filterLevel, setFilterLevel] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const logContainerRef = useRef<HTMLDivElement>(null);

  const initialLogs: LogEntry[] = [
    {
      id: '1',
      timestamp: new Date(Date.now() - 10000).toISOString(),
      level: 'INFO',
      service: 'promtail',
      message: 'Seeked /var/log/syslog to end of file',
      labels: { job: 'varlogs', container: 'promtail' }
    },
    {
      id: '2',
      timestamp: new Date(Date.now() - 8000).toISOString(),
      level: 'INFO',
      service: 'loki',
      message: 'Ingester loaded index v13 with 142 series',
      labels: { app: 'loki', cluster: 'main' }
    },
    {
      id: '3',
      timestamp: new Date(Date.now() - 6000).toISOString(),
      level: 'WARN',
      service: 'prometheus',
      message: 'Scrape target uptime-kuma:3001 response took > 150ms',
      labels: { job: 'uptime-kuma', alert: 'HighLatency' }
    },
    {
      id: '4',
      timestamp: new Date(Date.now() - 4000).toISOString(),
      level: 'INFO',
      service: 'uptime-kuma',
      message: 'Monitor [API Gateway] Ping 14ms (200 OK)',
      labels: { type: 'http', monitor_id: '1' }
    },
    {
      id: '5',
      timestamp: new Date(Date.now() - 2000).toISOString(),
      level: 'DEBUG',
      service: 'grafana',
      message: 'Updated dashboard cache for orgId=1 default dashboard',
      labels: { user: 'admin', panel: 'overview' }
    }
  ];

  useEffect(() => {
    setLogs(initialLogs);
  }, []);

  // Simulate incoming live logs when `isLive` is true
  useEffect(() => {
    if (!isLive) return;

    const services = ['prometheus', 'loki', 'promtail', 'uptime-kuma', 'grafana', 'node-exporter'];
    const messages = [
      { level: 'INFO', msg: 'Scrape job executed successfully in 8ms' },
      { level: 'INFO', msg: 'Pushing batch of 34 log streams to Loki endpoint' },
      { level: 'DEBUG', msg: 'Garbage collection finished, reclaimed 14MB' },
      { level: 'WARN', msg: 'Memory usage threshold 75% reached on node-exporter' },
      { level: 'INFO', msg: 'HTTP GET /api/v1/query 200 OK (duration: 3.2ms)' },
      { level: 'ERROR', msg: 'Connection timeout connecting to mock backup target' },
    ];

    const interval = setInterval(() => {
      const randomService = services[Math.floor(Math.random() * services.length)];
      const randomMsgObj = messages[Math.floor(Math.random() * messages.length)];
      
      const newEntry: LogEntry = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toISOString(),
        level: randomMsgObj.level as any,
        service: randomService,
        message: randomMsgObj.msg,
        labels: { container: randomService, env: 'production' }
      };

      setLogs((prev) => [...prev.slice(-100), newEntry]);
    }, 2500);

    return () => clearInterval(interval);
  }, [isLive]);

  // Scroll to bottom on log change if live
  useEffect(() => {
    if (isLive && logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs, isLive]);

  const filteredLogs = logs.filter((log) => {
    if (filterLevel !== 'ALL' && log.level !== filterLevel) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return (
        log.message.toLowerCase().includes(q) ||
        log.service.toLowerCase().includes(q) ||
        log.level.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const getLevelBadgeClass = (level: string) => {
    switch (level) {
      case 'ERROR': return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      case 'WARN': return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'INFO': return 'bg-sky-500/20 text-sky-300 border-sky-500/40';
      case 'DEBUG': return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      default: return 'bg-slate-700 text-slate-300';
    }
  };

  return (
    <div className="space-y-8 md:space-y-10">
      
      {/* Loki Header */}
      <div className="glass-card p-6 md:p-8 border border-purple-100 bg-gradient-to-r from-purple-50/40 via-white to-pink-50/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="badge-loki font-bold text-xs px-3 py-1 rounded-lg">
                Grafana Loki v2.9.2
              </span>
              <span className="text-xs text-slate-500 font-mono">Port :3100</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
              <Terminal className="w-7 h-7 text-purple-600" />
              Loki Log Aggregation &amp; LogQL Console
            </h2>
            <p className="text-sm text-slate-500 mt-1">Real-time log streaming collected via Promtail log shipping agent</p>
          </div>

          <a 
            href="http://localhost:3100" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-600/20 transition-all self-start md:self-auto"
          >
            <span>Open Loki Direct API</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Log Streaming Controls */}
      <div className="glass-card p-5 md:p-6 flex flex-col md:flex-row items-center justify-between gap-5">
        
        {/* Search Bar */}
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter logs by keyword or regex..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 text-xs border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Level Badges */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
          {['ALL', 'INFO', 'WARN', 'ERROR', 'DEBUG'].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setFilterLevel(lvl)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                filterLevel === lvl
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        {/* Live Stream Toggle & Clear */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          <button
            onClick={() => setIsLive(!isLive)}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
              isLive 
                ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/20' 
                : 'bg-slate-200 text-slate-700'
            }`}
          >
            {isLive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isLive ? 'Live Streaming' : 'Paused'}
          </button>

          <button
            onClick={() => setLogs([])}
            className="p-2 rounded-xl border border-slate-200 hover:bg-rose-50 hover:text-rose-600 text-slate-500 transition-all"
            title="Clear Log Console"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Terminal View */}
      <div className="rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl overflow-hidden">
        
        {/* Terminal Header */}
        <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
            </div>
            <span className="font-mono text-slate-400 ml-2">promtail -&gt; loki:3100 stream</span>
          </div>

          <div className="flex items-center gap-3 text-slate-400 font-mono text-[11px]">
            <span>Showing {filteredLogs.length} entries</span>
            {isLive && (
              <span className="flex items-center gap-1 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-emerald"></span> TAIL
              </span>
            )}
          </div>
        </div>

        {/* Logs Scroll Window */}
        <div 
          ref={logContainerRef}
          className="p-4 h-[420px] overflow-y-auto font-mono text-xs space-y-2 leading-relaxed"
        >
          {filteredLogs.length === 0 ? (
            <div className="h-full flex items-center justify-center text-slate-600">
              No logs matching current filter parameters
            </div>
          ) : (
            filteredLogs.map((log) => (
              <div 
                key={log.id} 
                className="flex flex-col sm:flex-row sm:items-start gap-2 hover:bg-slate-900/60 p-1.5 rounded transition-colors border-l-2 border-transparent hover:border-purple-500"
              >
                <span className="text-slate-500 text-[11px] whitespace-nowrap">
                  {new Date(log.timestamp).toLocaleTimeString()}
                </span>
                
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getLevelBadgeClass(log.level)}`}>
                  {log.level}
                </span>

                <span className="text-purple-300 font-semibold whitespace-nowrap">
                  [{log.service}]
                </span>

                <span className="text-slate-200 flex-1 break-all">
                  {log.message}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
};
