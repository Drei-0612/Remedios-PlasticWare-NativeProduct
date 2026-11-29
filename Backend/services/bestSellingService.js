import * as bestSellingModel from '../models/bestSellingModel.js';

const parsePart = (value, fallback) => {
  if (value === undefined || value === null) return fallback;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed === '') return fallback;
    if (!/^\d+$/.test(trimmed)) return NaN;
    return Number(trimmed);
  }
  if (typeof value === 'number') return value;
  return NaN;
};

const dateRange = (year, month) => {
  const now = new Date();
  const y = parsePart(year, now.getFullYear());
  const m = parsePart(month, now.getMonth() + 1);
  if (!Number.isInteger(y) || y < 2000 || y > 2100 || !Number.isInteger(m) || m < 1 || m > 12) {
    const error = new Error('Year and month must be valid.');
    error.statusCode = 400;
    throw error;
  }
  const start = new Date(Date.UTC(y, m - 1, 1));
  const end = new Date(Date.UTC(y, m, 1));
  const sqlDate = (date) => date.toISOString().slice(0, 10);
  return { from: sqlDate(start), to: sqlDate(end) };
};

export const fetchTopProducts = async (year, month) => {
  const range = dateRange(year, month);
  const topProducts = await bestSellingModel.fetchTopProducts(range.from, range.to);
  return { topProducts: topProducts.map((row) => ({ ...row, units: Number(row.units) })) };
};
