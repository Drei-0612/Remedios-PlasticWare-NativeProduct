import pool from '../config/db.js';

export const fetchTrend = async (currentFrom, currentTo, previousFrom, previousTo) => {
  const [rows] = await pool.query(`
    SELECT period, bucket, SUM(amount) AS revenue FROM (
      SELECT 0 AS period, FLOOR((DAYOFMONTH(sale_date) - 1) / 7) AS bucket, total_amount AS amount
      FROM sale WHERE sale_type = 'direct' AND sale_date >= ? AND sale_date < ?
      UNION ALL
      SELECT 0, FLOOR((DAYOFMONTH(order_date) - 1) / 7), total_amount
      FROM customer_order WHERE order_status = 'Completed' AND order_date >= ? AND order_date < ?
      UNION ALL
      SELECT 1, FLOOR((DAYOFMONTH(sale_date) - 1) / 7), total_amount
      FROM sale WHERE sale_type = 'direct' AND sale_date >= ? AND sale_date < ?
      UNION ALL
      SELECT 1, FLOOR((DAYOFMONTH(order_date) - 1) / 7), total_amount
      FROM customer_order WHERE order_status = 'Completed' AND order_date >= ? AND order_date < ?
    ) sales GROUP BY period, bucket ORDER BY period, bucket
  `, [currentFrom, currentTo, currentFrom, currentTo, previousFrom, previousTo, previousFrom, previousTo]);
  return rows;
};

export const fetchDailyTrend = async (currentFrom, currentTo, previousFrom, previousTo) => {
  const [rows] = await pool.query(`
    SELECT period, day, SUM(amount) AS revenue FROM (
      SELECT 0 AS period, DAYOFMONTH(sale_date) AS day, total_amount AS amount
      FROM sale WHERE sale_type = 'direct' AND sale_date >= ? AND sale_date < ?
      UNION ALL
      SELECT 0, DAYOFMONTH(order_date), total_amount
      FROM customer_order WHERE order_status = 'Completed' AND order_date >= ? AND order_date < ?
      UNION ALL
      SELECT 1, DAYOFMONTH(sale_date), total_amount
      FROM sale WHERE sale_type = 'direct' AND sale_date >= ? AND sale_date < ?
      UNION ALL
      SELECT 1, DAYOFMONTH(order_date), total_amount
      FROM customer_order WHERE order_status = 'Completed' AND order_date >= ? AND order_date < ?
    ) sales GROUP BY period, day ORDER BY period, day
  `, [currentFrom, currentTo, currentFrom, currentTo, previousFrom, previousTo, previousFrom, previousTo]);
  return rows;
};
