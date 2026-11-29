import { useState } from 'react';
import { formatPeso } from '../utils/format.js';


const CheckoutModal = ({ lines, totals, voucher, onClose, onPlaceOrder }) => {
  const [name, setName] = useState('');
  const [method, setMethod] = useState('cash');
  const [ref, setRef] = useState('');
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');

  const isGcash = method === 'gcash';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    setPlacing(true);
    setError('');
    try {
      await onPlaceOrder(name.trim(), method, ref.trim());
    } catch (err) {
      setError(err.message || 'Could not place your order.');
      setPlacing(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <div className="modal-header">
          <h2>Checkout</h2>
          <button type="button" className="icon-close" title="Close" onClick={onClose}>&times;</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">

            {/* Customer name */}
            <div className="field-group">
              <label htmlFor="checkout-name">Your Name *</label>
              <input
                id="checkout-name"
                className="text-input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Juan dela Cruz"
                maxLength={150}
                required
              />
            </div>

            <div className="field-group">
              <label>Items to Check Out</label>
              <div className="checkout-items-list">
                {lines.map(({ product, quantity, pricing }) => (
                  <div className="checkout-item-row" key={product.id}>
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="checkout-item-thumb" />
                    ) : (
                      <span className="checkout-item-thumb product-initial">{product.name[0]?.toUpperCase()}</span>
                    )}
                    <div className="checkout-item-info">
                      <div className="checkout-item-name">{product.name}</div>
                      <div className="checkout-item-sub mono">
                        {quantity} &times; {formatPeso(product.price)}
                        {pricing?.discount > 0 && ` (-${formatPeso(pricing.discount)})`}
                      </div>
                    </div>
                    <div className="checkout-item-total mono">
                      {formatPeso(pricing ? pricing.total : product.price * quantity)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-total-box">
              <div>
                <div className="small-label">Order Summary</div>
                <div className="summary-sub">
                  {totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'}
                  {totals.discount > 0 && ` · you save ${formatPeso(totals.discount)}`}
                  {voucher?.applied && ` · voucher ${voucher.code}`}
                </div>
              </div>
              <div className="big-total mono">{formatPeso(totals.total)}</div>
            </div>

            <div className="field-group">
              <label>Payment Method *</label>
              <div className="payment-options">
                <button
                  type="button"
                  className={`payment-option ${method === 'cash' ? 'active' : ''}`}
                  onClick={() => setMethod('cash')}
                >
                  <strong>Pay at the Store</strong>
                  <span>Pay cash at the store counter</span>
                </button>
                <button
                  type="button"
                  className={`payment-option ${isGcash ? 'active' : ''}`}
                  onClick={() => setMethod('gcash')}
                >
                  <strong>GCash</strong>
                  <span>Scan the store QR code</span>
                </button>
              </div>
              <p className="payment-hint">
                {isGcash
                  ? 'Scan the GCash QR code below, pay the exact amount, then enter the reference number.'
                  : 'Pay at the store counter to complete your walk-in purchase.'}
              </p>
            </div>

            {isGcash && (
              <div className="gcash-qr-box">
                <div className="gcash-qr-title">Scan GCash QR Code</div>
                <img src="/images/gcash-qr.jpg" alt="Store GCash QR Code" className="gcash-qr-img" />
                <div className="gcash-qr-note">
                  Amount to pay: <strong className="mono">{formatPeso(totals.total)}</strong>
                </div>
                <div className="field-group gcash-ref">
                  <label>GCash Reference Number *</label>
                  <input
                    className="text-input"
                    value={ref}
                    onChange={(e) => setRef(e.target.value)}
                    placeholder="e.g. 1234567890123"
                    maxLength={100}
                    required
                  />
                </div>
              </div>
            )}

            {error && <div className="form-error">{error}</div>}
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={placing}>
              {placing ? 'Placing Order...' : 'Place Order'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutModal;
