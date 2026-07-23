# Monitoring UI — Work Transfer

## Project

React + TypeScript + Vite monitoring dashboard for Prometheus, Grafana, Loki, Uptime Kuma, Promtail, and Node Exporter.

Working directory:

`/home/ubuntu/Work/www/monitoring`

## User's main concern

The user is focused on **visual spacing and proportionality**. Specifically:
- Text must not fill its container with no visible breathing room
- Padding must scale with font size and content length — short labels need tight padding, not uniform large values
- Previous agents incorrectly applied uniform `px-6 py-3` to everything regardless of content

## Key rules learned

### Padding proportionality
| Text size | Content type | Correct padding |
|---|---|---|
| `text-[10px]`/`text-[11px]` | Short status labels (ONLINE, UP) | `px-2–2.5 py-0.5–1` |
| `text-xs` (12px) | Chips, pills, short text | `px-3–3.5 py-1–1.5` |
| `text-xs` | Action buttons | `px-4–5 py-2` |
| Icon-only | Buttons | `p-2–2.5` |

### CSS architecture
- **Never use `!important` on `.glass-card` padding** — it overrides all Tailwind `p-*` utilities silently
- **`badge-*` CSS classes** (`badge-prometheus`, `badge-grafana`, `badge-loki`, `badge-kuma`) are the **single source of truth** for colour + padding. Never also add `px-*/py-*` Tailwind utilities to elements using these classes — it creates double-padding
- **`.glass-card:hover` lift** is scoped to `.glass-card.interactive` only — not every card
- Tables use `border-collapse: collapse` — do not also add `border-spacing` (conflicts with `divide-y`)

### Docker deployment — IMPORTANT
When changes are not showing up in the browser, the Docker layer cache may be serving stale source. Always use:
```bash
docker compose build --no-cache dashboard-ui && docker compose up -d dashboard-ui
```
Not just `docker compose up -d --build dashboard-ui` — that reuses cached `COPY . .` layers.

## Implemented changes (this session)

### `src/index.css`
- Full clean rewrite — removed duplicate rule blocks, removed `!important` overrides
- `.glass-card` default `padding: 2rem` (no `!important`)
- `.glass-card.interactive:hover` — lift scoped to interactive cards only
- `badge-*` classes own padding (`0.3rem 0.8rem`) as single source of truth
- `border-collapse: collapse` on tables (removed `border-spacing`)
- `min-height` removed from bare `<a>` tags

### `src/components/Header.tsx`
- Nav tab container: `p-1.5`, tab buttons: `px-3.5 py-2`
- "All Systems 100%" status pill: `px-3 py-1.5`
- Refresh icon buttons: `p-2.5`
- Quick launch badge links: rely solely on `badge-*` CSS class padding

### `src/components/OverviewTab.tsx`
- "Live Monitoring Active" badge: `px-3.5 py-1.5` 
- "Docker Stack Docs" button: `px-5 py-2.5`
- Stat cards: `p-4 gap-3`
- Stat card icon wrapper: `p-2.5`
- Chart legend chips: `px-3 py-1.5`
- Network "eth0"/"nvme0n1" chips: `px-3 py-1`
- "Live Stream" badge: `px-3 py-1`
- Service card name: uses `badge-*` CSS class only (no extra padding)
- "ONLINE" status badge: `px-2.5 py-0.5` (text-[11px])
- ExternalLink icon button: `p-2.5`
- Alert icon wrapper: `p-3`
- "All Systems Operational": `px-3.5 py-1.5`

### `src/components/PrometheusTab.tsx`
- `badge-prometheus` span: CSS class only
- Execute Query button: `px-5 py-3`
- PromQL input: `px-6 py-5`
- Scrape target table: `py-6 px-6` headers, `py-5 px-6` rows

### `src/components/LokiTab.tsx`
- `badge-loki` span: CSS class only
- Terminal header: `px-5 py-3.5`
- Log rows: `py-3 px-4 gap-4`

### `src/components/GrafanaTab.tsx`
- `badge-grafana` span: CSS class only
- Credentials icon wrapper: `p-3`

### `src/components/UptimeKumaTab.tsx`
- `badge-kuma` span: CSS class only
- Globe icon wrapper: `p-3`

### `src/components/SetupGuideTab.tsx`
- Table headers: `py-5 px-6`
- Table rows: `py-4 px-6`

## Validation

All changes pass:
```bash
npm run lint   # 0 warnings, 0 errors
npm run build  # clean build
```

Large-chunk warning (~626 kB JS) is pre-existing and not a failure.

## Dashboard URL

http://localhost:5173
