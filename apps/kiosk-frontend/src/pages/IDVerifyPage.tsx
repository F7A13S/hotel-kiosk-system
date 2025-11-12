import { useLocation, useNavigate } from 'react-router-dom';
import type { Reservation } from '../services/pms.service';

export default function IDVerifyPage() {
  const nav = useNavigate();
  const { state } = useLocation() as { state: Reservation };

  if (!state) {
    // guard: if page is refreshed without state, send to start
    nav('/');
    return null;
  }

  return (
    <div className="container">
      <div className="panel">
        <h2>Verify Your ID</h2>
        <p className="muted">
          Please scan your government ID. For MVP we’ll simulate a successful
          OCR + face match.
        </p>
        <div style={{ marginTop: 16 }}>
          <button onClick={() => nav('/pay', { state })}>ID Verified — Continue</button>
        </div>
      </div>
    </div>
  );
}
