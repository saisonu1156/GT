import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import toast from "react-hot-toast";

const BASE_URL = "http://localhost:5001";

export const useUserStore = create((set, get) => ({
  listings: [],
  userListings: [],
  orders: [],
  recentlyViewed: [],
  isLoading: false,

  // Fetch all listings
  getListings: async () => {
    set({ isLoading: true });
    try {
      const res = await axiosInstance.get("/user/alllistings");
      set({ listings: res.data });
    } catch (error) {
      toast.error("Failed to fetch listings");
    } finally {
      set({ isLoading: false });
    }
  },

  // Fetch listings of logged-in user
  getUserListings: async () => {
    set({ isLoading: true });
    try {
      const res = await axiosInstance.get("/user/listings");
      set({ userListings: res.data });
    } catch (error) {
      toast.error("Failed to fetch your listings");
    } finally {
      set({ isLoading: false });
    }
  },

  // Create a new listing
  createListing: async (data) => {
    try {
      const res = await axiosInstance.post("/user/createListing", data);
      set((state) => ({ listings: [res.data, ...state.listings] }));
      toast.success("Listing created successfully");
    } catch (error) {
      toast.error("Failed to create listing");
    }
  },

  // Delete a listing
  deleteListing: async (listingId) => {
    try {
      await axiosInstance.delete(`/user/listings/${listingId}`);
      set((state) => ({
        listings: state.listings.filter((listing) => listing._id !== listingId),
        userListings: state.userListings.filter((listing) => listing._id !== listingId),
      }));
      toast.success("Listing deleted successfully");
    } catch (error) {
      toast.error("Failed to delete listing");
    }
  },

  // Fetch orders of logged-in user
  getUserOrders: async () => {
    set({ isLoading: true });
    try {
      const res = await axiosInstance.get("/user/order/my-orders");
      console.log("Fetched orders:", res.data);
      set({ orders: res.data });
    } catch (error) {
      console.error("Error fetching orders:", error?.response?.data || error.message);
      toast.error("Failed to fetch your orders");
    } finally {
      set({ isLoading: false });
    }
  },

  // Create a new order
  createOrder: async (data) => {
    try {
      const res = await axiosInstance.post("user/order/create", data);
      set((state) => ({ orders: [res.data, ...state.orders] }));
      toast.success("Order placed successfully");
    } catch (error) {
      toast.error("Failed to place order");
    }
  },

  // Update order status (for lenders)
  updateOrderStatus: async (orderId, status) => {
    try {
      await axiosInstance.patch(`user/order/update/${orderId}`, { status });
      set((state) => ({
        orders: state.orders.map((order) =>
          order._id === orderId ? { ...order, status } : order
        ),
      }));
      toast.success(`Order ${status} successfully`);
    } catch (error) {
      toast.error("Failed to update order status");
    }
  },

  // Cancel an order (for renters)
  cancelOrder: async (orderId) => {
    try {
      await axiosInstance.delete(`user/order/cancel/${orderId}`);
      set((state) => ({
        orders: state.orders.filter((order) => order._id !== orderId),
      }));
      toast.success("Order canceled successfully");
    } catch (error) {
      toast.error("Failed to cancel order");
    }
  },

  // Mark order as completed
  completeOrder: async (orderId) => {
    try {
      await axiosInstance.patch(`user/order/complete/${orderId}`);
      set((state) => ({
        orders: state.orders.map((order) =>
          order._id === orderId ? { ...order, status: "completed" } : order
        ),
      }));
      toast.success("Order marked as completed");
    } catch (error) {
      toast.error("Failed to complete order");
    }
  },


    // Update Recently Viewed Listings
    updateRecentlyViewed: async (listingId) => {
      try {
        const res = await axiosInstance.post(`/user/recently-viewed/${listingId}`);
        set({ recentlyViewed: res.data.recentlyViewed.listings }); // Update Zustand store
      } catch (error) {
        toast.error("Failed to update recently viewed");
      }
    },
  
    // Fetch Recently Viewed Listings
    getRecentlyViewed: async () => {
      try {
        const res = await axiosInstance.get("/user/recently-viewed");
        set({ recentlyViewed: res.data.recentlyViewed.listings });
      } catch (error) {
        toast.error("Failed to fetch recently viewed listings");
      }
    },


    // Fetching all best rentals
    getBestRentals : async (req, res) => {
      try {
          // Fetch listings sorted by criteria like rating, number of bookings, or popularity
          const bestRentals = await Listing.find().sort({ rating: -1, bookings: -1 }).limit(10);
  
          res.status(200).json(bestRentals);
      } catch (error) {
          console.error("Error fetching best rentals:", error.message);
          res.status(500).json({ message: "Internal server error" });
      }
    }
  
  
  
}));