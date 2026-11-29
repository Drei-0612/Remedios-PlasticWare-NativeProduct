import pool from '../config/db.js';

export const fetchSummary = async (from, to) => {
  const [[row]] = await pool.query(`
    SELECT
      (SELECT COALESCE(SUM(total_amount), 0) FROM sale WHERE sale_type = 'direct' AND sale_date >= ? AND sale_date < ?) +
      (SELECT COALESCE(SUM(total_amount), 0) FROM customer_order WHERE order_status = 'Completed' AND order_date >= ? AND order_date < ?) AS revenue,
      (SELECT COALESCE(SUM(sd.quantity), 0) FROM sale_details sd JOIN sale s ON s.sale_id = sd.sale_id WHERE s.sale_type = 'direct' AND s.sale_date >= ? AND s.sale_date < ?) +
      (SELECT COALESCE(SUM(od.quantity), 0) FROM order_details od JOIN customer_order co ON co.order_id = od.order_id WHERE co.order_status = 'Completed' AND co.order_date >= ? AND co.order_date < ?) AS units,
      (SELECT COUNT(*) FROM sale WHERE sale_type = 'direct' AND sale_date >= ? AND sale_date < ?) +
      (SELECT COUNT(*) FROM customer_order WHERE order_status = 'Completed' AND order_date >= ? AND order_date < ?) AS transactions
  `, [from,to,from,to,from,to,from,to,from,to,from,to]);
  return { revenue: Number(row.revenue), units: Number(row.units), transactions: Number(row.transactions) };
};

export const fetchOrderStatus = async (from, to) => {
  const [rows] = await pool.query(`
    SELECT order_status AS status, COUNT(*) AS count FROM customer_order
    WHERE order_date >= ? AND order_date < ? GROUP BY order_status
  `, [from, to]);
  return rows;
};
