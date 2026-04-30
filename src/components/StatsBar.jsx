import { useSubscriptions } from "../context/SubscriptionContext";

export default function StatsBar() {
  const { stats } = useSubscriptions();

  const items = [
    { label: "Monthly Spend",   value: `₹${stats.totalMonthly.toFixed(2)}`, icon: "💳" },
    { label: "Annual Estimate", value: `₹${stats.totalYearly.toFixed(2)}`,  icon: "📊" },
    { label: "Active Services", value: stats.count,                          icon: "📺" },
    { label: "Renewing in 7d",  value: stats.upcoming,                      icon: "⏳", highlight: stats.upcoming > 0 },
  ];

  return (
    <div className="stats-bar">
      {items.map((s) => (
        <div key={s.label} className={`stat-card${s.highlight ? " stat-highlight" : ""}`}>
          <span className="stat-icon">{s.icon}</span>
          <div>
            <p className="stat-value">{s.value}</p>
            <p className="stat-label">{s.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}