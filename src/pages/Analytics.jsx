import { useMemo } from "react";
import { useSubscriptions } from "../context/SubscriptionContext";
import AnalyticsChart from "../components/AnalyticsChart";
import { daysUntil, formatDate, renewalClass, renewalLabel, CATEGORY_ICONS } from "../utils/helpers";

export default function Analytics() {
  const { subs } = useSubscriptions();

  // Memoized category breakdown
  const categoryBreakdown = useMemo(() => {
    return subs.reduce((acc, sub) => {
      const cat = sub.category || "Other";
      acc[cat] = (acc[cat] || 0) + Number(sub.cost);
      return acc;
    }, {});
  }, [subs]);

  // Upcoming renewals in next 30 days
  const upcomingRenewals = useMemo(() => {
    return subs
      .filter((s) => {
        const d = daysUntil(s.renewal);
        return d !== null && d >= 0 && d <= 30;
      })
      .sort((a, b) => new Date(a.renewal) - new Date(b.renewal));
  }, [subs]);

  const total = subs.reduce((sum, s) => sum + Number(s.cost), 0);

  if (subs.length === 0) {
    return (
      <main className="main-content">
        <div className="empty-state">
          <span>◇</span>
          <p>No subscriptions yet. Add entries from the Dashboard.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="main-content">
      <div className="page-heading">
        <h2 className="section-title">
          Spending <span className="section-title-gold">Analytics</span>
        </h2>
        <p className="page-subheading">A detailed breakdown of your subscription costs</p>
      </div>

      {/* Charts */}
      <AnalyticsChart data={subs} />

      {/* Category breakdown table */}
      <section className="analytics-section">
        <h3 className="subsection-title">Category Breakdown</h3>
        <div className="breakdown-table-wrap">
          <table className="breakdown-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Monthly Cost</th>
                <th>% of Total</th>
                <th>Annual Cost</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(categoryBreakdown)
                .sort((a, b) => b[1] - a[1])
                .map(([cat, cost]) => (
                  <tr key={cat}>
                    <td>
                      <span className="cat-icon">{CATEGORY_ICONS[cat] || "📦"}</span>
                      {cat}
                    </td>
                    <td>₹{cost.toFixed(2)}</td>
                    <td>
                      <div className="progress-wrap">
                        <div
                          className="progress-bar"
                          style={{ width: `${((cost / total) * 100).toFixed(0)}%` }}
                        />
                        <span>{((cost / total) * 100).toFixed(1)}%</span>
                      </div>
                    </td>
                    <td>₹{(cost * 12).toFixed(2)}</td>
                  </tr>
                ))}
            </tbody>
            <tfoot>
              <tr className="table-total">
                <td>Total</td>
                <td>₹{total.toFixed(2)}</td>
                <td>100%</td>
                <td>₹{(total * 12).toFixed(2)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>

      {/* Upcoming renewals */}
      {upcomingRenewals.length > 0 && (
        <section className="analytics-section">
          <h3 className="subsection-title">Upcoming Renewals — Next 30 Days</h3>
          <div className="renewal-list">
            {upcomingRenewals.map((s) => {
              const rClass = renewalClass(s.renewal);
              const label  = renewalLabel(s.renewal);
              const icon   = CATEGORY_ICONS[s.category] || "📦";
              return (
                <div key={s.id} className={`renewal-row ${rClass}`}>
                  <span className="renewal-row-icon">{icon}</span>
                  <span className="renewal-row-name">{s.name}</span>
                  <span className="renewal-row-date">{formatDate(s.renewal)}</span>
                  <span className={`renewal-badge ${rClass}`}>{label}</span>
                  <span className="renewal-row-cost">₹{Number(s.cost).toFixed(2)}</span>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}