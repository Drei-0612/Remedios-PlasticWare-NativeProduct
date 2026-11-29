import { useState } from 'react';
import { formatPeso } from '../utils/format.js';
import { VOUCHER_MESSAGES } from '../utils/promo.js';


const CartPanel = ({
  lines, totals, voucher, onApplyVoucher, onRemoveVoucher,
  onChangeQty, onRemove, onClear, onCheckout, panelRef,
}) => {
  const [code, setCode] = useState('');
  const [checking, setChecking] = useState(false);

  const apply = async (e) => {
    e.preventDefault();
    if (!code.trim()) return;
    setChecking(true);
    await onApplyVoucher(code.trim());
    setChecking(false);
  };

  return (
    <aside ref={panelRef} className="card cart-panel">
      <div className="cart-head">
        <h2>Your Cart</h2>
        {lines.length > 0 && (
          <button type="button" className="link-btn" onClick={onClear}>Clear</button>
        )}
      </div>

      <div className="cart-list">
        {lines.length === 0 ? (
          <div className="cart-empty">
            Your cart is empty. Click <strong>Add to Cart</strong> on any product.
          </div>
        ) : (
          lines.map(({ product, quantity, pricing }) => (
            <div className="cart-row" key={product.id}>
              {product.image ? (
                <img src={product.image} alt={product.name} className="cart-thumb" />
              ) : (
                <span className="cart-thumb product-initial">{product.name[0]?.toUpperCase()}</span>
              )}
              <div className="cart-info">
                <div className="cart-item-name">{product.name}</div>
                <div className="cart-item-price mono">{formatPeso(product.price)} each</div>
                {pricing && pricing.discount > 0 && (
                  <div className="cart-discount">
                    {pricing.promotion?.name || 'Discount'}: -{formatPeso(pricing.discount)}
                  </div>
                )}
                <div className="cart-controls">
                  <div className="qty-box">
                    <button type="button" className="qty-btn" onClick={() => onChangeQty(product.id, -1)}>-</button>
                    <span className="qty-count mono">{quantity}</span>
                    <button
                      type="button"
                      className="qty-btn"
                      disabled={quantity >= product.stock}
                      onClick={() => onChangeQty(product.id, 1)}
                    >+</button>
                  </div>
                  <button type="button" className="link-btn" onClick={() => onRemove(product.id)}>
                    Remove
                  </button>
                </div>
              </div>
              <div className="cart-line-total mono">
                {formatPeso(pricing ? pricing.total : product.price * quantity)}
              </div>
            </div>
          ))
        )}
      </div>

      {lines.length > 0 && (
        <form className="voucher-box" onSubmit={apply}>
          {voucher?.applied || voucher?.reason === 'nobenefit' ? (
            <div className={`voucher-ok ${voucher.applied ? '' : 'muted'}`}>
              <span>
                <strong className="mono">{voucher.code}</strong>{' '}
                {voucher.applied ? 'applied' : VOUCHER_MESSAGES.nobenefit}
              </span>
              <button type="button" className="link-btn" onClick={() => { setCode(''); onRemoveVoucher(); }}>
                Remove
              </button>
            </div>
          ) : (
            <>
              <div className="voucher-row">
                <input
                  className="text-input"
                  placeholder="Voucher code"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  maxLength={14}
                />
                <button type="submit" className="btn btn-secondary" disabled={checking || !code.trim()}>
                  {checking ? '...' : 'Apply'}
                </button>
              </div>
              {voucher && !voucher.ok && (
                <div className="voucher-error">{VOUCHER_MESSAGES[voucher.reason] || 'Voucher cannot be used.'}</div>
              )}
            </>
          )}
        </form>
      )}

      <div className="cart-summary">
        <div className="summary-row">
          <span>Subtotal ({totals.itemCount} items)</span>
          <span className="mono">{formatPeso(totals.subtotal)}</span>
        </div>
        {totals.discount > 0 && (
          <div className="summary-row discount-row">
            <span>Discount</span>
            <span className="mono">-{formatPeso(totals.discount)}</span>
          </div>
        )}
        <div className="summary-row total-row">
          <span>Total</span>
          <span className="mono">{formatPeso(totals.total)}</span>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-full"
          disabled={lines.length === 0}
          onClick={onCheckout}
        >
          Checkout · {formatPeso(totals.total)}
        </button>
      </div>
    </aside>
  );
};

export default CartPanel;
