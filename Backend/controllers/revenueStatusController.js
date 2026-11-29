import * as revenueStatusService from '../services/revenueStatusService.js';

export const getSummary = async (req, res) => {
  try {
    res.status(200).json(await revenueStatusService.fetchSummary(req.query.year, req.query.month));
  } catch (error) {
    if (!error.statusCode) console.error(error);
    res.status(error.statusCode || 500).json({
      error: error.statusCode ? error.message : 'Internal Server Error',
    });
  }
};
