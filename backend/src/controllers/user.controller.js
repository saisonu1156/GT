import Listing from "../models/user.listings.js";
import Order from "../models/user.order.js"
import RecentlyViewed from "../models/user.recentlyviewed.js"
import mongoose from "mongoose";


// Create a new listing (Only logged-in users can create)
export const createListing = async (req, res) => {
  try {
    const { 
      title, 
      category, 
      description, 
      pricePerHour, 
      pricePerDay, 
      pricePerWeek, 
      pickupLocation, 
      location, 
      images, 
      features, 
      termsAndConditions, 
      condition 
    } = req.body;

    // Ensure all required fields are provided
    if (!title || !category || !description || !pickupLocation || !termsAndConditions || !condition) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const newListing = new Listing({
      owner: req.user._id, // Logged-in user ID
      title,
      category,
      description,
      pricePerHour: pricePerHour || null, // Optional pricing
      pricePerDay: pricePerDay || null,
      pricePerWeek: pricePerWeek || null,
      pickupLocation,
      location,
      availability: true, // Default to available
      images: images || [],
      features: features || [],
      termsAndConditions,
      condition
    });

    await newListing.save();
    res.status(201).json({ message: "Listing created successfully", listing: newListing });

  } catch (error) {
    res.status(500).json({ error: "Failed to create listing", details: error.message });
  }
};


// Get all listings
export const userListings = async (req, res) => {
    try {
      // Ensure the user is logged in
      if (!req.user || !req.user._id) {
        return res.status(401).json({ error: "Unauthorized access" });
      }
  
      const userId = req.user._id; // Get logged-in user's ID
  
      // Find listings only for this user
      const listings = await Listing.find({ owner: userId }).populate("owner", "fullName email role");
  
      res.json(listings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user listings", details: error.message });
    }
  };


export const allListings = async (req, res) => {
  try {
    const listings = await Listing.find().populate("owner", "fullName email");
    res.json(listings);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch listings", details: error.message });
  }
};


export const deleteListing = async (req, res) => {
  try {
    const { listingId } = req.params;
    const userId = req.user.id; // Get the logged-in user's ID from auth middleware

    // Find the listing
    const listing = await Listing.findById(listingId);
    if (!listing) {
      return res.status(404).json({ error: "Listing not found" });
    }

    // Check if the user is the owner of the listing
    if (listing.owner.toString() !== userId) {
      return res.status(403).json({ error: "Unauthorized to delete this listing" });
    }

    // Delete the listing
    await Listing.findByIdAndDelete(listingId);

    res.json({ message: "Listing deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete listing", details: error.message });
  }
};

// ipdating recently viewed here

export const updateRecentlyViewed = async (req, res) => {
  try {
    let { listingId } = req.params;
    const userId = req.user._id;

    // Trim listingId to remove unwanted spaces or newline characters
    listingId = listingId.trim();

    // Check if listingId is a valid ObjectId before querying
    if (!mongoose.Types.ObjectId.isValid(listingId)) {
      return res.status(400).json({ error: "Invalid listing ID format" });
    }

    // Ensure the listing exists
    const listing = await Listing.findById(listingId);
    if (!listing) return res.status(404).json({ error: "Listing not found" });

    let recentlyViewed = await RecentlyViewed.findOne({ user: userId });

    if (!recentlyViewed) {
      recentlyViewed = new RecentlyViewed({ user: userId, listings: [] });
    }

    // Remove the listing if it exists to update its position
    recentlyViewed.listings = recentlyViewed.listings.filter(
      (item) => item.listing.toString() !== listingId
    );

    // Add the listing at the beginning
    recentlyViewed.listings.unshift({ listing: listingId, viewedAt: new Date() });

    // Keep only the last 10 viewed listings
    recentlyViewed.listings = recentlyViewed.listings.slice(0, 10);

    await recentlyViewed.save();

    res.json({ message: "Recently viewed updated", recentlyViewed });
  } catch (error) {
    res.status(500).json({ error: "Failed to update recently viewed", details: error.message });
  }
};


// getting  last recently viewd here
export const getRecentlyViewed = async (req, res) => {
  try {
    const userId = req.user._id;
    const recentlyViewed = await RecentlyViewed.findOne({ user: userId })
      .populate("listings.listing", "title images pricePerDay location");

    if (!recentlyViewed) {
      return res.json({ message: "No recently viewed listings found", listings: [] });
    }

    res.json({ listings: recentlyViewed.listings });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch recently viewed listings", details: error.message });
  }
};


// Get all orders for the logged-in user
export const myOrders = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({ error: "Unauthorized access" });
    }

    const userId = req.user._id;

    const orders = await Order.find({
      $or: [{ renter: userId }, { lender: userId }],
    })
      .populate("renter", "fullName email")
      .populate("lender", "fullName email")
      .populate({
        path: "listing",
        select: "title images pricePerDay location",
        populate: { path: "images", select: "url" }, // Ensure images are populated correctly
      })
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch orders", details: error.message });
  }
};

  


// 📌 Create a new order

export const createOrder = async (req, res) => {
  try {
    const { listingId, startDate, startTime, pickupLocation, endDate, endTime, totalPrice } = req.body;

    // Validate required fields
    if (!listingId || !startDate || !startTime || !pickupLocation || !endDate || !endTime || !totalPrice) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Check if listing exists
    const listing = await Listing.findById(listingId);
    if (!listing) {
      return res.status(404).json({ error: "Listing not found" });
    }

    // Prevent user from renting their own listing
    if (listing.owner.toString() === req.user._id.toString()) {
      return res.status(400).json({ error: "You cannot rent your own listing" });
    }

    // Create new order
    const newOrder = new Order({
      renter: req.user._id,
      listing: listingId,
      lender: listing.owner,
      startDate,
      startTime,
      pickupLocation,
      endDate,
      endTime,
      totalPrice,
      status: "pending",
      paymentStatus: "unpaid",
    });

    await newOrder.save();

    res.status(201).json({ message: "Order created successfully", order: newOrder });
  } catch (error) {
    res.status(500).json({ error: "Failed to create order", details: error.message });
  }
};


// 📌 Update order status (Accept/Reject/Complete)
export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    if (!["accepted", "rejected", "completed"].includes(status)) {
      return res.status(400).json({ error: "Invalid status value" });
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    if (order.lender.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: "Unauthorized to update this order" });
    }

    order.status = status;
    await order.save();

    res.json({ message: `Order ${status} successfully`, order });
  } catch (error) {
    res.status(500).json({ error: "Failed to update order status", details: error.message });
  }
};

// 📌 Cancel an order (Only renter can cancel)
export const cancelOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    if (order.renter.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: "Unauthorized to cancel this order" });
    }

    if (order.status !== "pending") {
      return res.status(400).json({ error: "Only pending orders can be canceled" });
    }

    await Order.findByIdAndDelete(orderId);
    res.json({ message: "Order canceled successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to cancel order", details: error.message });
  }
};

// 📌 Mark order as completed (Only lender can mark complete)
export const completeOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    if (order.lender.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: "Unauthorized to mark this order as completed" });
    }

    if (order.status !== "accepted") {
      return res.status(400).json({ error: "Only accepted orders can be completed" });
    }

    order.status = "completed";
    await order.save();

    res.json({ message: "Order marked as completed", order });
  } catch (error) {
    res.status(500).json({ error: "Failed to complete order", details: error.message });
  }
};

//  get best rentals
export const getBestRentals = async (req, res) => {
  try {
      const bestRentals = await Listing.find().sort({ rating: -1 }).limit(10); // Example: Get top 10 based on rating
      res.status(200).json(bestRentals);
  } catch (error) {
      console.error("Error fetching best rentals:", error.message);
      res.status(500).json({ message: "Internal server error" });
  }
};
