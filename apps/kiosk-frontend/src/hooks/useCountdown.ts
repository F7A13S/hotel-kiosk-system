import { useEffect, useMemo, useState } from 'react';

function parseInput(input: Date | string | number) {
  return input instanceof Date ? input : new Date(input);
}

export function useCountdown(target: Date | string | number) {
  const targetDate = useMemo(() => parseInput(target).getTime(), [target]);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const ms = Math.max(0, targetDate - now);
  const totalSec = Math.floor(ms / 1000);
  const hours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  return { ms, hours, minutes, seconds, done: ms === 0 };
}
