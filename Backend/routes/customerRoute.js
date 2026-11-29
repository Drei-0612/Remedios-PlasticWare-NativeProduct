import express from "express";
import * as customerController from "../controllers/customerController.js";

const customerRoute = express.Router();

customerRoute.get("/products", customerController.fetchProducts);
customerRoute.get("/promotions", customerController.fetchPromotions);

customerRoute.post("/quote", customerController.quoteCart);
customerRoute.get("/orders", customerController.fetchMyOrders);
customerRoute.get("/orders/:id", customerController.fetchMyOrder);
customerRoute.post("/orders", customerController.checkoutOrder);

export default customerRoute;
