import { useEffect, useState } from 'react';
import { ENV } from '../config/env';

// Pings /health every intervalMs and tracks navigator.onLine
export function useNetworkHealth(intervalMs = 10000) {
  const [online, setOnline] = useState<boolean>(navigator.onLine);
  const [apiOk, setApiOk] = useState<boolean | null>(null);

  useEffect(() => {
    const onUp = () => setOnline(true);
    const onDown = () => setOnline(false);
    window.addEventListener('online', onUp);
    window.addEventListener('offline', onDown);
    return () => {
      window.removeEventListener('online', onUp);
      window.removeEventListener('offline', onDown);
    };
  }, []);

  useEffect(() => {
    let id: number;
    const ping = async () => {
      try {
        const res = await fetch(`${ENV.API_BASE}/health`, { method: 'GET' });
        setApiOk(res.ok);
      } catch {
        setApiOk(false);
      }
    };
    ping();
    id = window.setInterval(ping, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);

  return { online, apiOk };
}
