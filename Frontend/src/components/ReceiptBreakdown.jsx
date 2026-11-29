import { STORE } from '../constants/store.js';
import { formatPayment, formatPeso } from '../utils/format.js';

// items === undefined while still loading
const ReceiptBreakdown = ({ order, items }) => {
  if (!items) {
    return (
      <div className="order-receipt-box">
        <div className="receipt-loading">Loading receipt items...</div>
      </div>
    );
  }

  const discount = items.reduce((sum, i) => sum + Number(i.discount_amount), 0);
  const subtotal = items.reduce((sum, i) => sum + Number(i.unit_price) * i.quantity, 0);

  return (
    <div className="order-receipt-box">
      {items.length === 0 ? (
        <div className="receipt-loading">No items recorded for this order.</div>
      ) : (
        items.map((item) => (
          <div key={item.id}>
            <div className="receipt-line-item">
              <span className="receipt-item-name">
                <strong className="mono">{item.quantity} &times;</strong> {item.product_name}{' '}
                <span className="receipt-item-unit mono">({formatPeso(item.unit_price)} each)</span>
              </span>
              <span className="mono">{formatPeso(Number(item.unit_price) * item.quantity)}</span>
            </div>
            {Number(item.discount_amount) > 0 && (
              <div className="receipt-line-item receipt-discount">
                <span className="receipt-item-name">
                  {item.promotion_name || 'Discount'}
                  {item.promotion_code ? ` (${item.promotion_code})` : ''}
                </span>
                <span className="mono">-{formatPeso(item.discount_amount)}</span>
              </div>
            )}
          </div>
        ))
      )}
      <div className="receipt-divider"></div>
      <div className="receipt-summary-row">
        <span>Subtotal</span>
        <span className="mono">{formatPeso(subtotal)}</span>
      </div>
      {discount > 0 && (
        <div className="receipt-summary-row receipt-discount">
          <span>Discount</span>
          <span className="mono">-{formatPeso(discount)}</span>
        </div>
      )}
      <div className="receipt-summary-row total">
        <span>Total</span>
        <span className="mono">{formatPeso(order.total_amount)}</span>
      </div>
      <div className="receipt-payment-note">
        Payment: <strong>{formatPayment(order.payment_method)}</strong>
        {order.payment_ref_no ? <> &middot; Ref: <span className="mono">{order.payment_ref_no}</span></> : null}
        {' '}&middot; {STORE.receiptFooter}
      </div>
    </div>
  );
};

export default ReceiptBreakdown;
