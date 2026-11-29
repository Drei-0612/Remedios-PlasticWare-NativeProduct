export function formatPeso(amount) {
  const value = Number.isFinite(Number(amount)) ? Number(amount) : 0;
  return '₱' + value.toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

// "2026-11-26T14:05:00" or "2026-11-26" or "2026-11-26 14:05"
const toDate = (value) => {
  if (!value) return new Date();
  return new Date(String(value).replace(' ', 'T'));
};

export function formatDateTime(value) {
  return toDate(value).toLocaleString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });
}

export function formatDate(value) {
  return toDate(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatPayment(method) {
  if (method === 'cash') return 'Pay at the Store';
  if (method === 'gcash') return 'GCash';
  return method;
}

// Order statuses used by the admin's POS & Orders page: Pending -> Confirmed -> Completed, or Cancelled
export function normalizeStatus(status) {
  const s = String(status || '').toLowerCase();
  return ['pending', 'confirmed', 'completed', 'cancelled'].includes(s) ? s : 'pending';
}

export function getStatusMeta(rawStatus) {
  const status = normalizeStatus(rawStatus);

  if (status === 'confirmed') {
    return {
      key: 'confirmed', label: 'Confirmed', badgeClass: 'status-confirmed', stepIndex: 1,
      callout: 'Your order is confirmed. Store staff are preparing your items.',
      logText: 'Store confirmed your order and started preparing it.',
    };
  }
  if (status === 'completed') {
    return {
      key: 'completed', label: 'Completed', badgeClass: 'status-completed', stepIndex: 2,
      callout: 'Order completed. Thank you for shopping with us!',
      logText: 'Order completed at the store.',
    };
  }
  if (status === 'cancelled') {
    return {
      key: 'cancelled', label: 'Cancelled', badgeClass: 'status-voided', stepIndex: -1,
      callout: 'This order has been cancelled.',
      logText: 'Order was cancelled.',
    };
  }
  return {
    key: 'pending', label: 'Pending', badgeClass: 'status-pending', stepIndex: 0,
    callout:
      'Your order is waiting for the store to confirm it. This screen updates automatically when the store updates your order.',
    logText: 'Order placed. Waiting for store confirmation.',
  };
}

export const paymentStatusClass = {
  Unpaid: 'status-pending',
  Paid: 'status-completed',
  Refunded: 'status-voided',
};
