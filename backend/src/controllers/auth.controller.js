import cloudinary from "../lib/cloudinary.js";
import { generateToken } from "../lib/utils.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

export const signup = async (req, res) => {
    const { fullName, email, password, location } = req.body; // Accept location

    try {
        if (!fullName || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            fullName,
            email,
            password: hashedPassword,
            location: location || {}, // Store location if provided, else empty object
        });

        const savedUser = await newUser.save();

        generateToken(savedUser._id, res);

        res.status(201).json({
            _id: savedUser._id,
            fullName: savedUser.fullName,
            email: savedUser.email,
            profilepic: savedUser.profilepic,
            location: savedUser.location, // Send location in response
        });
    } catch (error) {
        console.log("Error in signup controller:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};



export const login = async (req, res) => {
    const { email, password, location } = req.body; // Accept location

    try {
        // Check if the user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid Credentials" });
        }

        // Validate password
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(400).json({ message: "Invalid Credentials" });
        }

        // Update location only if it's provided (first-time login or when needed)
        if (location) {
            user.location = location;
            await user.save(); // Save updated location
        }

        // Generate token
        generateToken(user._id, res);

        // Respond with user data
        res.status(200).json({
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            profilepic: user.profilepic,
            location: user.location, // Send updated location in response
        });
    } catch (error) {
        console.error("Error in login controller:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};



export const logout = async (req, res) => {
    try {
        // Remove token from the user's session
        res.cookie("jwt", "",{maxAge:0});        
        res.status(200).json({ message: "Successfully logged out" });
    } catch (error) {
        console.error("Error in logout controller:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const checkAuth = (req, res) => {
    try {
      res.status(200).json(req.user);
    } catch (error) {
      console.log("Error in checkAuth controller", error.message);
      res.status(500).json({ message: "Internal Server Error" });
    }
};

export const updateProfile = async (req, res) => {
    try {
      const { profilepic } = req.body;
      const userId = req.user._id;
  
      if (!profilepic) {
        return res.status(400).json({ message: "Profile picture is required" });
      }
  
      // Validate user existence
      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
  
      // Upload to Cloudinary
      const uploadResponse = await cloudinary.uploader.upload(profilepic, {
        folder: "profile_pictures",
        resource_type: "image",
      });
  
      // Update user's profile picture
      user.profilepic = uploadResponse.secure_url;
      await user.save();
  
      return res.status(200).json({
        message: "Profile updated successfully",
        user: { id: user._id, profilepic: user.profilepic },
      });
    } catch (error) {
      console.error("Error in updating profile:", error.message || error);
      return res.status(500).json({ message: "Internal server error" });
    }
};