type Props = {
  title: string;
  caption?: string;
  onSelect: () => void;
};

export default function SelectorCard({ title, caption, onSelect }: Props) {
  return (
    <button onClick={onSelect} style={{
      textAlign: 'left',
      padding: 18,
      borderRadius: 16,
      border: '1px solid #1f2530',
      background: '#0f1219',
      color: 'var(--fg)'
    }}>
      <div style={{ fontWeight: 700 }}>{title}</div>
      {caption && <div className="muted" style={{ marginTop: 4 }}>{caption}</div>}
    </button>
  );
}
