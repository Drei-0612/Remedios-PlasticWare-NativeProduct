import { formatDateTime, formatPayment, formatPeso, getStatusMeta, paymentStatusClass } from '../utils/format.js';

const ORDER_STEPS = [
  { key: 'pending', label: 'Pending' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'completed', label: 'Completed' },
];

const StatusPanel = ({ order }) => {
  const meta = getStatusMeta(order.order_status);
  const paymentText = `${formatPayment(order.payment_method)} · ${formatPeso(order.total_amount)}`;
  const paymentBadge = (
    <span className={`status-badge ${paymentStatusClass[order.payment_status] || ''}`}>
      {order.payment_status}
    </span>
  );

  if (meta.key === 'cancelled') {
    return (
      <div className="status-panel">
        <div className="status-panel-head">
          <div className="status-panel-title cancelled">{meta.label}</div>
          <div className="status-panel-sub">{paymentText} {paymentBadge}</div>
        </div>
        <div className="status-callout cancelled">{meta.callout}</div>
        <div className="status-timeline">
          <div className="timeline-row">
            <span className="timeline-time mono">{formatDateTime(order.updated_at || order.order_date)}</span>
            <span className="timeline-dot cancelled"></span>
            <span>{meta.logText}</span>
          </div>
        </div>
      </div>
    );
  }

  const rows = [
    <div className="timeline-row" key="placed">
      <span className="timeline-time mono">{formatDateTime(order.order_date)}</span>
      <span className="timeline-dot"></span>
      <span>Order placed. Waiting for store confirmation.</span>
    </div>,
  ];
  if (meta.stepIndex >= 1) {
    rows.unshift(
      <div className="timeline-row" key="update">
        <span className="timeline-time mono">{formatDateTime(order.updated_at || order.order_date)}</span>
        <span className="timeline-dot"></span>
        <span>{meta.logText}</span>
      </div>
    );
  }

  return (
    <div className="status-panel">
      <div className="status-panel-head">
        <div className="status-panel-title">{meta.label}</div>
        <div className="status-panel-sub">{paymentText} {paymentBadge}</div>
      </div>

      <div className="progress-track">
        {ORDER_STEPS.map((step, index) => {
          let cls = 'progress-step';
          if (index < meta.stepIndex) cls += ' done';
          if (index === meta.stepIndex) cls += ' current';
          return (
            <div className={cls} key={step.key}>
              <span className="step-dot"></span>
              <span className="step-label">{step.label}</span>
            </div>
          );
        })}
      </div>

      <div className="status-callout">{meta.callout}</div>
      <div className="status-timeline">{rows}</div>
    </div>
  );
};

export default StatusPanel;
