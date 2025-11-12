type Props = {
  value: string;
  onChange: (v: string) => void;
  onEnter?: (v: string) => void;
  maxLen?: number;
};

export default function Keypad({ value, onChange, onEnter, maxLen = 12 }: Props) {
  const press = (c: string) => {
    if (c === 'CLR') return onChange('');
    if (c === '⌫') return onChange(value.slice(0, -1));
    if (c === '⏎') return onEnter?.(value);
    if (value.length >= maxLen) return;
    onChange(value + c);
  };

  const btn = (label: string, wide=false) => (
    <button
      key={label}
      style={{ padding: 16, borderRadius: 12, background: '#121824', color: 'var(--fg)', border: '1px solid #1f2530', gridColumn: wide ? 'span 2' as any : undefined }}
      onClick={() => press(label)}
    >{label}</button>
  );

  return (
    <div style={{ display: 'grid', gap: 10, gridTemplateColumns: 'repeat(3, minmax(0,1fr))', maxWidth: 360 }}>
      {['1','2','3','4','5','6','7','8','9', 'CLR','0','⌫','⏎'].map(l => btn(l, l==='⏎'))}
    </div>
  );
}
