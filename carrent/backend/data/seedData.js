import bcrypt from "bcryptjs";
import Car from "../models/car.js";
import User from "../models/User.js";

export const OWNER_EMAIL = process.env.OWNER_EMAIL || "owner.admin@carrent.com";
export const OWNER_PASSWORD = process.env.OWNER_PASSWORD || "CarRentOwner@2026";

const defaultCars = [
    {
        brand: "Ferrari LaFerrari",
        model: "LaFerrari",
        image: "/seed-cars/car1.jpg",
        year: 2023,
        category: "Supercar",
        seating_capacity: 2,
        fuel_type: "Hybrid",
        transmission: "Automatic",
        priceperDay: 45000,
        location: "Chandigarh",
        description: "Flagship Ferrari hypercar for premium events, shoots, and luxury experiences."
    },
    {
        brand: "Ford Mustang GT",
        model: "GT",
        image: "/seed-cars/car2.jpg",
        year: 2023,
        category: "Sports",
        seating_capacity: 4,
        fuel_type: "Petrol",
        transmission: "Manual",
        priceperDay: 18000,
        location: "Mohali",
        description: "American muscle coupe with bold styling and a thrilling V8 drive."
    },
    {
        brand: "Mercedes-AMG GT",
        model: "AMG GT",
        image: "/seed-cars/car3.jpg",
        year: 2024,
        category: "Luxury Sports",
        seating_capacity: 2,
        fuel_type: "Petrol",
        transmission: "Automatic",
        priceperDay: 28000,
        location: "Chandigarh",
        description: "Refined Mercedes-AMG performance coupe with a premium cabin."
    },
    {
        brand: "BMW X5",
        model: "xDrive40i",
        image: "/seed-cars/car4.jpg",
        year: 2024,
        category: "Luxury SUV",
        seating_capacity: 5,
        fuel_type: "Petrol",
        transmission: "Automatic",
        priceperDay: 22000,
        location: "Kharar",
        description: "Premium BMW SUV for business travel, airport pickup, and family luxury rides."
    },
    {
        brand: "Audi A6",
        model: "Technology",
        image: "/seed-cars/car5.jpg",
        year: 2023,
        category: "Luxury Sedan",
        seating_capacity: 5,
        fuel_type: "Petrol",
        transmission: "Automatic",
        priceperDay: 16000,
        location: "Mohali",
        description: "Executive luxury sedan with a calm cabin and strong road presence."
    },
    {
        brand: "Range Rover Sport",
        model: "HSE",
        image: "/seed-cars/car6.jpg",
        year: 2024,
        category: "Luxury SUV",
        seating_capacity: 5,
        fuel_type: "Diesel",
        transmission: "Automatic",
        priceperDay: 32000,
        location: "Ropar",
        description: "Premium Range Rover SUV for weddings, VIP travel, and long luxury routes."
    },
    {
        brand: "BMW 7 Series",
        model: "740Li",
        image: "/seed-cars/car7.jpg",
        year: 2023,
        category: "Luxury Sedan",
        seating_capacity: 5,
        fuel_type: "Petrol",
        transmission: "Automatic",
        priceperDay: 30000,
        location: "Chandigarh",
        description: "Ultra-comfort chauffeur-class sedan for corporate and wedding bookings."
    },
    {
        brand: "Porsche Cayenne",
        model: "Cayenne",
        image: "/seed-cars/car8.jpg",
        year: 2024,
        category: "Performance SUV",
        seating_capacity: 5,
        fuel_type: "Petrol",
        transmission: "Automatic",
        priceperDay: 35000,
        location: "Mohali",
        description: "Sporty Porsche SUV with luxury comfort and powerful performance."
    },
    {
        brand: "Mercedes-Benz G-Class",
        model: "G 400d",
        image: "/seed-cars/car9.jpg",
        year: 2023,
        category: "Luxury SUV",
        seating_capacity: 5,
        fuel_type: "Diesel",
        transmission: "Automatic",
        priceperDay: 40000,
        location: "Kharar",
        description: "Iconic luxury SUV with commanding style for premium arrivals."
    },
    {
        brand: "Lamborghini Huracan",
        model: "Evo",
        image: "/seed-cars/car1.jpg",
        year: 2024,
        category: "Supercar",
        seating_capacity: 2,
        fuel_type: "Petrol",
        transmission: "Automatic",
        priceperDay: 52000,
        location: "Chandigarh",
        description: "Sharp Italian supercar for luxury events, premium shoots, and special occasions."
    },
    {
        brand: "Rolls-Royce Ghost",
        model: "Ghost",
        image: "/seed-cars/car5.jpg",
        year: 2023,
        category: "Ultra Luxury Sedan",
        seating_capacity: 5,
        fuel_type: "Petrol",
        transmission: "Automatic",
        priceperDay: 65000,
        location: "Mohali",
        description: "Ultra-luxury chauffeur sedan for VIP movement, weddings, and corporate arrivals."
    },
    {
        brand: "Bentley Bentayga",
        model: "V8",
        image: "/seed-cars/car6.jpg",
        year: 2024,
        category: "Ultra Luxury SUV",
        seating_capacity: 5,
        fuel_type: "Petrol",
        transmission: "Automatic",
        priceperDay: 58000,
        location: "Chandigarh",
        description: "Prestige SUV with handcrafted comfort for premium family and business trips."
    },
    {
        brand: "Maserati Levante",
        model: "GranSport",
        image: "/seed-cars/car8.jpg",
        year: 2023,
        category: "Luxury SUV",
        seating_capacity: 5,
        fuel_type: "Petrol",
        transmission: "Automatic",
        priceperDay: 34000,
        location: "Kharar",
        description: "Italian luxury SUV with sporty character and a refined premium interior."
    },
    {
        brand: "Jaguar F-Type",
        model: "R-Dynamic",
        image: "/seed-cars/car3.jpg",
        year: 2023,
        category: "Sports",
        seating_capacity: 2,
        fuel_type: "Petrol",
        transmission: "Automatic",
        priceperDay: 30000,
        location: "Ropar",
        description: "Stylish British sports car for weekend drives and luxury experiences."
    },
    {
        brand: "Audi R8",
        model: "V10 Plus",
        image: "/seed-cars/car2.jpg",
        year: 2023,
        category: "Supercar",
        seating_capacity: 2,
        fuel_type: "Petrol",
        transmission: "Automatic",
        priceperDay: 50000,
        location: "Mohali",
        description: "V10-powered Audi supercar for unforgettable premium drives."
    }
];

export const seedDefaultData = async () => {
    const password = await bcrypt.hash(OWNER_PASSWORD, 10);
    const owner = await User.findOneAndUpdate(
        { email: OWNER_EMAIL },
        {
            name: "CarRent Owner",
            email: OWNER_EMAIL,
            password,
            role: "owner"
        },
        { upsert: true, returnDocument: "after", setDefaultsOnInsert: true }
    );

    const oldOwner = await User.findOne({ email: "owner@carrent.com" });
    if (oldOwner) {
        await Car.updateMany({ owner: oldOwner._id }, { owner: owner._id });
    }

    let inserted = 0;
    for (const [index, car] of defaultCars.entries()) {
        const seedCarImages = defaultCars.map((item) => item.image);
        const existingCar = await Car.findOne({
            owner: owner._id,
            image: car.image,
            displayOrder: index + 1
        });
        const payload = {
            ...car,
            pricePerDay: car.priceperDay,
            owner: owner._id,
            displayOrder: index + 1,
            isAvailable: true
        };
        if (existingCar) {
            await Car.updateOne({ _id: existingCar._id }, payload);
        } else {
            const oldSeedCar = await Car.findOne({
                owner: owner._id,
                image: { $in: seedCarImages },
                displayOrder: { $exists: false }
            }).sort({ createdAt: 1 });
            if (oldSeedCar) {
                await Car.updateOne({ _id: oldSeedCar._id }, payload);
            } else {
                await Car.create(payload);
                inserted += 1;
            }
        }
    }

    console.log(`Default cars ready (${inserted} added)`);
};
