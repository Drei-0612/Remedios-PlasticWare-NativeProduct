import * as revenueStatusModel from '../models/revenueStatusModel.js';
import { getMonthRange } from '../utils/analyticsDateRange.js';

export const fetchSummary = async (year, month) => {
  const range = getMonthRange(year, month);
  const [summary, orderStatus, previousSummary] = await Promise.all([
    revenueStatusModel.fetchSummary(range.from, range.to),
    revenueStatusModel.fetchOrderStatus(range.from, range.to),
    revenueStatusModel.fetchSummary(range.previousFrom, range.from),
  ]);
  return {
    summary: { ...summary, averageTransaction: summary.transactions ? summary.revenue / summary.transactions : 0 },
    previousSummary,
    orderStatus: ['Pending', 'Confirmed', 'Completed', 'Cancelled'].map((status) => ({
      status, count: Number(orderStatus.find((row) => row.status === status)?.count || 0),
    })),
  };
};
