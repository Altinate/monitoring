import express from 'express';
import { rateLimit } from 'express-rate-limit';
import si from 'systeminformation';

const app = express();

// In-memory cache for live system metrics
let cachedMetrics = {
  cpu: 0,
  memory: 0,
  diskIO: 0,
  networkRx: 0,
  networkTx: 0,
  latencyMs: 0
};

// Background polling function running every 2.5s
async function updateMetrics() {
  try {
    const [currentLoad, mem, fsStats, networkStats, inetLatency] = await Promise.all([
      si.currentLoad(),
      si.mem(),
      si.fsStats(),
      si.networkStats(),
      si.inetLatency()
    ]);

    // Calculate metrics
    const cpu = currentLoad.currentLoad;
    const memory = (mem.active / mem.total) * 100;

    let networkRx = 0;
    let networkTx = 0;
    if (Array.isArray(networkStats)) {
      networkStats.forEach(net => {
        networkRx += net.rx_sec || 0;
        networkTx += net.tx_sec || 0;
      });
    }

    let diskIO = 0;
    if (fsStats) {
      diskIO = (fsStats.rx_sec || 0) + (fsStats.wx_sec || 0);
    }

    // convert bytes/sec to MB/s
    const bytesToMB = 1024 * 1024;

    cachedMetrics = {
      cpu: Number(cpu.toFixed(1)),
      memory: Number(memory.toFixed(1)),
      diskIO: Number((diskIO / bytesToMB).toFixed(1)),
      networkRx: Number((networkRx / bytesToMB).toFixed(1)),
      networkTx: Number((networkTx / bytesToMB).toFixed(1)),
      latencyMs: Math.round(inetLatency || 0)
    };
  } catch (error) {
    console.error('Error updating metrics cache:', error);
  }
}

// Initial fetch and 2.5s polling loop
updateMetrics();
setInterval(updateMetrics, 2500);

// Rate limiter middleware for API routes
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 600,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later.' }
});

app.use('/api/', apiLimiter);

// Serve metrics from in-memory cache
app.get('/api/metrics', (req, res) => {
  res.json(cachedMetrics);
});

const PORT = 3006;
app.listen(PORT, () => {
  console.log(`Metrics API server running on port ${PORT}`);
});
