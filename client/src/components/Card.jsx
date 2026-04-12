export default function Card({ children, onClick, style = {} }) {
  return (
    <div onClick={onClick} style={{
      background: 'var(--card)',
      borderRadius: 14,
      padding: '20px 24px',
      border: '1px solid var(--border)',
      cursor: onClick ? 'pointer' : 'default',
      transition: 'all 0.2s',
      ...style,
    }}>
      {children}
    </div>
  );
}
