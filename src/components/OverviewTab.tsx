import React from 'react';
import type { ServiceStatus, SystemMetricPoint } from '../types/monitoring';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import { 
  Cpu, 
  HardDrive, 
  Activity, 
  Zap, 
  ArrowUpRight, 
  ArrowDownRight, 
  CheckCircle2, 
  AlertTriangle, 
  ExternalLink, 
  Clock, 
  Server, 
  Radio
} from 'lucide-react';

interface OverviewTabProps {
  metrics: SystemMetricPoint[];
  services: ServiceStatus[];
  onNavigateTab: (tab: any) => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  metrics,
  services,
  onNavigateTab
}) => {
  const currentMetric = metrics[metrics.length - 1] || {
    cpu: 24,
    memory: 48,
    diskIO: 12,
    networkRx: 4.2,
    networkTx: 8.7,
    latencyMs: 14
  };

  const statCards = [
    {
      title: 'CPU Load (Node Exporter)',
      value: `${currentMetric.cpu.toFixed(1)}%`,
      subtext: '4 Cores • 3.20GHz',
      change: '-1.4%',
      isPositive: true,
      icon: <Cpu className="w-5 h-5 text-indigo-500" />,
      bg: 'bg-indigo-50/70',
      border: 'border-indigo-100'
    },
    {
      title: 'Memory Usage',
      value: `${currentMetric.memory.toFixed(1)}%`,
      subtext: '7.6 GB of 16.0 GB used',
      change: '+0.8%',
      isPositive: false,
      icon: <HardDrive className="w-5 h-5 text-purple-500" />,
      bg: 'bg-purple-50/70',
      border: 'border-purple-100'
    },
    {
      title: 'Avg HTTP Latency',
      value: `${currentMetric.latencyMs} ms`,
      subtext: 'Prometheus & App Targets',
      change: '-3ms',
      isPositive: true,
      icon: <Zap className="w-5 h-5 text-emerald-500" />,
      bg: 'bg-emerald-50/70',
      border: 'border-emerald-100'
    },
    {
      title: 'Network Traffic',
      value: `${currentMetric.networkRx.toFixed(1)} MB/s`,
      subtext: `TX: ${currentMetric.networkTx.toFixed(1)} MB/s`,
      change: '+1.2 MB/s',
      isPositive: true,
      icon: <Activity className="w-5 h-5 text-rose-500" />,
      bg: 'bg-rose-50/70',
      border: 'border-rose-100'
    }
  ];

  return (
    <div className="space-y-12 lg:space-y-16">
      
      {/* Top Welcome Hero Banner & Stats Grid */}
      <div className="glass-card p-8 lg:p-12 border border-white/90 bg-gradient-to-r from-white/95 via-purple-50/40 to-emerald-50/40 rounded-[32px]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3.5 mb-4">
              <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-emerald-100/90 text-emerald-700 border border-emerald-200/80 shadow-xs">
                Live Monitoring Active
              </span>
              <span className="text-xs text-slate-400 font-mono">Scrape Interval: 15s</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              System Health &amp; Infrastructure Matrix
            </h2>
            <p className="text-sm text-slate-500 mt-3 leading-relaxed max-w-3xl">
              Real-time telemetric aggregation and service health matrix powered by Prometheus, Grafana, Loki &amp; Uptime Kuma
            </p>
          </div>

          <div className="flex items-center gap-4 self-start lg:self-auto">
            <button 
              onClick={() => onNavigateTab('setup')}
              className="px-7 py-3.5 rounded-2xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white shadow-xl shadow-slate-900/10 transition-all active:scale-95 focus:ring-2 focus:ring-slate-900 focus:outline-none"
            >
              Docker Stack Docs
            </button>
          </div>
        </div>

        {/* Stats Grid with Generous Spacing */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {statCards.map((stat, i) => (
            <div 
              key={i} 
              className={`p-7 lg:p-8 rounded-2xl border ${stat.border} ${stat.bg} backdrop-blur-md transition-all hover:scale-[1.02] flex flex-col justify-between`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">{stat.title}</span>
                <div className="p-3.5 rounded-2xl bg-white/90 shadow-xs">
                  {stat.icon}
                </div>
              </div>
              <div className="mt-4 mb-2 flex items-baseline gap-3">
                <span className="text-3xl lg:text-4xl font-black text-slate-900 font-mono tracking-tight">{stat.value}</span>
                <span className={`text-xs font-bold flex items-center px-2 py-0.5 rounded-md ${stat.isPositive ? 'text-emerald-700 bg-emerald-100/60' : 'text-rose-700 bg-rose-100/60'}`}>
                  {stat.isPositive ? <ArrowUpRight className="w-4 h-4 mr-0.5" /> : <ArrowDownRight className="w-4 h-4 mr-0.5" />}
                  {stat.change}
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium mt-1">{stat.subtext}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Resource & Traffic Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-stretch">
        
        {/* CPU & Memory Chart */}
        <div className="lg:col-span-2 glass-card p-8 lg:p-12 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
            <div>
              <h3 className="text-2xl font-extrabold text-slate-900 flex items-center gap-3 tracking-tight">
                <Activity className="w-6 h-6 text-purple-600" />
                Resource Consumption History
              </h3>
              <p className="text-xs text-slate-500 mt-1.5">Live CPU load &amp; RAM utilization metrics stream</p>
            </div>
            <div className="flex items-center gap-5 text-xs font-bold">
              <span className="flex items-center gap-2 text-purple-700 bg-purple-50 px-4 py-2 rounded-full border border-purple-100 shadow-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span> CPU %
              </span>
              <span className="flex items-center gap-2 text-emerald-700 bg-emerald-50 px-4 py-2 rounded-full border border-emerald-100 shadow-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Memory %
              </span>
            </div>
          </div>

          <div className="h-80 lg:h-[420px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={metrics} margin={{ top: 15, right: 15, left: -15, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.35}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="colorMem" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.35}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="time" stroke="#94A3B8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    borderRadius: '18px',
                    borderColor: '#E2E8F0',
                    boxShadow: '0 25px 50px -10px rgba(0,0,0,0.12)',
                    fontSize: '13px',
                    padding: '16px 20px'
                  }} 
                />
                <Area type="monotone" dataKey="cpu" name="CPU Load (%)" stroke="#8B5CF6" strokeWidth={3} fillOpacity={1} fill="url(#colorCpu)" />
                <Area type="monotone" dataKey="memory" name="Memory (%)" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorMem)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Network & IO Activity Card */}
        <div className="glass-card p-8 lg:p-12 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-extrabold text-slate-900 flex items-center gap-3 tracking-tight">
                <Radio className="w-6 h-6 text-rose-500" />
                Network Throughput
              </h3>
              <span className="text-xs text-rose-600 bg-rose-50 border border-rose-200 px-3.5 py-1.5 rounded-full font-bold">
                Live Stream
              </span>
            </div>

            <div className="space-y-5">
              <div className="p-5 rounded-2xl bg-slate-50/90 border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs shadow-xs shrink-0">
                    RX
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">Inbound Traffic</div>
                    <div className="text-lg font-bold font-mono text-slate-900 mt-1">{currentMetric.networkRx.toFixed(2)} MB/s</div>
                  </div>
                </div>
                <span className="text-xs font-mono text-indigo-600 bg-indigo-50 border border-indigo-100 px-3.5 py-1.5 rounded-xl font-bold">
                  eth0
                </span>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50/90 border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-xs shadow-xs shrink-0">
                    TX
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">Outbound Traffic</div>
                    <div className="text-lg font-bold font-mono text-slate-900 mt-1">{currentMetric.networkTx.toFixed(2)} MB/s</div>
                  </div>
                </div>
                <span className="text-xs font-mono text-rose-600 bg-rose-50 border border-rose-100 px-3.5 py-1.5 rounded-xl font-bold">
                  eth0
                </span>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50/90 border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-xs shadow-xs shrink-0">
                    DISK
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">Disk Read / Write</div>
                    <div className="text-lg font-bold font-mono text-slate-900 mt-1">{currentMetric.diskIO.toFixed(1)} MB/s</div>
                  </div>
                </div>
                <span className="text-xs font-mono text-amber-600 bg-amber-50 border border-amber-100 px-3.5 py-1.5 rounded-xl font-bold">
                  nvme0n1
                </span>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-2 font-medium">
              <Clock className="w-4 h-4 text-slate-400" /> Updated 2s ago
            </span>
            <button 
              onClick={() => onNavigateTab('prometheus')}
              className="text-purple-600 hover:text-purple-700 font-bold flex items-center gap-1.5 transition-all focus:ring-2 focus:ring-purple-500 focus:outline-none rounded-lg px-2 py-1"
            >
              Prometheus Metrics <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Services Matrix Grid */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
          <div>
            <h3 className="text-2xl lg:text-3xl font-extrabold text-slate-900 flex items-center gap-3 tracking-tight">
              <Server className="w-7 h-7 text-indigo-600" />
              Core Infrastructure Stack
            </h3>
            <p className="text-xs text-slate-500 mt-1.5">Monitored containers and active microservice endpoints</p>
          </div>

          <span className="text-xs font-bold text-slate-700 bg-white px-5 py-2.5 rounded-full border border-slate-200/80 shadow-xs self-start sm:self-auto">
            4 / 4 Services Healthy
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-stretch">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="glass-card p-8 lg:p-9 flex flex-col justify-between hover:border-purple-200/90 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className={`px-4 py-2 rounded-xl text-xs font-bold ${service.badgeClass}`}>
                    {service.name}
                  </span>
                  <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3.5 py-1 rounded-full text-[11px] font-bold border border-emerald-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 pulse-emerald"></span>
                    <span>ONLINE</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div>
                <div className="py-4 px-5 rounded-2xl bg-slate-50/90 border border-slate-100 mb-6 text-xs space-y-2.5 font-mono">
                  <div className="flex justify-between text-slate-500">
                    <span>Port:</span>
                    <span className="text-slate-900 font-bold">:{service.port}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Version:</span>
                    <span className="text-slate-800">{service.version}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Uptime:</span>
                    <span className="text-slate-800">{service.uptime}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => onNavigateTab(service.id === 'node-exporter' ? 'prometheus' : service.id)}
                    className="flex-1 py-3.5 px-4 rounded-2xl bg-purple-50 text-purple-700 hover:bg-purple-100 font-bold text-xs transition-all flex items-center justify-center gap-2 active:scale-95 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  >
                    View Details
                  </button>

                  <a
                    href={service.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3.5 rounded-2xl border border-slate-200 hover:bg-slate-50 text-slate-600 transition-all focus:ring-2 focus:ring-purple-500 focus:outline-none"
                    title={`Open ${service.name} in tab`}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Active Alerts & Incident Feed */}
      <div className="glass-card p-8 lg:p-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200 shadow-xs">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Alertmanager &amp; Kuma Incident Feed</h3>
              <p className="text-xs text-slate-500 mt-1">Active alerts, thresholds, and synthetic check statuses</p>
            </div>
          </div>
          <span className="text-xs font-bold px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 self-start sm:self-auto">
            0 Critical • 1 Info
          </span>
        </div>

        <div className="space-y-5">
          <div className="p-6 rounded-2xl bg-slate-50/90 border border-slate-200/80 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
              <div>
                <div className="text-xs font-bold text-slate-900">Prometheus Target Health Scrape</div>
                <div className="text-xs text-slate-500 font-mono mt-1">job="node-exporter", instance="localhost:9100" • 200 OK</div>
              </div>
            </div>
            <span className="text-xs font-mono text-slate-400">Just now</span>
          </div>

          <div className="p-6 rounded-2xl bg-purple-50/60 border border-purple-100 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <CheckCircle2 className="w-6 h-6 text-purple-500 shrink-0" />
              <div>
                <div className="text-xs font-bold text-purple-900">Grafana Datasource Automatic Sync</div>
                <div className="text-xs text-purple-700 font-mono mt-1">Prometheus (default) &amp; Loki datasources provisioned</div>
              </div>
            </div>
            <span className="text-xs font-mono text-purple-400">1 min ago</span>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50/90 border border-slate-200/80 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
              <div>
                <div className="text-xs font-bold text-slate-900">Uptime Kuma Health Check</div>
                <div className="text-xs text-slate-500 font-mono mt-1">All HTTP monitors returning HTTP 200 in &lt; 20ms</div>
              </div>
            </div>
            <span className="text-xs font-mono text-slate-400">3 mins ago</span>
          </div>
        </div>
      </div>

    </div>
  );
};
