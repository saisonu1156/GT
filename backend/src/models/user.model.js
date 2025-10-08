import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
            unique: true, // Ensures no duplicate emails
            trim: true,
            match: [/.+@.+\..+/, "Please enter a valid email address"], // Basic email validation
        },
        fullName: {
            type: String,
            required: true,
            trim: true,
        },
        password: {
            type: String,
            required: true,
            minlength: 6,
        },
        phoneNumber: {
            type: String,
            unique: true,
            sparse: true, // Allows null values for users who don't provide a phone number
            match: [/^\d{10,15}$/, "Please enter a valid phone number"], // Basic phone number validation
        },
        profilepic: {
            type: String, // Storing image URL
            default: null,
        },
        role: {
            type: String,
            enum: ["renter", "lender"],
            required: true,
            default: "renter",
        },
        address: {
            street: String,
            city: String,
            state: String,
            zip: String,
            country: String,
        },
        wallet: {
            balance: { type: Number, default: 0 },
            transactionHistory: [
                {
                    type: { type: String, enum: ["deposit", "withdrawal", "payment"] },
                    amount: Number,
                    date: { type: Date, default: Date.now },
                },
            ],
        },
        settings: {
            notifications: { type: Boolean, default: true },
            darkMode: { type: Boolean, default: false },
            language: { type: String, default: "English" },
        },
        googleId: {
            type: String,
            unique: true,
            sparse: true, // Allows null values for non-Google users
        },
        ratings: [
            {
                user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // User who gave rating
                rating: { type: Number, min: 1, max: 5 },
                review: String,
                date: { type: Date, default: Date.now },
                likes: { type: Number, default: 0 }, // Count of likes
                dislikes: { type: Number, default: 0 }, // Count of dislikes
            },
        ],
        reportCount: {
            type: Number,
            default: 0, // Tracks how many times the user has been reported
        },
        isBlocked: {
            type: Boolean,
            default: false, // Indicates if the user is blocked from the platform
        },
        location: {
            latitude: { type: Number },
            longitude: { type: Number },
          },
        createdAt: { type: Date, default: Date.now },
    },
    {
        timestamps: true, // Automatically adds `createdAt` and `updatedAt` fields
    }
);

const User = mongoose.model("User", userSchema);

export default User;
