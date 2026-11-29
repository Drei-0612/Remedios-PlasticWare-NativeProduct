import * as salesTrendService from '../services/salesTrendService.js';

export const getTrend = async (req, res) => {
  try {
    res.status(200).json(await salesTrendService.fetchTrend(req.query.year, req.query.month));
  } catch (error) {
    if (!error.statusCode) console.error(error);
    res.status(error.statusCode || 500).json({
      error: error.statusCode ? error.message : 'Internal Server Error',
    });
  }
};
