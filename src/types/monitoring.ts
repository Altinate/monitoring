export type TabType = 'overview' | 'prometheus' | 'loki' | 'kuma' | 'grafana' | 'setup';

export interface ServiceStatus {
  id: 'prometheus' | 'grafana' | 'loki' | 'kuma' | 'node-exporter';
  name: string;
  badgeText: string;
  badgeClass: string;
  port: number;
  url: string;
  status: 'online' | 'warning' | 'offline';
  version: string;
  uptime: string;
  description: string;
  metricsCount?: number;
}

export interface SystemMetricPoint {
  time: string;
  cpu: number;
  memory: number;
  diskIO: number;
  networkRx: number;
  networkTx: number;
  latencyMs: number;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';
  service: string;
  message: string;
  labels: Record<string, string>;
}

export interface KumaMonitor {
  id: string;
  name: string;
  target: string;
  type: 'HTTP' | 'PING' | 'PORT' | 'DNS';
  status: 'UP' | 'DOWN' | 'PENDING';
  pingMs: number;
  uptime24h: number;
  certDaysRemaining?: number;
  history: number[]; // Latency in ms for last 20 checks
}

export interface PrometheusTarget {
  job: string;
  instance: string;
  health: 'up' | 'down';
  lastScrape: string;
  scrapeDurationMs: number;
  labels: Record<string, string>;
}
