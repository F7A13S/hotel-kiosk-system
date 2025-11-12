import { useNavigate } from 'react-router-dom';

export default function WelcomePage() {
  const nav = useNavigate();
  return (
    <div className="container">
      <div className="panel">
        <h1>Welcome — Self Check-In</h1>
        <p className="muted">
          Tap Start to look up your reservation and complete your check-in.
        </p>
        <div style={{ marginTop: 16 }}>
          <button onClick={() => nav('/lookup')}>Start</button>
        </div>
      </div>
    </div>
  );
}
