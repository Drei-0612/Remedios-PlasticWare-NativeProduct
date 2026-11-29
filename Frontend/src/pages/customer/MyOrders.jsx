import { useState } from 'react';
import { formatDate, formatPeso, getStatusMeta, normalizeStatus } from '../../utils/format.js';
import ReceiptModal from '../../components/ReceiptModal.jsx';

const STATUS_OPTIONS = [
  { key: 'all',       label: 'All Statuses' },
  { key: 'pending',   label: 'Pending' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'completed', label: 'Completed' },
  { key: 'cancelled', label: 'Cancelled' },
];

const MyOrders = ({ orders, loading, lastPlacedOrder, onDismissBanner, itemsCache, onToggle }) => {
  const [filter, setFilter]       = useState('all');
  const [search, setSearch]       = useState('');
  const [viewingOrder, setViewing] = useState(null);

  const term = search.trim().toLowerCase();

  const matches = orders.filter((o) => {
    const status = normalizeStatus(o.order_status);
    if (filter !== 'all' && status !== filter) return false;
    if (!term) return true;
    return (o.order_no || '').toLowerCase().includes(term);
  });

  const openReceipt = (order) => {
    setViewing(order);
    onToggle(order.order_id); // triggers item load in App
  };

  let bannerText = '';
  if (lastPlacedOrder) {
    const pay =
      lastPlacedOrder.payment_method === 'gcash'
        ? `GCash payment of ${formatPeso(lastPlacedOrder.total_amount)} noted. The store will verify it.`
        : `Please prepare ${formatPeso(lastPlacedOrder.total_amount)} at the store counter.`;
    bannerText = `Order ${lastPlacedOrder.order_no} placed! ${pay}`;
  }

  return (
    <section>
      <div className="orders-page-head">
        <h1>My Orders</h1>
        <button type="button" className="btn btn-primary" onClick={() => window.dispatchEvent(new CustomEvent('go-shop'))}>
          Continue Shopping
        </button>
      </div>

      {lastPlacedOrder && (
        <div className="order-banner">
          <span>{bannerText}</span>
          <button type="button" className="banner-close" onClick={onDismissBanner}>Dismiss</button>
        </div>
      )}

      <div className="orders-table-wrap">
        <div className="orders-toolbar">
          <select
            className="status-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            {STATUS_OPTIONS.map((o) => (
              <option key={o.key} value={o.key}>{o.label}</option>
            ))}
          </select>
          <input
            type="search"
            className="text-input orders-search-input"
            placeholder="Search order #..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="orders-empty">Loading orders...</div>
        ) : matches.length === 0 ? (
          <div className="orders-empty">No orders found.</div>
        ) : (
          <table className="orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Order Date</th>
                <th>Items</th>
                <th>Total Amount</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {matches.map((o) => {
                const meta = getStatusMeta(o.order_status);
                return (
                  <tr key={o.order_id}>
                    <td className="order-id-cell mono">{o.order_no}</td>
                    <td>{formatDate(o.order_date)}</td>
                    <td>{o.item_count}</td>
                    <td className="mono">{formatPeso(o.total_amount)}</td>
                    <td><span className={`status-badge ${meta.badgeClass}`}>{meta.label}</span></td>
                    <td>
                      <button
                        type="button"
                        className="view-btn"
                        onClick={() => openReceipt(o)}
                      >
                        🧾 View
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {viewingOrder && (
        <ReceiptModal
          order={viewingOrder}
          items={itemsCache[viewingOrder.order_id]}
          onClose={() => setViewing(null)}
        />
      )}
    </section>
  );
};

export default MyOrders;
