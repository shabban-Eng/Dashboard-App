export default function StatCard({ icon, bg, label, value, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${bg}`}>
        <i className={`fa-solid ${icon}`}></i>
      </div>
      <div className="stat-info">
        <h3>{label}</h3>
        <span style={color ? { color } : undefined}>{value}</span>
      </div>
    </div>
  );
}
