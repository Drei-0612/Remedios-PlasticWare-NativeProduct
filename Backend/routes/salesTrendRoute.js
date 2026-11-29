import express from 'express';
import * as salesTrendController from '../controllers/salesTrendController.js';

const salesTrendRoute = express.Router();
salesTrendRoute.get('/', salesTrendController.getTrend);

export default salesTrendRoute;
