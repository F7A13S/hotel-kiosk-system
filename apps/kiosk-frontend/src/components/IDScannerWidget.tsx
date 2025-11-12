type Props = {
  onComplete: (result: { ocrText: string; faceMatch: boolean }) => void;
};

export default function IDScannerWidget({ onComplete }: Props) {
  return (
    <div className="panel" style={{ textAlign: 'center' }}>
      <h3>Scan your ID</h3>
      <div style={{
        height: 200, border: '2px dashed #38506b', borderRadius: 16,
        margin: '12px auto', maxWidth: 420, display: 'grid', placeItems: 'center', color: 'var(--muted)'
      }}>
        Place ID inside the frame
      </div>
      <button onClick={() => onComplete({ ocrText: 'JOHN DOE\nID#123456', faceMatch: true })}>
        Simulate Successful Scan
      </button>
    </div>
  );
}
