import dotenv from "dotenv";
dotenv.config(); // ✅ Load environment variables at the top

import express from "express";
import authRoutes from "./routes/auth_route.js";
import userRoutes from "./routes/user_route.js"
import { connectDB } from "./lib/db.js";
import cookieParser from "cookie-parser";
import cors from "cors";

// ✅ Connect to the database BEFORE starting the server
connectDB();

const app = express(); // ✅ You forgot to initialize Express
const PORT = process.env.PORT || 5001;

// ✅ Correct middleware order
app.use(cookieParser()); // Parse cookies before handling requests
app.use(express.json({ limit: "50mb" }));  // Increase JSON body limit
app.use(express.urlencoded({ limit: "50mb", extended: true })); // Increase URL-encoded body size

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true, // ✅ Ensure cookies are sent from frontend
  })
);

// ✅ API Routes
app.use("/api/auth", authRoutes);
app.use("/api/user",userRoutes);

// ✅ Root route
app.get("/", (req, res) => {
  res.send("Server is running and responding on the root route!");
});

// ✅ Start the server
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
