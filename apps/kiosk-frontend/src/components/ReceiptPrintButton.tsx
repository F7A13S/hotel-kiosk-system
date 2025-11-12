export default function ReceiptPrintButton({ label = 'Print Receipt' }: { label?: string }) {
  return (
    <button onClick={() => window.print()}>{label}</button>
  );
}
