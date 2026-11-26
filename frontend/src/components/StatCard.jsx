const StatCard = ({ title, value, subtitle }) => {
  return (
    <div className="bg-white rounded-xl shadow p-4 border">
      <p className="text-sm text-muted">{title}</p>
      <h2 className="text-xl font-bold mt-1">{value}</h2>
      {subtitle && (
        <p className="text-xs text-muted mt-1">{subtitle}</p>
      )}
    </div>
  );
};

export default StatCard;
