import { config } from "dotenv";
import { connectDB } from "../lib/db.js";
import Users from  "../models/user.model.js";

config();

const ownerId = "67c6c9f271049279c1b3d9c7"; // Fixed Owner ID
const cloudinaryImageUrl = "https://res.cloudinary.com/dvp1bfgdy/image/upload/v1741023340/profile_pictures/dr4ofvg1oel4i9cn5rst.jpg";

const seedUsers=[
    {
      "email": "john.doe@example.com",
      "fullName": "John Doe",
      "password": "hashedpassword1",
      "phoneNumber": "1234567890",
      "role": "renter",
      "wallet": { "balance": 100 },
      "ratings": [],
      "reportCount": 0,
      "isBlocked": false
    },
    {
      "email": "jane.smith@example.com",
      "fullName": "Jane Smith",
      "password": "hashedpassword2",
      "phoneNumber": "9876543210",
      "role": "lender",
      "wallet": { "balance": 250 },
      "ratings": [],
      "reportCount": 2,
      "isBlocked": false
    },
    {
      "email": "michael.jones@example.com",
      "fullName": "Michael Jones",
      "password": "hashedpassword3",
      "phoneNumber": "1122334455",
      "role": "renter",
      "wallet": { "balance": 50 },
      "ratings": [
        {
          "user": "603d2149e13f9c001f62a8a1",
          "rating": 4,
          "review": "Good experience",
          "likes": 3,
          "dislikes": 1
        }
      ],
      "reportCount": 0,
      "isBlocked": false
    },
    {
      "email": "sarah.miller@example.com",
      "fullName": "Sarah Miller",
      "password": "hashedpassword4",
      "phoneNumber": "5566778899",
      "role": "lender",
      "wallet": { "balance": 400 },
      "ratings": [],
      "reportCount": 1,
      "isBlocked": false
    },
    {
      "email": "david.lee@example.com",
      "fullName": "David Lee",
      "password": "hashedpassword5",
      "phoneNumber": "6655443322",
      "role": "renter",
      "wallet": { "balance": 75 },
      "ratings": [],
      "reportCount": 0,
      "isBlocked": false
    },
    {
      "email": "olivia.brown@example.com",
      "fullName": "Olivia Brown",
      "password": "hashedpassword6",
      "phoneNumber": "4433221100",
      "role": "lender",
      "wallet": { "balance": 120 },
      "ratings": [
        {
          "user": "603d2149e13f9c001f62a8a2",
          "rating": 5,
          "review": "Highly recommend!",
          "likes": 10,
          "dislikes": 0
        }
      ],
      "reportCount": 0,
      "isBlocked": false
    },
    {
      "email": "william.jackson@example.com",
      "fullName": "William Jackson",
      "password": "hashedpassword7",
      "phoneNumber": "7788990011",
      "role": "renter",
      "wallet": { "balance": 30 },
      "ratings": [],
      "reportCount": 3,
      "isBlocked": true
    },
    {
      "email": "emma.harris@example.com",
      "fullName": "Emma Harris",
      "password": "hashedpassword8",
      "phoneNumber": "9988776655",
      "role": "lender",
      "wallet": { "balance": 500 },
      "ratings": [],
      "reportCount": 0,
      "isBlocked": false
    },
    {
      "email": "noah.martin@example.com",
      "fullName": "Noah Martin",
      "password": "hashedpassword9",
      "phoneNumber": "2233445566",
      "role": "renter",
      "wallet": { "balance": 20 },
      "ratings": [],
      "reportCount": 1,
      "isBlocked": false
    },
    {
      "email": "sophia.white@example.com",
      "fullName": "Sophia White",
      "password": "hashedpassword10",
      "phoneNumber": "3322110099",
      "role": "lender",
      "wallet": { "balance": 600 },
      "ratings": [
        {
          "user": "603d2149e13f9c001f62a8a3",
          "rating": 3,
          "review": "Decent service",
          "likes": 5,
          "dislikes": 2
        }
      ],
      "reportCount": 0,
      "isBlocked": false
    }
  ]
  

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing Userss before inserting new ones
    await Users.deleteMany();

    // Insert Userss
    // await Users.insertMany(seedUsers);

    console.log("Userss seeded successfully ✅");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding Userss ❌:", error);
    process.exit(1);
  }
};

// Call the function
seedDatabase();
