import express from 'express';
import * as inventoryController from '../controllers/inventoryController.js';

const inventoryRoute = express.Router();

inventoryRoute.get('/', inventoryController.fetchAllProducts);
inventoryRoute.post('/', inventoryController.createProduct);
inventoryRoute.put('/:id', inventoryController.editProduct);
inventoryRoute.delete('/:id', inventoryController.deleteProduct);
inventoryRoute.get('/summary',    inventoryController.getSummary);
inventoryRoute.get('/low-stock',  inventoryController.getLowStock);

export default inventoryRoute;
