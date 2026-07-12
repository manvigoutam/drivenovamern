import express from "express";
import {
    addCar,
    deleteCar,
    getCarById,
    getCars,
    getOwnerCars,
    updateCarAvailability
} from "../controllers/carController.js";
import { ownerOnly, protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getCars);
router.get("/mine", protect, ownerOnly, getOwnerCars);
router.get("/:id", getCarById);
router.post("/", protect, ownerOnly, addCar);
router.patch("/:id/availability", protect, ownerOnly, updateCarAvailability);
router.delete("/:id", protect, ownerOnly, deleteCar);

export default router;
