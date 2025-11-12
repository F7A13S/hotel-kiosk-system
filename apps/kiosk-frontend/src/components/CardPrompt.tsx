type Props = { state?: 'idle' | 'reading' | 'done' };

export default function CardPrompt({ state = 'idle' }: Props) {
  const label = state === 'reading' ? 'Reading…' : state === 'done' ? 'Authorized' : 'Tap / Insert / Swipe';
  return (
    <div className="panel" style={{ textAlign: 'center' }}>
      <h3>Payment</h3>
      <p className="muted">We accept all major cards and wallets. No cash.</p>
      <div style={{ fontSize: 48, margin: 10 }}>💳</div>
      <div style={{ fontWeight: 600 }}>{label}</div>
    </div>
  );
}
