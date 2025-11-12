import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { Reservation } from '../services/pms.service';
import { payments } from '../services/payments.service';
import { POLICY_COPY } from '../config/constants';

export default function PaymentPage() {
  const nav = useNavigate();
  const { state } = useLocation() as { state: Reservation };
  const [status, setStatus] = useState<'idle' | 'ok' | 'fail'>('idle');
  const [msg, setMsg] = useState<string>('');

  useEffect(() => {
    (async () => {
      try {
        const res = await payments.authorize();
        setMsg(`$${res.deposit} deposit authorized. Check-in ${res.times.CHECKIN}, checkout ${res.times.CHECKOUT}.`);
        setStatus('ok');
      } catch (e: any) {
        setMsg(e.message || 'Authorization failed');
        setStatus('fail');
      }
    })();
  }, []);

  if (!state) {
    nav('/');
    return null;
  }

  return (
    <div className="container">
      <div className="panel">
        <h2>Payment Authorization</h2>
        <p className="muted">{POLICY_COPY.deposit}</p>
        <p className="muted">{POLICY_COPY.early}</p>
        <p className="muted">{POLICY_COPY.late}</p>

        {status === 'idle' && <p>Authorizing deposit…</p>}
        {status === 'fail' && <p style={{ color: 'var(--danger)' }}>{msg}</p>}
        {status === 'ok' && (
          <>
            <p>{msg}</p>
            <button onClick={() => nav('/room-type', { state })}>Choose Room Type</button>
          </>
        )}
      </div>
    </div>
  );
}
