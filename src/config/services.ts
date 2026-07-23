/**
 * Central service configuration.
 * All ports, versions, URL resolution, and health-check paths live here.
 * Components import from this file instead of hardcoding service details.
 */
import { getServiceUrl } from '../utils/urlHelper';

export interface ServiceConfig {
  id: 'prometheus' | 'grafana' | 'loki' | 'kuma';
  port: number;
  url: string;
  healthPath: string;
  version: string;
}

export const SERVICE_CONFIGS: Record<string, ServiceConfig> = {
  prometheus: {
    id: 'prometheus',
    port: 9090,
    url: getServiceUrl('prometheus', 9090),
    healthPath: '/-/healthy',
    version: 'v2.48.0',
  },
  grafana: {
    id: 'grafana',
    port: 3005,
    url: getServiceUrl('grafana', 3005),
    healthPath: '/api/health',
    version: 'v10.2.2',
  },
  loki: {
    id: 'loki',
    port: 3100,
    url: getServiceUrl('loki', 3100),
    healthPath: '/ready',
    version: 'v2.9.2',
  },
  kuma: {
    id: 'kuma',
    port: 3001,
    url: getServiceUrl('kuma', 3001),
    healthPath: '/',
    version: 'v1.23.11',
  },
};
