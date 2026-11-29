import express from 'express';
import * as bestSellingController from '../controllers/bestSellingController.js';

const bestSellingRoute = express.Router();
bestSellingRoute.get('/', bestSellingController.getTopProducts);

export default bestSellingRoute;
