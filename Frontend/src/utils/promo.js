export function bestAutoDeal(product, promotions) {
  let best = null;
  promotions.forEach((p) => {
    if (p.status !== 'Active' || p.code) return;
    if (p.applyTo !== 'ALL' && !p.productIds.includes(product.id)) return;
    const off = Math.min(product.price, p.type === 'percent' ? (product.price * p.value) / 100 : p.value);
    if (!best || off > best.off) best = { promo: p, off };
  });
  if (!best) return null;
  return {
    promo: best.promo,
    off: best.off,
    salePrice: Math.round((product.price - best.off) * 100) / 100,
    label: best.promo.type === 'percent' ? `${best.promo.value}% OFF` : `₱${best.promo.value} OFF`,
  };
}

export const discountLabel = (p) => (p.type === 'percent' ? `${p.value}% OFF` : `₱${p.value} OFF`);

export const VOUCHER_MESSAGES = {
  notfound: 'That voucher code does not exist.',
  disabled: 'That voucher has been disabled.',
  scheduled: 'That voucher is not active yet.',
  expired: 'That voucher has expired or reached its usage limit.',
  nobenefit: 'Valid, but the sale prices in your cart are already better.',
};
