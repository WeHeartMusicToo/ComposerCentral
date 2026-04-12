export default function Badge({ children, color = 'var(--accent)' }) {
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 10px',
      borderRadius: 999,
      fontSize: 11,
      fontWeight: 600,
      background: `${color}22`,
      color: color,
      letterSpacing: 0.3,
    }}>{children}</span>
  );
}
