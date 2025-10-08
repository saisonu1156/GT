import { config } from "dotenv";
import { connectDB } from "../lib/db.js";
import Listing from "../models/user.listings.js";

config();

const cloudinaryImageUrl = "https://res.cloudinary.com/dvp1bfgdy/image/upload/v1741023340/profile_pictures/";

const seedListings = [
  {
    owner: "67c9bb620fbceed6fa595133",
    title: "Tesla Model 3",
    category: "Car",
    description: "A well-maintained electric car with autopilot and premium interior.",
    pricePerHour: 25,
    pricePerDay: 150,
    pricePerWeek: 900,
    pickupLocation: ["San Francisco, CA"],
    location: { city: "San Francisco", state: "CA", country: "USA", zipCode: "94103", latitude: 37.7749, longitude: -122.4194 },
    availability: true,
    images: [`${cloudinaryImageUrl}tesla1.jpg`, `${cloudinaryImageUrl}tesla2.jpg`],
    features: ["Autopilot", "Sunroof", "Bluetooth"],
    termsAndConditions: "Driver must be 25+ years old with a valid license.",
    condition: "Like New",
    ratings: [],
    views: 154,
    rentalCount: 10,
    likes: 45,
    dislikes: 3,
  },
  {
    owner: "67c9bb620fbceed6fa595133",
    title: "GoPro Hero 11",
    category: "Camera",
    description: "4K action camera with waterproof capabilities.",
    pricePerDay: 15,
    pickupLocation: ["Los Angeles, CA"],
    location: { city: "Los Angeles", state: "CA", country: "USA", zipCode: "90001", latitude: 34.0522, longitude: -118.2437 },
    availability: true,
    images: [`${cloudinaryImageUrl}gopro1.jpg`, `${cloudinaryImageUrl}gopro2.jpg`],
    features: ["Waterproof", "4K Recording", "Slow Motion"],
    termsAndConditions: "Handle with care. Return in original packaging.",
    condition: "New",
    ratings: [],
    views: 87,
    rentalCount: 5,
    likes: 30,
    dislikes: 1,
  },
  {
    owner: "67c9bb620fbceed6fa595133",
    title: "MacBook Pro M2",
    category: "Laptop",
    description: "Powerful laptop with M2 chip, 16GB RAM, and Retina Display.",
    pricePerDay: 50,
    pickupLocation: ["New York, NY"],
    location: { city: "New York", state: "NY", country: "USA", zipCode: "10001", latitude: 40.7128, longitude: -74.0060 },
    availability: true,
    images: [`${cloudinaryImageUrl}macbook1.jpg`, `${cloudinaryImageUrl}macbook2.jpg`],
    features: ["Retina Display", "Touch Bar", "Apple M2 Chip"],
    termsAndConditions: "No unauthorized modifications or software installations.",
    condition: "Like New",
    ratings: [],
    views: 210,
    rentalCount: 20,
    likes: 60,
    dislikes: 2,
  },
  {
    owner: "67c9bb620fbceed6fa595133",
    title: "Yamaha R15 Bike",
    category: "Motorcycle",
    description: "Sporty and fuel-efficient bike, ideal for city rides.",
    pricePerHour: 10,
    pricePerDay: 50,
    pickupLocation: ["Chicago, IL"],
    location: { city: "Chicago", state: "IL", country: "USA", zipCode: "60601", latitude: 41.8781, longitude: -87.6298 },
    availability: true,
    images: [`${cloudinaryImageUrl}yamaha1.jpg`, `${cloudinaryImageUrl}yamaha2.jpg`],
    features: ["ABS Brakes", "Fuel Efficiency", "Bluetooth Connectivity"],
    termsAndConditions: "Rider must have a valid motorcycle license.",
    condition: "Used",
    ratings: [],
    views: 95,
    rentalCount: 8,
    likes: 35,
    dislikes: 4,
  },
  {
    owner: "67c9bb810fbceed6fa595138",
    title: "Gaming PC",
    category: "Electronics",
    description: "High-performance gaming PC with RTX 4090 and 32GB RAM.",
    pricePerDay: 40,
    pickupLocation: ["Las Vegas, NV"],
    location: { city: "Las Vegas", state: "NV", country: "USA", zipCode: "89109", latitude: 36.1699, longitude: -115.1398 },
    availability: false,
    images: [`${cloudinaryImageUrl}pc1.jpg`, `${cloudinaryImageUrl}pc2.jpg`],
    features: ["RGB Lighting", "Liquid Cooling", "SSD Storage"],
    termsAndConditions: "No overclocking allowed.",
    condition: "Like New",
    ratings: [],
    views: 120,
    rentalCount: 15,
    likes: 50,
    dislikes: 5,
  },
  {
    owner: "67c9bb810fbceed6fa595138",
    title: "Sony PlayStation 5",
    category: "Gaming Console",
    description: "Latest PlayStation 5 with extra controllers and games.",
    pricePerDay: 20,
    pickupLocation: ["Austin, TX"],
    location: { city: "Austin", state: "TX", country: "USA", zipCode: "73301", latitude: 30.2672, longitude: -97.7431 },
    availability: true,
    images: [`${cloudinaryImageUrl}ps5-1.jpg`, `${cloudinaryImageUrl}ps5-2.jpg`],
    features: ["8K Support", "DualSense Controller", "Exclusive Games"],
    termsAndConditions: "Do not modify system software.",
    condition: "New",
    ratings: [],
    views: 180,
    rentalCount: 22,
    likes: 70,
    dislikes: 6,
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing listings before inserting new ones
    await Listing.deleteMany();

    // Insert listings
    await Listing.insertMany(seedListings);

    console.log("Listings seeded successfully ✅");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding listings ❌:", error);
    process.exit(1);
  }
};

// Call the function
seedDatabase();
