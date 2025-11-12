import { useEffect, useState, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useKioskInactivity } from '../hooks/useKioskInactivity';

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export default function KioskShell({ children }: { children: ReactNode }) {
  const nav = useNavigate();
  useKioskInactivity(60_000, () => nav('/'));
  const now = useClock();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const date = now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '16px 24px', borderBottom: '1px solid #1f2530', background: '#0f1219'
      }}>
        <div style={{ fontWeight: 700 }}>🏨 Hotel Kiosk</div>
        <div style={{ color: 'var(--muted)' }}>{date} • {time}</div>
      </header>

      <main style={{ flex: 1 }}>
        <div className="container">{children}</div>
      </main>

      <footer style={{
        borderTop: '1px solid #1f2530', padding: 12,
        textAlign: 'center', color: 'var(--muted)', background: '#0f1219'
      }}>
        No cash. Min age 21. IDs accepted: Driver’s License or Passport.
      </footer>
    </div>
  );
}
