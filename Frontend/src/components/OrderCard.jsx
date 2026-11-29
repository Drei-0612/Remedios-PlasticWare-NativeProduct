import { formatDateTime, formatPeso, getStatusMeta } from '../utils/format.js';
import StatusPanel from './StatusPanel.jsx';
import ReceiptBreakdown from './ReceiptBreakdown.jsx';

const OrderCard = ({ order, expanded, items, onToggle }) => {
  const meta = getStatusMeta(order.order_status);
  const itemLabel = order.item_count === 1 ? '1 item' : `${order.item_count} items`;

  return (
    <article className="order-card">
      <button
        type="button"
        className="order-card-header"
        aria-expanded={expanded}
        onClick={() => onToggle(order.order_id)}
      >
        <div className="order-head-left">
          <div className="order-receipt-num mono">{order.order_no}</div>
          <div className="order-meta-line">
            {formatDateTime(order.order_date)} &middot; {itemLabel}
          </div>
        </div>
        <div className="order-head-right">
          <span className="order-total-amount mono">{formatPeso(order.total_amount)}</span>
          <span className={`status-badge ${meta.badgeClass}`}>{meta.label}</span>
          <span className="order-chevron">{expanded ? '\u25B2' : '\u25BC'}</span>
        </div>
      </button>

      {expanded && (
        <div className="order-card-body">
          <StatusPanel order={order} />
          <ReceiptBreakdown order={order} items={items} />
        </div>
      )}
    </article>
  );
};

export default OrderCard;
