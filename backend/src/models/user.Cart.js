const mongoose = require("mongoose");

const CartSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [
    {
      listing: { type: mongoose.Schema.Types.ObjectId, ref: "Listing", required: true },
      startDate: { type: Date, required: true },
      endDate: { type: Date, required: true },
      price: { type: Number, required: true },
    },
  ],
  createdAt: { type: Date, default: Date.now },
});

Cart= mongoose.model("Cart", CartSchema);
export default Cart;
