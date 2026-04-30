import { useState, useEffect, useCallback } from "react";
import { useSubscriptions } from "../context/SubscriptionContext";
import { fetchExchangeRate, fetchCurrencies } from "../utils/api";

export default function Converter() {
  const { subs, stats } = useSubscriptions();

  const [currencies, setCurrencies]   = useState({});
  const [target, setTarget]           = useState("USD");
  const [rate, setRate]               = useState(null);
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState("");
  const [lastFetched, setLastFetched] = useState(null);

  // Fetch currency list on mount
  useEffect(() => {
    fetchCurrencies()
      .then(setCurrencies)
      .catch(() => setError("Could not load currency list."));
  }, []);

  // Fetch exchange rate — debounced via useCallback
  const fetchRate = useCallback(async (currency) => {
    setLoading(true);
    setError("");
    setRate(null);
    try {
      const r = await fetchExchangeRate(currency);
      setRate(r);
      setLastFetched(new Date().toLocaleTimeString());
    } catch {
      setError("Unable to fetch exchange rates. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Auto-fetch on initial load
  useEffect(() => {
    fetchRate(target);
  }, []);

  const handleConvert = () => fetchRate(target);

  const monthly  = stats.totalMonthly;
  const yearly   = stats.totalYearly;
  const converted = rate ? (monthly * rate).toFixed(2) : null;
  const convertedYearly = rate ? (yearly * rate).toFixed(2) : null;

  return (
    <main className="main-content">
      <div className="page-heading">
        <h2 className="section-title">
          Currency <span className="section-title-gold">Converter</span>
        </h2>
        <p className="page-subheading">
          Convert your subscription costs into any currency using live exchange rates.
        </p>
      </div>

      {/* API Panel */}
      <div className="converter-card">
        <div className="converter-form">
          <div className="form-group">
            <label>Convert from (INR) to:</label>
            <select
              className="sort-select"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
            >
              {Object.entries(currencies).map(([code, name]) => (
                <option key={code} value={code}>
                  {code} — {name}
                </option>
              ))}
            </select>
          </div>
          <button
            className="btn-primary"
            onClick={handleConvert}
            disabled={loading}
          >
            {loading ? "Fetching..." : "Convert Now"}
          </button>
        </div>

        {error && <p className="form-error">{error}</p>}

        {rate && (
          <div className="rate-display">
            <div className="rate-badge">
              1 INR = {rate.toFixed(6)} {target}
            </div>
            {lastFetched && (
              <span className="rate-time">Last updated: {lastFetched}</span>
            )}
          </div>
        )}
      </div>

      {/* Conversion results */}
      {rate && subs.length > 0 && (
        <>
          <div className="converter-stats">
            <div className="cstat-card">
              <p className="cstat-label">Monthly Total (INR)</p>
              <p className="cstat-value">₹{monthly.toFixed(2)}</p>
            </div>
            <div className="cstat-arrow">→</div>
            <div className="cstat-card cstat-highlight">
              <p className="cstat-label">Monthly Total ({target})</p>
              <p className="cstat-value">{target} {converted}</p>
            </div>
            <div className="cstat-card">
              <p className="cstat-label">Annual Total (INR)</p>
              <p className="cstat-value">₹{yearly.toFixed(2)}</p>
            </div>
            <div className="cstat-arrow">→</div>
            <div className="cstat-card cstat-highlight">
              <p className="cstat-label">Annual Total ({target})</p>
              <p className="cstat-value">{target} {convertedYearly}</p>
            </div>
          </div>

          {/* Per-subscription breakdown */}
          <section className="analytics-section">
            <h3 className="subsection-title">Per-Subscription in {target}</h3>
            <div className="breakdown-table-wrap">
              <table className="breakdown-table">
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>INR / month</th>
                    <th>{target} / month</th>
                    <th>{target} / year</th>
                  </tr>
                </thead>
                <tbody>
                  {subs.map((s) => (
                    <tr key={s.id}>
                      <td>{s.name}</td>
                      <td>₹{Number(s.cost).toFixed(2)}</td>
                      <td>{(Number(s.cost) * rate).toFixed(2)}</td>
                      <td>{(Number(s.cost) * rate * 12).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {subs.length === 0 && (
        <div className="empty-state">
          <span>◇</span>
          <p>Add subscriptions from the Dashboard to see converted costs.</p>
        </div>
      )}
    </main>
  );
}