import express from "express";
import {
    cancelBooking,
    createBooking,
    getMyBookings,
    getOwnerBookings,
    updateBookingStatus
} from "../controllers/bookingController.js";
import { ownerOnly, protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, createBooking);
router.get("/mine", protect, getMyBookings);
router.get("/owner", protect, ownerOnly, getOwnerBookings);
router.patch("/:id/status", protect, ownerOnly, updateBookingStatus);
router.delete("/:id", protect, cancelBooking);

export default router;
