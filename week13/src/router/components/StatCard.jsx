function StatCard({ stat }) {
  return (
    <div className="stat-card">
      <span className="stat-value">{stat.value}</span>
      <span className="stat-label">{stat.label}</span>
    </div>
  );
}

export default StatCard;
