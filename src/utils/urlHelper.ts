/**
 * Dynamically computes public subdomain or local port URLs based on current window location.
 * Eliminates hardcoded domains and works seamlessly on any domain, IP, or localhost.
 */
export function getServiceUrl(serviceId: 'grafana' | 'kuma' | 'prometheus' | 'loki', fallbackPort: number): string {
  if (typeof window === 'undefined') return `http://localhost:${fallbackPort}`;

  const hostname = window.location.hostname;
  const protocol = window.location.protocol;

  // Localhost, 127.0.0.1, or raw IP address
  if (hostname === 'localhost' || hostname === '127.0.0.1' || /^(\d{1,3}\.){3}\d{1,3}$/.test(hostname)) {
    return `${protocol}//${hostname}:${fallbackPort}`;
  }

  // Extract root domain (e.g. "thongruk.qzz.io" from "monitor.thongruk.qzz.io")
  const parts = hostname.split('.');
  const rootDomain = parts.length >= 3 ? parts.slice(1).join('.') : hostname;

  switch (serviceId) {
    case 'grafana':
      return `${protocol}//grafana.${rootDomain}`;
    case 'kuma':
      return `${protocol}//status.${rootDomain}`;
    case 'prometheus':
      return `${protocol}//prometheus.${rootDomain}`;
    case 'loki':
      return `${protocol}//loki.${rootDomain}`;
    default:
      return `${protocol}//${hostname}:${fallbackPort}`;
  }
}
