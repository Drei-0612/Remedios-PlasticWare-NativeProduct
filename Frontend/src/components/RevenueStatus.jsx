import { useMemo } from "react";
import { fmtPrice } from "../constants/format";

export default function RevenueStatus({ summary, previousSummary, orderStatus }) {
  const safeSummary = { revenue: 0, units: 0, averageTransaction: 0, ...(summary || {}) };
  const safePrevious = { revenue: 0, ...(previousSummary || {}) };
  const safeStatuses = Array.isArray(orderStatus) ? orderStatus : [];
  const statusTotal = useMemo(() => safeStatuses.reduce((sum, row) => sum + (Number(row.count) || 0), 0), [safeStatuses]);

  return (
    <>
      <article className="analytics-card">
        <h2>3.1.3 Revenue and units sold</h2>
        <p className="analytics-metric-label">Completed transactions</p>
        <strong className="analytics-metric">{fmtPrice(safeSummary.revenue)}</strong>
        <p>{safeSummary.units} units sold</p>
        <p>Average transaction: {fmtPrice(safeSummary.averageTransaction)}</p>
        <p>Revenue vs previous month: {safePrevious.revenue ? `${(((Number(safeSummary.revenue) || 0) - safePrevious.revenue) / safePrevious.revenue * 100).toFixed(1)}%` : "—"}</p>
      </article>
      <article className="analytics-card">
        <h2>3.1.3 Order status</h2>
        <div className="analytics-status-total">{statusTotal}<small>orders</small></div>
        <ul className="analytics-status">
          {safeStatuses.map((row) => (
            <li key={row.status}>
              <span><i className={`status-dot status-${row.status.toLowerCase()}`} />{row.status}</span>
              <strong>{row.count}{statusTotal ? ` (${Math.round(row.count / statusTotal * 100)}%)` : ""}</strong>
            </li>
          ))}
        </ul>
      </article>
    </>
  );
}
