import { useLocation, useNavigate } from 'react-router-dom';
import type { Reservation } from '../services/pms.service';

type T = 'SINGLE' | 'DOUBLE' | 'ADA_SINGLE' | 'ADA_DOUBLE';

export default function RoomTypePage() {
  const nav = useNavigate();
  const { state } = useLocation() as { state: Reservation };
  if (!state) { nav('/'); return null; }

  const choose = (selectedType: T) =>
    nav('/assign', { state: { ...state, selectedType } });

  return (
    <div className="container">
      <div className="panel">
        <h2>Select Room Type</h2>
        <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
          <button onClick={() => choose('SINGLE')}>Single</button>
          <button onClick={() => choose('DOUBLE')}>Double</button>
          <button onClick={() => choose('ADA_SINGLE')}>ADA Single</button>
          <button onClick={() => choose('ADA_DOUBLE')}>ADA Double</button>
        </div>
      </div>
    </div>
  );
}
