import mongoose from "mongoose";

const RecentlyViewedSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    listings: [
      {
        listing: { type: mongoose.Schema.Types.ObjectId, ref: "Listing", required: true },
        viewedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true } // Adds createdAt and updatedAt timestamps
);

const RecentlyViewed = mongoose.model("RecentlyViewed", RecentlyViewedSchema);
export default RecentlyViewed;
