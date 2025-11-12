import { useEffect, useRef } from 'react';

// Resets after inactivity (touch/keyboard/mouse) — call in KioskShell or App
export function useKioskInactivity(timeoutMs: number, onTimeout: () => void) {
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const reset = () => {
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(onTimeout, timeoutMs);
    };
    const events: (keyof DocumentEventMap)[] = [
      'click','keydown','mousemove','touchstart','touchmove'
    ];
    events.forEach(e => document.addEventListener(e, reset, { passive: true }));
    reset();
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
      events.forEach(e => document.removeEventListener(e, reset));
    };
  }, [timeoutMs, onTimeout]);
}
