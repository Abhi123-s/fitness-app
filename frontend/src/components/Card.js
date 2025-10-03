export default function Card({ title, subtitle, children, action }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      {subtitle && <p><em>{subtitle}</em></p>}
      <div>{children}</div>
      {action && <div style={{ marginTop: 12 }}>{action}</div>}
    </div>
  );
}
