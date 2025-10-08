import { config } from "dotenv";
import { connectDB } from "../lib/db.js";
import Order from "../models/user.order.js";

config();

const seedOrders = [
  {
    renter: "67c6c9f271049279c1b3d9c7",
    listing: "67c5f006e6f0ced3b6a413f5",
    lender: "67c5e83ff1cc8a9cec96df93",
    startDate: "2024-03-01",
    endDate: "2024-03-10",
    totalPrice: 1200,
    status: "accepted",
    paymentStatus: "paid"
  },
  {
    renter: "67c5e83ff1cc8a9cec96df93",
    listing: "67c5f006e6f0ced3b6a413f4",
    lender: "67c6c9f271049279c1b3d9c7",
    startDate: "2024-03-05",
    endDate: "2024-03-15",
    totalPrice: 2000,
    status: "completed",
    paymentStatus: "paid"
  },
  {
    renter: "67c6c9f271049279c1b3d9c7",
    listing: "67c5f006e6f0ced3b6a413f3",
    lender: "67c5e83ff1cc8a9cec96df93",
    startDate: "2024-02-20",
    endDate: "2024-03-02",
    totalPrice: 1500,
    status: "pending",
    paymentStatus: "unpaid"
  },
  {
    renter: "67c5e83ff1cc8a9cec96df93",
    listing: "67c5f006e6f0ced3b6a413f1",
    lender: "67c6c9f271049279c1b3d9c7",
    startDate: "2024-03-01",
    endDate: "2024-03-08",
    totalPrice: 1000,
    status: "rejected",
    paymentStatus: "unpaid"
  },
  {
    renter: "67c6c9f271049279c1b3d9c7",
    listing: "67c5f006e6f0ced3b6a413f2",
    lender: "67c5e83ff1cc8a9cec96df93",
    startDate: "2024-03-10",
    endDate: "2024-03-20",
    totalPrice: 2500,
    status: "accepted",
    paymentStatus: "paid"
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing orders before inserting new ones
    await Order.deleteMany();

    // Insert orders
    // await Order.insertMany(seedOrders);

    console.log("Orders seeded successfully ✅");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding orders ❌:", error);
    process.exit(1);
  }
};

// Call the function
seedDatabase();
