import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { pms } from '../services/pms.service';
import { keys } from '../services/keys.service';
import { messaging } from '../services/messaging.service';

type State = {
  reservationId: string;
  dates: { checkIn: string; checkOut: string };
  selectedType: 'SINGLE' | 'DOUBLE' | 'ADA_SINGLE' | 'ADA_DOUBLE';
};

export default function AssigningPage() {
  const nav = useNavigate();
  const { state } = useLocation() as { state: State };
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (!state) { nav('/'); return; }

    (async () => {
      try {
        const assigned = await pms.assign(state.reservationId, state.selectedType);
        const validFrom = `${state.dates.checkIn}T13:00:00`;
        const validTo = `${state.dates.checkOut}T11:00:00`;

        const issued = await keys.issue(assigned.stayId, assigned.roomNumber, validFrom, validTo);
        await messaging.sendCheckin('guest@example.com', '+15555550123', assigned.roomNumber, issued.mobileLink);

        nav('/success', { state: { roomNumber: assigned.roomNumber } });
      } catch (e: any) {
        setErr(e.message || 'Assignment failed');
      }
    })();
  }, [nav, state]);

  if (!state) return null;

  return (
    <div className="container">
      <div className="panel">
        <h2>Assigning Your Room…</h2>
        {!err ? (
          <p className="muted">We’re assigning a clean room and sending your digital key.</p>
        ) : (
          <>
            <p style={{ color: 'var(--danger)' }}>{err}</p>
            <button onClick={() => nav('/error')}>Need Help</button>
          </>
        )}
      </div>
    </div>
  );
}
