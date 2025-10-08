import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import {
  allListings,
  createListing,
  deleteListing,
  getBestRentals,
  userListings,
} from "../controllers/user.controller.js";
import {
  myOrders,
  createOrder,
  updateOrderStatus,
  cancelOrder,
  completeOrder,
  updateRecentlyViewed,
  getRecentlyViewed
} from "../controllers/user.controller.js";

const router = express.Router();

// 🏠 LISTINGS ROUTES
router.post("/createListing", protectRoute, createListing); // Create a new listing
router.get("/listings", protectRoute, userListings); // Get listings of the logged-in user
router.get("/alllistings", allListings); // Get all available listings
router.delete("/listings/:listingId", protectRoute, deleteListing); // Delete a listing

// 📦 ORDERS ROUTES
router.post("/order/create", protectRoute, createOrder); // Create a new order
router.get("/order/my-orders", protectRoute, myOrders); // Get all orders for logged-in user
router.patch("/order/update/:orderId", protectRoute, updateOrderStatus); // Update order status
router.delete("/order/cancel/:orderId", protectRoute, cancelOrder); // Cancel an order
router.patch("/order/complete/:orderId", protectRoute, completeOrder); // Complete an order

// 👀 RECENTLY VIEWED ROUTES
router.get("/recently-viewed", protectRoute, getRecentlyViewed); // Fetch Recently Viewed listings
router.put("/recently-viewed/:listingId", protectRoute, updateRecentlyViewed); // Update Recently Viewed


// BEST RENTALS HERE
router.get("/best-rentals", getBestRentals);

export default router;
