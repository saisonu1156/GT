import express from "express";
const router=express.Router();
import { signup ,login,logout, checkAuth, updateProfile} from "../controllers/auth.controller.js";

import { protectRoute } from "../middleware/auth.middleware.js";


router.post("/signup", signup);

// // Route for user login
router.post("/login", login);

// // Route for user logout
router.post("/logout", logout);
router.get("/check",protectRoute,checkAuth);

router.put("/update-profile",protectRoute,updateProfile);

export default router;
