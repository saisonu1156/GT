const mongoose = require("mongoose");

const WishlistSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [{ type: mongoose.Schema.Types.ObjectId, ref: "Listing" }],
  createdAt: { type: Date, default: Date.now },
});

Wishlist = mongoose.model("Wishlist", WishlistSchema);
export default Wishlist;
