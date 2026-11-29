import * as bestSellingService from '../services/bestSellingService.js';

export const getTopProducts = async (req, res) => {
  try {
    res.status(200).json(await bestSellingService.fetchTopProducts(req.query.year, req.query.month));
  } catch (error) {
    if (!error.statusCode) console.error(error);
    res.status(error.statusCode || 500).json({
      error: error.statusCode ? error.message : 'Internal Server Error',
    });
  }
};
