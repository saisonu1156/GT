import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  renter: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  listing: { type: mongoose.Schema.Types.ObjectId, ref: "Listing", required: true },
  lender: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  startDate: { type: Date, required: true },
  startTime: { type: String, required: true }, // ⏰ Added Start Time (e.g., "10:00 AM")
  pickupLocation: { type: String, required: true },
  endDate: { type: Date, required: true },
  endTime: { type: String, required: true }, // ⏰ Added End Time (e.g., "5:00 PM")
  totalPrice: { type: Number, required: true },
  status: { type: String, enum: ["pending", "accepted", "rejected", "completed", "ongoing", "canceled"], default: "pending" },
  paymentStatus: { type: String, enum: ["paid", "unpaid"], default: "unpaid" },
  createdAt: { type: Date, default: Date.now },
});

// Fix: Use `const` when assigning the model
const Order = mongoose.model("Order", OrderSchema);
export default Order;
