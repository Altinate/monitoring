import express from 'express';
import cors from 'cors';
import si from 'systeminformation';

const app = express();
app.use(cors());

app.get('/api/metrics', async (req, res) => {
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

    // networkStats and fsStats return arrays (per interface/disk) or a single object. 
    // We'll aggregate them if they are arrays.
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

    res.json({
      cpu: Number(cpu.toFixed(1)),
      memory: Number(memory.toFixed(1)),
      diskIO: Number((diskIO / bytesToMB).toFixed(1)),
      networkRx: Number((networkRx / bytesToMB).toFixed(1)),
      networkTx: Number((networkTx / bytesToMB).toFixed(1)),
      latencyMs: Math.round(inetLatency || 0)
    });
  } catch (error) {
    console.error('Error fetching metrics:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

const PORT = 3006;
app.listen(PORT, () => {
  console.log(`Metrics API server running on port ${PORT}`);
});
