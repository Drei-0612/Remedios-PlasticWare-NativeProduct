import { discountLabel } from '../utils/promo.js';
import { formatDate } from '../utils/format.js';

const PromoStrip = ({ promotions, products }) => {
  const shown = promotions.filter((p) => p.status === 'Active' || p.status === 'Scheduled');
  if (shown.length === 0) return null;

  const appliesText = (p) => {
    if (p.code || p.applyTo === 'ALL') return p.code ? 'Valid on one item in your order' : 'All products';
    const names = p.productIds
      .map((id) => products.find((x) => x.id === id)?.name)
      .filter(Boolean);
    return names.length ? names.join(', ') : 'Selected products';
  };

  const isVoucher = (p) => Boolean(p.code);

  return (
    <div className="promo-strip">
      {shown.map((p) => {
        const left = p.usageLimit > 0 ? p.usageLimit - p.used : null;
        const soon = p.status === 'Scheduled';
        const voucher = isVoucher(p);

        return (
          <div
            className={`promo-card2 ${soon ? 'promo-card2--soon' : ''} ${voucher ? 'promo-card2--voucher' : ''}`}
            key={p.id}
          >
            {/* top accent bar */}
            <div className="promo-card2-bar" />

            <div className="promo-card2-inner">
              {/* left: discount bubble */}
              <div className="promo-card2-bubble">
                <span className="promo-card2-value">{discountLabel(p)}</span>
                {soon && <span className="promo-card2-soon-dot">Soon</span>}
              </div>

              {/* right: details */}
              <div className="promo-card2-details">
                <div className="promo-card2-name">{p.name}</div>
                <div className="promo-card2-applies">{appliesText(p)}</div>

                {voucher && (
                  <div className="promo-card2-code-wrap">
                    <span className="promo-card2-code-label">Code</span>
                    <span className="promo-card2-code mono">{p.code}</span>
                  </div>
                )}

                <div className="promo-card2-footer">
                  <span className="promo-card2-date">
                    {soon ? `Starts ${formatDate(p.startDate)}` : `Until ${formatDate(p.endDate)}`}
                  </span>
                  {left !== null && !soon && (
                    <span className="promo-card2-left">{left} left</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default PromoStrip;
