import pool from '../config/db.js';

export const fetchTopProducts = async (from, to) => {
  const [rows] = await pool.query(`
    SELECT product_id, product_name, SUM(quantity) AS units FROM (
      SELECT p.product_id, p.product_name, sd.quantity FROM sale_details sd
      JOIN sale s ON s.sale_id = sd.sale_id JOIN product p ON p.product_id = sd.product_id
      WHERE s.sale_type = 'direct' AND s.sale_date >= ? AND s.sale_date < ?
      UNION ALL
      SELECT p.product_id, p.product_name, od.quantity FROM order_details od
      JOIN customer_order co ON co.order_id = od.order_id JOIN product p ON p.product_id = od.product_id
      WHERE co.order_status = 'Completed' AND co.order_date >= ? AND co.order_date < ?
    ) sold GROUP BY product_id, product_name ORDER BY units DESC, product_name LIMIT 5
  `, [from, to, from, to]);
  return rows;
};
