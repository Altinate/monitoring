import React, { useState, useEffect } from 'react';
import type { TabType, ServiceStatus, SystemMetricPoint } from './types/monitoring';
import { SERVICE_CONFIGS } from './config/services';
import { Header } from './components/Header';
import { OverviewTab } from './components/OverviewTab';
import { PrometheusTab } from './components/PrometheusTab';
import { LokiTab } from './components/LokiTab';
import { UptimeKumaTab } from './components/UptimeKumaTab';
import { GrafanaTab } from './components/GrafanaTab';
import { SetupGuideTab } from './components/SetupGuideTab';
import { Sparkles } from 'lucide-react';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const [services] = useState<ServiceStatus[]>([
    {
      id: 'prometheus',
      name: 'Prometheus',
      badgeText: 'Metrics DB',
      badgeClass: 'badge-prometheus',
      port: SERVICE_CONFIGS.prometheus.port,
      url: SERVICE_CONFIGS.prometheus.url,
      status: 'online',
      version: SERVICE_CONFIGS.prometheus.version,
      uptime: '14 days 6 hours',
      description: 'Time-series database engine collecting container and host metrics',
      metricsCount: 1420
    },
    {
      id: 'grafana',
      name: 'Grafana',
      badgeText: 'Visualization',
      badgeClass: 'badge-grafana',
      port: SERVICE_CONFIGS.grafana.port,
      url: SERVICE_CONFIGS.grafana.url,
      status: 'online',
      version: SERVICE_CONFIGS.grafana.version,
      uptime: '14 days 6 hours',
      description: 'Analytical dashboards hub with auto-provisioned datasources'
    },
    {
      id: 'loki',
      name: 'Loki',
      badgeText: 'Log Aggregator',
      badgeClass: 'badge-loki',
      port: SERVICE_CONFIGS.loki.port,
      url: SERVICE_CONFIGS.loki.url,
      status: 'online',
      version: SERVICE_CONFIGS.loki.version,
      uptime: '14 days 6 hours',
      description: 'Log aggregation indexing system powered by Promtail log collector'
    },
    {
      id: 'kuma',
      name: 'Uptime Kuma',
      badgeText: 'Status Page',
      badgeClass: 'badge-kuma',
      port: SERVICE_CONFIGS.kuma.port,
      url: SERVICE_CONFIGS.kuma.url,
      status: 'online',
      version: SERVICE_CONFIGS.kuma.version,
      uptime: '14 days 6 hours',
      description: 'Synthetic endpoint ping checker, latency metrics & status pages'
    }
  ]);

  // Initial metric stream
  const [metrics, setMetrics] = useState<SystemMetricPoint[]>([
    { time: '14:34', cpu: 18.4, memory: 46.2, diskIO: 8.5, networkRx: 3.2, networkTx: 6.1, latencyMs: 12 },
    { time: '14:35', cpu: 22.1, memory: 47.0, diskIO: 14.2, networkRx: 4.8, networkTx: 7.9, latencyMs: 14 },
    { time: '14:36', cpu: 19.5, memory: 46.8, diskIO: 9.1, networkRx: 3.9, networkTx: 6.5, latencyMs: 11 },
    { time: '14:37', cpu: 28.3, memory: 48.4, diskIO: 18.6, networkRx: 5.6, networkTx: 9.4, latencyMs: 18 },
    { time: '14:38', cpu: 24.0, memory: 47.9, diskIO: 12.0, networkRx: 4.2, networkTx: 8.3, latencyMs: 13 },
    { time: '14:39', cpu: 21.6, memory: 48.1, diskIO: 10.4, networkRx: 4.0, networkTx: 7.8, latencyMs: 15 },
    { time: '14:40', cpu: 25.2, memory: 48.9, diskIO: 15.1, networkRx: 4.9, networkTx: 8.9, latencyMs: 14 },
  ]);

  // Live simulation tick every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const d = new Date();
      const timeStr = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

      setMetrics((prev) => {
        const last = prev[prev.length - 1];
        const nextCpu = Math.min(95, Math.max(12, last.cpu + (Math.random() * 8 - 4)));
        const nextMem = Math.min(85, Math.max(35, last.memory + (Math.random() * 2 - 1)));
        const nextDisk = Math.min(60, Math.max(4, last.diskIO + (Math.random() * 6 - 3)));
        const nextRx = Math.min(25, Math.max(1, last.networkRx + (Math.random() * 2 - 1)));
        const nextTx = Math.min(40, Math.max(2, last.networkTx + (Math.random() * 3 - 1.5)));
        const nextLat = Math.min(45, Math.max(8, Math.round(last.latencyMs + (Math.random() * 4 - 2))));

        const newPoint: SystemMetricPoint = {
          time: timeStr,
          cpu: Number(nextCpu.toFixed(1)),
          memory: Number(nextMem.toFixed(1)),
          diskIO: Number(nextDisk.toFixed(1)),
          networkRx: Number(nextRx.toFixed(1)),
          networkTx: Number(nextTx.toFixed(1)),
          latencyMs: nextLat
        };

        return [...prev.slice(-15), newPoint];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    const d = new Date();
    const timeStr = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setMetrics(prev => {
      const last = prev[prev.length - 1];
      return [...prev.slice(-15), {
        time: timeStr,
        cpu: Number((Math.min(95, Math.max(12, last.cpu + (Math.random() * 8 - 4)))).toFixed(1)),
        memory: Number((Math.min(85, Math.max(35, last.memory + (Math.random() * 2 - 1)))).toFixed(1)),
        diskIO: Number((Math.min(60, Math.max(4, last.diskIO + (Math.random() * 6 - 3)))).toFixed(1)),
        networkRx: Number((Math.min(25, Math.max(1, last.networkRx + (Math.random() * 2 - 1)))).toFixed(1)),
        networkTx: Number((Math.min(40, Math.max(2, last.networkTx + (Math.random() * 3 - 1.5)))).toFixed(1)),
        latencyMs: Math.min(45, Math.max(8, Math.round(last.latencyMs + (Math.random() * 4 - 2))))
      }];
    });
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-purple-200 selection:text-purple-900">
      
      {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        services={services}
        onRefresh={handleRefresh}
      />

      {/* Main Content Area */}
      <main className="dashboard-main flex-1 w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-10 lg:pb-16">
        {activeTab === 'overview' && (
          <OverviewTab
            metrics={metrics}
            services={services}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'prometheus' && <PrometheusTab />}

        {activeTab === 'loki' && <LokiTab />}

        {activeTab === 'kuma' && <UptimeKumaTab />}

        {activeTab === 'grafana' && <GrafanaTab />}

        {activeTab === 'setup' && <SetupGuideTab />}
      </main>

      {/* Luxury Footer */}
      <footer className="mt-auto border-t border-slate-200/60 bg-white/80 backdrop-blur-md py-6 px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500">
        <div className="content-shell flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <Sparkles className="w-5 h-5 text-purple-500 shrink-0" />
            <span className="font-extrabold text-slate-800 text-sm">AURA Monitoring Server</span>
            <span className="hidden sm:inline text-slate-400 font-medium">• Prometheus + Grafana + Loki + Uptime Kuma Stack</span>
          </div>

          <div className="flex items-center gap-6 text-slate-400 font-mono text-xs">
            <span>Ports: 9090 • 3005 • 3100 • 3001</span>
            <span className="sys-badge-operational text-emerald-600 font-bold bg-emerald-50 border border-emerald-200/70">
              <span className="w-2 h-2 rounded-full bg-emerald-500 pulse-emerald"></span>
              All Services Operational
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default App;
