import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { pms, type Reservation } from '../services/pms.service';

export default function LookupPage() {
  const nav = useNavigate();
  // Demo defaults match backend seed
  const [lastName, setLastName] = useState('Sethi');
  const [checkIn, setCheckIn] = useState('2025-10-17');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const submit = async () => {
    setErr(null);
    setLoading(true);
    try {
      const r: Reservation = await pms.lookup(lastName.trim(), checkIn.trim());
      nav('/id', { state: r });
    } catch (e: any) {
      setErr(e.message || 'Lookup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="panel">
        <h2>Reservation Lookup</h2>
        <div className="field">
          <label>Last name</label>
          <input value={lastName} onChange={e => setLastName(e.target.value)} />
        </div>
        <div className="field">
          <label>Check-in date (YYYY-MM-DD)</label>
          <input value={checkIn} onChange={e => setCheckIn(e.target.value)} />
        </div>
        {err && <p style={{ color: 'var(--danger)' }}>{err}</p>}
        <div style={{ marginTop: 16 }}>
          <button disabled={loading} onClick={submit}>
            {loading ? 'Searching…' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  );
}
