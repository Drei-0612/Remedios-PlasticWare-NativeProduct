import express from 'express';
import * as revenueStatusController from '../controllers/revenueStatusController.js';

const revenueStatusRoute = express.Router();
revenueStatusRoute.get('/', revenueStatusController.getSummary);

export default revenueStatusRoute;
