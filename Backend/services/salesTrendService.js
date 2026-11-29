import * as salesTrendModel from '../models/salesTrendModel.js';
import { getMonthRange } from '../utils/analyticsDateRange.js';

export const fetchTrend = async (year, month) => {
  const range = getMonthRange(year, month);
  const [trend, dailyTrend] = await Promise.all([
    salesTrendModel.fetchTrend(range.from, range.to, range.previousFrom, range.from),
    salesTrendModel.fetchDailyTrend(range.from, range.to, range.previousFrom, range.from),
  ]);
  const daysInMonth = new Date(Date.UTC(range.year, range.month, 0)).getUTCDate();
  return {
    trend: [0, 1, 2, 3, 4].map((bucket) => ({
      week: bucket + 1,
      revenue: Number(trend.find((row) => Number(row.period) === 0 && Number(row.bucket) === bucket)?.revenue || 0),
      previousRevenue: Number(trend.find((row) => Number(row.period) === 1 && Number(row.bucket) === bucket)?.revenue || 0),
    })),
    dailyTrend: Array.from({ length: daysInMonth }, (_, index) => ({
      day: index + 1,
      revenue: Number(dailyTrend.find((row) => Number(row.period) === 0 && Number(row.day) === index + 1)?.revenue || 0),
      previousRevenue: Number(dailyTrend.find((row) => Number(row.period) === 1 && Number(row.day) === index + 1)?.revenue || 0),
    })),
  };
};
