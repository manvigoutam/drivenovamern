import express from "express";
import { createPaymentOrder, verifyPayment } from "../controllers/paymentController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/order", protect, createPaymentOrder);
router.post("/verify", protect, verifyPayment);

export default router;
