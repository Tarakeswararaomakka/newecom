// import express from "express"
// import {isAdmin,requireSignIn} from "./../middlewares/authMiddleware.js";
// import { createCategoryController ,updateCategoryController,categoryController,singleCategoryController,deleteCategoryController} from "../controllers/categoryController.js";


// const router = express.Router();

// //routes

// router.post('/create-category', requireSignIn,isAdmin ,createCategoryController);

// //update category

// router.put('/update-category/:id',requireSignIn,isAdmin,updateCategoryController)


// //getAll Category
// router.get('/get-category',categoryController)

// //single Category
// router.get('/single-category:slug', singleCategoryController)


// //delete category
// router.delete('/delete-category/:id' , requireSignIn,isAdmin,deleteCategoryController)

// export default router


// File: routes/CategoryRoutes.js

import express from "express";
import { isAdmin, requireSignIn } from "./../middlewares/authMiddleware.js";
import {
  createCategoryController,
  updateCategoryController,
  getCategoryController, // Renamed to match the controller file's export
  singleCategoryController,
  deleteCategoryController,
} from "../controllers/categoryController.js";

const router = express.Router();

// routes

// POST: Create Category (Admin Only)
// router.post("/create-category", requireSignIn, isAdmin, createCategoryController);
router.post(
  "/create-category",
  requireSignIn,
  isAdmin,
  createCategoryController
);

// PUT: Update Category (Admin Only)
router.put("/update-category/:id", requireSignIn, isAdmin, updateCategoryController);

// GET: Get All Categories (Public/General Access)
router.get("/get-category", getCategoryController); // Correctly using getCategoryController

// GET: Get Single Category
router.get("/single-category/:slug", singleCategoryController); // FIX: Added colon (:) before slug

// DELETE: Delete Category (Admin Only)
router.delete("/delete-category/:id", requireSignIn, isAdmin, deleteCategoryController);

export default router;
//