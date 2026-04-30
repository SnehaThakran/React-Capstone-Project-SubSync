import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { CHART_COLORS } from "../utils/helpers";
import { useState } from "react";

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="tooltip-label">{payload[0].name}</p>
        <p className="tooltip-value">₹{Number(payload[0].value).toFixed(2)}</p>
      </div>
    );
  }
  return null;
};

export default function AnalyticsChart({ data }) {
  const [view, setView] = useState("pie");

  if (!data || data.length === 0) {
    return (
      <div className="chart-empty">
        <span>📊</span>
        <p>Add subscriptions to see spending analytics</p>
      </div>
    );
  }

  // Aggregate by category for bar chart
  const categoryData = data.reduce((acc, sub) => {
    const cat = sub.category || "Other";
    const existing = acc.find((item) => item.name === cat);
    if (existing) {
      existing.cost += Number(sub.cost);
    } else {
      acc.push({ name: cat, cost: Number(sub.cost) });
    }
    return acc;
  }, []);

  return (
    <div className="chart-section">
      <div className="chart-header">
        <h2 className="section-title">📊 Spending Analytics</h2>
        <div className="chart-toggle">
          <button
            className={view === "pie" ? "toggle-btn active" : "toggle-btn"}
            onClick={() => setView("pie")}
          >
            By Service
          </button>
          <button
            className={view === "bar" ? "toggle-btn active" : "toggle-btn"}
            onClick={() => setView("bar")}
          >
            By Category
          </button>
        </div>
      </div>

      {view === "pie" ? (
        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
              data={data}
              dataKey="cost"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={110}
              innerRadius={55}
              paddingAngle={3}
              label={({ name, percent }) =>
                `${name} ${(percent * 100).toFixed(0)}%`
              }
              labelLine={true}
            >
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={CHART_COLORS[index % CHART_COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      ) : (
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={categoryData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" tick={{ fontSize: 13 }} />
            <YAxis tick={{ fontSize: 13 }} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="cost" radius={[6, 6, 0, 0]}>
              {categoryData.map((_, index) => (
                <Cell
                  key={`bar-cell-${index}`}
                  fill={CHART_COLORS[index % CHART_COLORS.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}