import express from 'express';
import * as stockMovementController from '../controllers/stockMovementController.js';

const stockMovementRoute = express.Router();

stockMovementRoute.get('/',  stockMovementController.fetchAllStockMovements);
stockMovementRoute.post('/', stockMovementController.createStockMovement);

export default stockMovementRoute;
