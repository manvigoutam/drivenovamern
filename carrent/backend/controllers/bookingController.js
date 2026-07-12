import Booking from "../models/booking.js";
import Car from "../models/car.js";

const activeBookingFilter = {
    status: { $in: ["pending", "confirmed"] }
};

const getRentalDays = (pickupDate, returnDate) => {
    const pickup = new Date(pickupDate);
    const drop = new Date(returnDate);
    const diff = drop.getTime() - pickup.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

const hasDateOverlap = (pickupDate, returnDate) => ({
    pickupDate: { $lt: returnDate },
    returnDate: { $gt: pickupDate }
});

export const refreshCarAvailability = async (carId) => {
    const activeBooking = await Booking.findOne({
        car: carId,
        ...activeBookingFilter
    });

    return Car.findByIdAndUpdate(
        carId,
        { isAvailable: !activeBooking },
        { new: true }
    );
};

const syncCarsAvailability = async (carIds) => {
    if (!carIds.length) return [];

    const bookedCarIds = await Booking.distinct("car", {
        car: { $in: carIds },
        ...activeBookingFilter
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

    return bookedCarIds.map((id) => id.toString());
};

export const createBooking = async (req, res) => {
    try {
        const {
            carId,
            pickupDate,
            returnDate,
            paymentMethod = "cash",
            paymentOrderId,
            paymentId,
            paymentSignature
        } = req.body;
        const car = await Car.findById(carId);

        if (!car || !car.isAvailable) {
            return res.status(404).json({ message: "Car is not available" });
        }

        const rentalDays = getRentalDays(pickupDate, returnDate);
        if (!pickupDate || !returnDate || rentalDays <= 0) {
            return res.status(400).json({ message: "Please choose a valid pickup and return date" });
        }

        const overlap = await Booking.findOne({
            car: car._id,
            ...activeBookingFilter,
            ...hasDateOverlap(pickupDate, returnDate)
        });

        if (overlap) {
            return res.status(409).json({ message: "Car is already booked for these dates" });
        }

        const booking = await Booking.create({
            car: car._id,
            user: req.user._id,
            owner: car.owner,
            pickupDate,
            returnDate,
            totalPrice: rentalDays * car.priceperDay,
            payment: paymentMethod === "online" ? "online" : "offline",
            paymentMethod,
            paymentStatus: paymentMethod === "online" ? "paid" : "pending",
            paymentOrderId,
            paymentId,
            paymentSignature
        });

        car.isAvailable = false;
        await car.save();

        res.status(201).json({ message: "Booking created successfully", booking });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id })
            .populate("car")
            .sort({ createdAt: -1 });

        res.json({ bookings });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!booking) {
            return res.status(404).json({ message: "Booking not found" });
        }

        booking.status = "cancelled";
        await booking.save();
        await refreshCarAvailability(booking.car);

        res.json({ message: "Booking cancelled successfully", booking });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getOwnerBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ owner: req.user._id })
            .populate("car")
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        res.json({ bookings });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;
        if (!["pending", "confirmed", "cancelled", "completed"].includes(status)) {
            return res.status(400).json({ message: "Invalid booking status" });
        }

        const booking = await Booking.findOneAndUpdate(
            { _id: req.params.id, owner: req.user._id },
            { status },
            { new: true }
        ).populate("car").populate("user", "name email");

        if (!booking) {
            return res.status(404).json({ message: "Booking not found" });
        }

        await refreshCarAvailability(booking.car._id);

        res.json({ message: "Booking status updated", booking });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getOwnerDashboard = async (req, res) => {
    try {
        const cars = await Car.find({ owner: req.user._id });
        const carIds = cars.map((car) => car._id);
        const bookedCarIds = await syncCarsAvailability(carIds);
        const bookings = await Booking.find({ owner: req.user._id })
            .populate("car")
            .sort({ createdAt: -1 });

        const activeBookings = bookings.filter((booking) => ["pending", "confirmed"].includes(booking.status));
        const revenueBookings = bookings.filter((booking) => booking.status !== "cancelled");

        res.json({
            totalCars: cars.length,
            totalBookings: activeBookings.length,
            pendingBookings: bookings.filter((booking) => booking.status === "pending").length,
            completedBookings: bookings.filter((booking) => booking.status === "completed").length,
            confirmedBookings: bookings.filter((booking) => booking.status === "confirmed").length,
            availableCars: cars.length - bookedCarIds.length,
            bookedCars: bookedCarIds.length,
            recentBookings: bookings.slice(0, 5),
            monthlyRevenue: revenueBookings.reduce((total, booking) => total + booking.totalPrice, 0)
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
