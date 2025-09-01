import express from "express";
import Auth from "../../models/Auth.js";
import {
    registerUser,
    loginUser
} from "../controllers/authController.js";

const router = express.Router();
//auth routers
router.post("/register", registerUser);
router.post("/login", loginUser);

export default router;
