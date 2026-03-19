import { useState, useEffect, useCallback } from 'react';
import { logPool } from '../data/mockData';

export function useLiveMetrics() {
  const [rps, setRps] = useState(2847);
  const [latency, setLatency] = useState(48);
  const [logs, setLogs] = useState(() =>
    logPool.slice(0, 8).map((l, i) => ({
      ...l,
      id: i,
      time: new Date(Date.now() - i * 37000).toTimeString().slice(0, 8),
    }))
  );
  const [logCounter, setLogCounter] = useState(8);

  useEffect(() => {
    const interval = setInterval(() => {
      setRps(v => Math.max(1000, v + Math.round((Math.random() - 0.5) * 80)));
      setLatency(v => Math.max(20, v + Math.round((Math.random() - 0.5) * 5)));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const newLog = {
        ...logPool[logCounter % logPool.length],
        id: logCounter,
        time: new Date().toTimeString().slice(0, 8),
      };
      setLogs(prev => [...prev.slice(-19), newLog]);
      setLogCounter(c => c + 1);
    }, 3500);
    return () => clearInterval(interval);
  }, [logCounter]);

  return { rps, latency, logs };
}

export function useServiceMetrics(services) {
  const [liveServices, setLiveServices] = useState(services);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveServices(prev =>
        prev.map(svc => ({
          ...svc,
          latency: svc.status === 'critical' ? 0
            : Math.max(5, svc.latency + Math.round((Math.random() - 0.5) * 10)),
          cpu: svc.status === 'critical' ? 0
            : Math.min(100, Math.max(1, svc.cpu + Math.round((Math.random() - 0.5) * 6))),
          mem: svc.status === 'critical' ? 0
            : Math.min(100, Math.max(5, svc.mem + Math.round((Math.random() - 0.5) * 4))),
        }))
      );
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return liveServices;
}
