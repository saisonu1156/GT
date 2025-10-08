import mongoose from "mongoose";

const ListingSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // User who uploaded the listing
  title: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  
  // Pricing Options
  pricePerHour: { type: Number }, // Price per hour (if applicable)
  pricePerDay: { type: Number }, // Price per day (if applicable)
  pricePerWeek: { type: Number }, // Price per week (if applicable)
  pricePerMonth: { type: Number }, // Newly added - Price per month (if applicable)
  securityDeposit: { type: Number, default: 0 }, // Newly added - Security deposit required
  
  pickupLocation: { type: [String], required: true },

  location: {
    city: String,
    state: String,
    country: String,
    zipCode: { type: String }, // Newly added - ZIP Code for precise location
    latitude: { type: Number }, // Newly added - Latitude coordinate
    longitude: { type: Number }, // Newly added - Longitude coordinate
  },
  
  availability: { type: Boolean, default: true },
  images: [String], // Array of image URLs

  // Features, Terms & Conditions, and Condition
  features: { type: [String], default: [] }, // List of features (e.g., "GPS", "Bluetooth")
  termsAndConditions: { type: String, required: true }, // Terms and conditions for renting
  condition: {
    type: String,
    enum: ["New", "Like New", "Used", "Damaged"],
    required: true,
  },

  // Ratings & Reviews with Likes & Dislikes
  ratings: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // User who gave rating
      rating: { type: Number, min: 1, max: 5 },
      review: String,
      date: { type: Date, default: Date.now },
      likes: { type: Number, default: 0 }, // Count of likes for this review
      dislikes: { type: Number, default: 0 }, // Count of dislikes for this review
    },
  ],

  // Newly added - Rental details
  maxRentalDuration: { type: Number, default: 30 }, // Maximum rental duration in days
  minRentalDuration: { type: Number, default: 1 }, // Minimum rental duration in days
  cancellationPolicy: { type: String, default: "Flexible" }, // Newly added - Cancellation policy

  // Newly added - Product Stats
  views: { type: Number, default: 0 }, // Count of how many times the listing has been viewed
  rentalCount: { type: Number, default: 0 }, // Number of times this item has been rented
  likes: { type: Number, default: 0 }, // Total likes for the product
  dislikes: { type: Number, default: 0 }, // Total dislikes for the product

  createdAt: { type: Date, default: Date.now },
});

const Listing = mongoose.model("Listing", ListingSchema);
export default Listing;
