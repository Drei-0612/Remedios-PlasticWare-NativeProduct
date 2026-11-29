import { useState } from "react";

function RevenueChart({ rows = [], mode }) {
  const safeRows = Array.isArray(rows) ? rows : [];
  const width = 600, height = 210, pad = 28;
  const max = Math.max(1, ...safeRows.flatMap((row) => [Number(row.revenue) || 0, Number(row.previousRevenue) || 0]));
  const points = (key) => safeRows.map((row, i) =>
    `${pad + i * (width - pad * 2) / Math.max(1, safeRows.length - 1)},${height - pad - (Number(row[key]) || 0) / max * (height - pad * 2)}`
  ).join(" ");
  return <svg className="analytics-chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={mode === "weekly" ? "Weekly revenue compared with previous month" : "Daily revenue compared with previous month"}>
    {[0, 1, 2, 3].map((line) => <line key={line} x1={pad} x2={width - pad} y1={pad + line * (height - pad * 2) / 3} y2={pad + line * (height - pad * 2) / 3} className="analytics-gridline" />)}
    <polyline points={points("previousRevenue")} className="analytics-line previous" />
    <polyline points={points("revenue")} className="analytics-line current" />
    {safeRows.filter((_, i) => mode === "weekly" || i % 5 === 0 || i === safeRows.length - 1).map((row) => {
      const index = safeRows.indexOf(row);
      return <text key={mode === "weekly" ? row.week : row.day} x={pad + index * (width - pad * 2) / Math.max(1, safeRows.length - 1)} y={height - 4} textAnchor="middle">{mode === "weekly" ? `Week ${row.week}` : row.day}</text>;
    })}
  </svg>;
}

export default function SalesTrends({ trend = [], dailyTrend = [] }) {
  const [chartMode, setChartMode] = useState("weekly");

  return (
    <article className="analytics-card analytics-wide">
      <h2>3.1.2 Sales trends</h2>
      <div className="analytics-chart-controls">
        <div className="analytics-legend"><span>Selected month</span><span>Previous month</span></div>
        <div role="group" aria-label="Chart interval">
          <button type="button" aria-pressed={chartMode === "weekly"} onClick={() => setChartMode("weekly")}>Weekly</button>
          <button type="button" aria-pressed={chartMode === "daily"} onClick={() => setChartMode("daily")}>Daily</button>
        </div>
      </div>
      <RevenueChart rows={chartMode === "weekly" ? trend : dailyTrend} mode={chartMode} />
    </article>
  );
}
