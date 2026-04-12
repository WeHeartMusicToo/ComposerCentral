export default function FilterBar({ filters, active, onSelect }) {
  return (
    <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
      {filters.map((f, i) => (
        <button key={f} onClick={() => onSelect(f)} style={{
          padding: '6px 16px', borderRadius: 99, fontSize: 13,
          background: active === f ? 'var(--accent)' : 'transparent',
          color: active === f ? '#fff' : 'var(--text-muted)',
          border: active === f ? 'none' : '1px solid var(--border)',
        }}>{f}</button>
      ))}
    </div>
  );
}
