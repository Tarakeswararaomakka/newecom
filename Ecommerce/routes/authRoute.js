// routes/authRoute.js - CORRECTED IMPORTS
import express from "express";
import {
  registerController,
  loginController,
  testController,
  forgotPasswordController,
  updateProfileController,
  getAllUsersController,
} from "../controllers/authController.js";
import { isAdmin, requireSignIn } from "../middlewares/authMiddleware.js";

// router object
const router = express.Router();

// REGISTER || POST
router.post("/register", registerController);

// LOGIN || POST
router.post("/login", loginController);

// TEST ROUTE (protected & admin)
router.get("/test", requireSignIn, isAdmin, testController);

// FORGOT PASSWORD || POST
router.post("/forgot-password", forgotPasswordController);

// Protected user route
router.get("/user-auth", requireSignIn, (req, res) => {
  res.status(200).send({ ok: true });
});

// Protected admin route
router.get("/admin-auth", requireSignIn, isAdmin, (req, res) => {
  res.status(200).send({ ok: true });
});

//update profile

router.put("/profile", requireSignIn, updateProfileController);


router.get("/users", requireSignIn, isAdmin, getAllUsersController);

export default router;
