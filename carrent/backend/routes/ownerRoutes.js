import express from "express";
import { getOwnerDashboard } from "../controllers/bookingController.js";
import { ownerOnly, protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/dashboard", protect, ownerOnly, getOwnerDashboard);

export default router;
