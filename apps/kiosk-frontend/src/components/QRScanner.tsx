import { useState } from 'react';

type Props = {
  onScan: (payload: string) => void;
  hint?: string;
};

export default function QRScanner({ onScan, hint }: Props) {
  const [val, setVal] = useState('');
  return (
    <div className="panel">
      <h3>QR Scanner</h3>
      <p className="muted">{hint || 'Point the code at the camera or paste its value here.'}</p>
      <div className="field">
        <label>Simulated QR value</label>
        <input value={val} onChange={e => setVal(e.target.value)} />
      </div>
      <button onClick={() => onScan(val)} disabled={!val}>Simulate Scan</button>
    </div>
  );
}
