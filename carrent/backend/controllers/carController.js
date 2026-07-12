import Car from "../models/car.js";
import Booking from "../models/booking.js";

const syncCarsAvailability = async (carIds) => {
    if (!carIds.length) return;

    const bookedCarIds = await Booking.distinct("car", {
        car: { $in: carIds },
        status: { $in: ["pending", "confirmed"] }
    });

    await Car.updateMany(
        { _id: { $in: carIds } },
        { isAvailable: true }
    );

    if (bookedCarIds.length) {
        await Car.updateMany(
            { _id: { $in: bookedCarIds } },
            { isAvailable: false }
        );
    }
};

export const getCars = async (req, res) => {
    try {
        const { search, location, category } = req.query;
        const allCarIds = await Car.distinct("_id");
        await syncCarsAvailability(allCarIds);
        const query = {};

        if (location) query.location = { $regex: location, $options: "i" };
        if (category) query.category = { $regex: category, $options: "i" };
        if (search) {
            query.$or = [
                { brand: { $regex: search, $options: "i" } },
                { model: { $regex: search, $options: "i" } },
                { category: { $regex: search, $options: "i" } },
                { fuel_type: { $regex: search, $options: "i" } },
                { transmission: { $regex: search, $options: "i" } },
                { location: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } }
            ];
        }

        const cars = await Car.find(query).sort({ displayOrder: 1, createdAt: 1 });
        res.json({ cars });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getCarById = async (req, res) => {
    try {
        const car = await Car.findById(req.params.id).populate("owner", "name email");

        if (!car) {
            return res.status(404).json({ message: "Car not found" });
        }

        await syncCarsAvailability([car._id]);
        const updatedCar = await Car.findById(req.params.id).populate("owner", "name email");
        res.json({ car: updatedCar });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const addCar = async (req, res) => {
    try {
        const car = await Car.create({
            owner: req.user._id,
            brand: req.body.brand,
            model: req.body.model,
            image: req.body.image,
            year: req.body.year,
            category: req.body.category,
            seating_capacity: req.body.seating_capacity,
            fuel_type: req.body.fuel_type,
            transmission: req.body.transmission,
            priceperDay: req.body.priceperDay || req.body.pricePerDay || req.body.PricePerDay,
            pricePerDay: req.body.priceperDay || req.body.pricePerDay || req.body.PricePerDay,
            location: req.body.location,
            description: req.body.description,
            isAvailable: req.body.isAvailable ?? true
        });

        res.status(201).json({ message: "Car added successfully", car });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getOwnerCars = async (req, res) => {
    try {
        const carIds = await Car.distinct("_id", { owner: req.user._id });
        await syncCarsAvailability(carIds);
        const cars = await Car.find({ owner: req.user._id }).sort({ displayOrder: 1, createdAt: 1 });
        res.json({ cars });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const updateCarAvailability = async (req, res) => {
    try {
        const car = await Car.findOneAndUpdate(
            { _id: req.params.id, owner: req.user._id },
            { isAvailable: req.body.isAvailable },
            { new: true }
        );

        if (!car) {
            return res.status(404).json({ message: "Car not found" });
        }

        res.json({ message: "Car availability updated", car });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteCar = async (req, res) => {
    try {
        const car = await Car.findOneAndDelete({ _id: req.params.id, owner: req.user._id });

        if (!car) {
            return res.status(404).json({ message: "Car not found" });
        }

        res.json({ message: "Car deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
