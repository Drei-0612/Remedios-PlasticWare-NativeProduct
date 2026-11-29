import CustomerValidationError from "../utils/customerValidationError.js";

const pad = (n) => String(n).padStart(2, "0");
export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
const round2 = (n) => Math.round(n * 100) / 100;


export const statusOf = (p, now = today()) => {
  if (p.disabled) return "Disabled";
  if (now > p.endDate || (p.usageLimit > 0 && p.used >= p.usageLimit)) return "Expired";
  if (now < p.startDate) return "Scheduled";
  return "Active";
};


const appliesTo = (p, product) =>
  Boolean(p.code) || p.applyTo === "ALL" || p.productIds.includes(product.id);

const offFor = (p, product, qty) => {
  const full = product.price * qty;
  return Math.min(
    full,
    p.type === "percent" ? (full * p.value) / 100 : p.value * (p.code ? 1 : qty),
  );
};


export const priceCart = (lines, promotions, voucherCode, now = today()) => {
  const typed = String(voucherCode ?? "").trim().toUpperCase();
  const live = promotions.filter((p) => statusOf(p, now) === "Active");

  
  const priced = lines.map(({ product, quantity }) => {
    let best = 0;
    let applied = null;
    live.forEach((p) => {
      if (p.code || !appliesTo(p, product)) return;
      const off = offFor(p, product, quantity);
      if (off > best) {
        best = off;
        applied = p;
      }
    });
    return { product, quantity, off: best, promo: applied };
  });

  
  let voucher = null;
  if (typed) {
    const found = promotions.find((p) => p.code === typed);
    if (!found) {
      voucher = { code: typed, ok: false, reason: "notfound", applied: false };
    } else if (statusOf(found, now) !== "Active") {
      voucher = {
        code: typed,
        ok: false,
        reason: statusOf(found, now).toLowerCase(),
        applied: false,
        name: found.name,
      };
    } else {
      let bestIndex = -1;
      let bestGain = 0;
      priced.forEach((line, i) => {
        const gain = offFor(found, line.product, line.quantity) - line.off;
        if (gain > bestGain) {
          bestGain = gain;
          bestIndex = i;
        }
      });
      if (bestIndex >= 0) {
        const line = priced[bestIndex];
        line.off = offFor(found, line.product, line.quantity);
        line.promo = found;
      }
      voucher = {
        code: typed,
        ok: true,
        reason: bestIndex >= 0 ? "" : "nobenefit", // valid, but the sale prices are already better
        applied: bestIndex >= 0,
        name: found.name,
        promotionId: found.id,
      };
    }
  }

  const outLines = priced.map(({ product, quantity, off, promo }) => {
    const subtotal = round2(product.price * quantity);
    const discount = round2(off);
    return {
      productId: product.id,
      quantity,
      unitPrice: product.price,
      subtotal,
      discount,
      total: round2(subtotal - discount),
      promotion: promo
        ? { id: promo.id, name: promo.name, type: promo.type, value: promo.value, code: promo.code }
        : null,
    };
  });

  const subtotal = round2(outLines.reduce((s, l) => s + l.subtotal, 0));
  const discount = round2(outLines.reduce((s, l) => s + l.discount, 0));
  return { lines: outLines, subtotal, discount, total: round2(subtotal - discount), voucher };
};


export const cleanCartItems = (rawItems) => {
  if (!Array.isArray(rawItems) || rawItems.length === 0)
    throw new CustomerValidationError("Your cart is empty!");

  const quantities = new Map();
  for (const item of rawItems) {
    const productId = Number(item?.productId);
    const quantity = Number(item?.quantity);
    if (!productId) throw new CustomerValidationError("Invalid product in cart!");
    if (!Number.isInteger(quantity) || quantity < 1)
      throw new CustomerValidationError("Quantity must be a whole number, 1 or more!");
    quantities.set(productId, (quantities.get(productId) || 0) + quantity);
  }
  return [...quantities.keys()]
    .sort((a, b) => a - b)
    .map((productId) => ({ productId, quantity: quantities.get(productId) }));
};
