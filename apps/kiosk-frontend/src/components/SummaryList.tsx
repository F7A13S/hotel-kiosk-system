type Row = { label: string; value: string | number | null | undefined };

export default function SummaryList({ rows }: { rows: Row[] }) {
  return (
    <div className="panel">
      <h3>Summary</h3>
      <div style={{ display: 'grid', gap: 8 }}>
        {rows.map((r, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className="muted">{r.label}</span>
            <span>{(r.value ?? '—').toString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
