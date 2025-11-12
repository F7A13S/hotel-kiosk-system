import { useLocation, useNavigate } from 'react-router-dom';

export default function SuccessPage() {
  const nav = useNavigate();
  const { state } = useLocation() as { state?: { roomNumber?: number } };

  return (
    <div className="container">
      <div className="panel">
        <h2>Check-In Complete</h2>
        <p>Your room number is <strong>{state?.roomNumber ?? '—'}</strong>.</p>
        <p className="muted">Your digital key has been sent via Email & SMS.</p>
        <div style={{ marginTop: 16 }}>
          <button onClick={() => nav('/')}>Done</button>
        </div>
      </div>
    </div>
  );
}
