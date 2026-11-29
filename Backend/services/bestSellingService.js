import * as bestSellingModel from '../models/bestSellingModel.js';
import { getMonthRange } from '../utils/analyticsDateRange.js';

export const fetchTopProducts = async (year, month) => {
  const range = getMonthRange(year, month);
  const topProducts = await bestSellingModel.fetchTopProducts(range.from, range.to);
  return { topProducts: topProducts.map((row) => ({ ...row, units: Number(row.units) })) };
};
