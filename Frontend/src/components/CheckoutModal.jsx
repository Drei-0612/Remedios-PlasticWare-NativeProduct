import { useState } from 'react';
import { formatPeso } from '../utils/format.js';
import qrCode from '../assets/QRCode.jpg';

const CheckoutModal = ({ lines, totals, voucher, onClose, onPlaceOrder }) => {
  const [name,    setName]    = useState('');
  const [method,  setMethod]  = useState('cash');
  const [ref,     setRef]     = useState('');
  const [placing, setPlacing] = useState(false);
  const [error,   setError]   = useState('');

  const isGcash = method === 'gcash';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) { setError('Please enter your name.'); return; }
    if (isGcash && !ref.trim()) { setError('Please enter your GCash reference number.'); return; }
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

        {/* ── Fixed header ── */}
        <div className="modal-header">
          <h2>Checkout</h2>
          <button type="button" className="icon-close" onClick={onClose}>&times;</button>
        </div>

        {/* ── Scrollable body ── */}
        <div className="modal-body">

          {/* Name */}
          <div className="field-group">
            <label htmlFor="co-name">Your Name *</label>
            <input
              id="co-name"
              className="text-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Juan dela Cruz"
              maxLength={150}
            />
          </div>

          {/* Items */}
          <div className="field-group">
            <label>Items to Check Out</label>
            <div className="checkout-items-list">
              {lines.map(({ product, quantity, pricing }) => (
                <div className="checkout-item-row" key={product.id}>
                  {product.image
                    ? <img src={product.image} alt={product.name} className="checkout-item-thumb" />
                    : <span className="checkout-item-thumb product-initial">{product.name[0]?.toUpperCase()}</span>
                  }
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

          {/* Order total */}
          <div className="order-total-box">
            <div>
              <div className="small-label">Order Summary</div>
              <div className="summary-sub">
                {totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'}
                {totals.discount > 0 && ` · save ${formatPeso(totals.discount)}`}
                {voucher?.applied && ` · voucher ${voucher.code}`}
              </div>
            </div>
            <div className="big-total mono">{formatPeso(totals.total)}</div>
          </div>

          {/* Payment method */}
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
                ? 'Scan the QR code, pay the exact amount, then enter the reference number.'
                : 'Pay at the store counter to complete your purchase.'}
            </p>
          </div>

          {/* GCash QR */}
          {isGcash && (
            <div className="gcash-qr-box">
              <img src={qrCode} alt="GCash QR Code" className="gcash-qr-img" />
              <div className="gcash-qr-name">LE***E C.</div>
              <div className="field-group gcash-ref">
                <label>GCash Reference Number *</label>
                <input
                  className="text-input"
                  value={ref}
                  onChange={(e) => setRef(e.target.value)}
                  placeholder="e.g. 1234567890123"
                  maxLength={100}
                />
              </div>
            </div>
          )}

          {error && <div className="form-error">{error}</div>}
        </div>

        {/* ── Fixed footer — always visible ── */}
        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={placing}
            onClick={handleSubmit}
          >
            {placing ? 'Placing Order...' : 'Place Order'}
          </button>
        </div>

      </div>
    </div>
  );
};

export default CheckoutModal;
