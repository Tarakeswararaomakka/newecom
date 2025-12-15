

// // // // // import express from "express";
// // // // // import { isAdmin, requireSignIn } from "../middlewares/authMiddleware.js";
// // // // // import { createProductController, deleteProductController, getProdcutController, getSingleProductController, productPhotoController, updateProductController } from "../controllers/productController.js";
// // // // // import formidable from "express-formidable";

// // // // // const router = express.Router();

// // // // // // Create product route
// // // // // router.post(
// // // // //   "/create-product",
// // // // //   requireSignIn,
// // // // //   isAdmin,
// // // // //   formidable(),
// // // // //   createProductController,getProdcutController,getSingleProductController,productPhotoController,deleteProductController,deleteProductController
// // // // // );

// // // // // //update

// // // // // router.put(
// // // // //   "/update-product/:pid",
// // // // //   requireSignIn,
// // // // //   isAdmin,
// // // // //   formidable(),
// // // // //   updateProductController,
  
// // // // // );

// // // // // //get products

// // // // // router.get("/get-product", getProdcutController);

// // // // // //single product
// // // // // router.get("/get-product:slug", getSingleProductController);


// // // // // //get photo
// // // // // router.get('/product-photo/:pid',productPhotoController);

// // // // // //delete product
// // // // // router.get('/product/:pid',deleteProductController)



// // // // // export default router;

// // // // import express from "express";
// // // // import { isAdmin, requireSignIn } from "../middlewares/authMiddleware.js";
// // // // import {
// // // //   createProductController,
// // // //   deleteProductController,
// // // //   getProdcutController,
// // // //   getSingleProductController,
// // // //   productPhotoController,
// // // //   updateProductController,
// // // // } from "../controllers/productController.js";
// // // // import formidable from "express-formidable";

// // // // const router = express.Router();

// // // // // CREATE PRODUCT
// // // // router.post(
// // // //   "/create-product",
// // // //   requireSignIn,
// // // //   isAdmin,
// // // //   formidable(),
// // // //   createProductController
// // // // );

// // // // // UPDATE PRODUCT
// // // // router.put(
// // // //   "/update-product/:pid",
// // // //   requireSignIn,
// // // //   isAdmin,
// // // //   formidable(),
// // // //   updateProductController
// // // // );

// // // // // GET ALL PRODUCTS
// // // // router.get("/get-product", getProdcutController);

// // // // // GET SINGLE PRODUCT
// // // // router.get("/get-product/:slug", getSingleProductController);

// // // // // GET PHOTO
// // // // router.get("/product-photo/:pid", productPhotoController);

// // // // // DELETE PRODUCT
// // // // router.delete("/product/:pid", deleteProductController);

// // // // export default router;


// // // import express from "express";
// // // import { isAdmin, requireSignIn } from "../middlewares/authMiddleware.js";
// // // import {
// // //   createProductController,
// // //   deleteProductController,
// // //   getProdcutController,
// // //   getSingleProductController,
// // //   productPhotoController,
// // //   updateProductController,
// // //   productFiltersController,
// // //   productCountController,productListController
// // // } from "../controllers/productController.js";
// // // import formidable from "express-formidable";

// // // const router = express.Router();

// // // // CREATE PRODUCT
// // // router.post(
// // //   "/create-product",
// // //   requireSignIn,
// // //   isAdmin,
// // //   formidable(),
// // //   createProductController
// // // );

// // // // UPDATE PRODUCT
// // // router.put(
// // //   "/update-product/:pid",
// // //   requireSignIn,
// // //   isAdmin,
// // //   formidable(),
// // //   updateProductController
// // // );

// // // // GET ALL PRODUCTS
// // // router.get("/get-product", getProdcutController);

// // // // GET SINGLE PRODUCT
// // // router.get("/get-product/:slug", getSingleProductController);

// // // // GET PHOTO
// // // router.get("/product-photo/:pid", productPhotoController);

// // // // DELETE PRODUCT (fixed)
// // // router.delete(
// // //   "/delete-product/:pid",
// // //   requireSignIn,
// // //   isAdmin,
// // //   deleteProductController
// // // );

// // // //filter product
// // // router.get('/product-filters', productFiltersController)

// // // export default router;


// // // //product count
// // // router.get('/product-count',productCountController);

// // // //product per page
// // // router.get('/product-list/:page',productListController);


// // import express from "express";
// // import { isAdmin, requireSignIn } from "../middlewares/authMiddleware.js";
// // import {
// //   createProductController,
// //   deleteProductController,
// //   getProdcutController,
// //   getSingleProductController,
// //   productPhotoController,
// //   updateProductController,
// //   productFiltersController,
// //   productCountController,
// //   productListController,
// //   searchProductController
// // } from "../controllers/productController.js";
// // import formidable from "express-formidable";

// // const router = express.Router();

// // // CREATE PRODUCT
// // router.post(
// //   "/create-product",
// //   requireSignIn,
// //   isAdmin,
// //   formidable(),
// //   createProductController
// // );

// // // UPDATE PRODUCT
// // router.put(
// //   "/update-product/:pid",
// //   requireSignIn,
// //   isAdmin,
// //   formidable(),
// //   updateProductController
// // );

// // // GET ALL PRODUCTS
// // router.get("/get-product", getProdcutController);

// // // GET SINGLE PRODUCT
// // router.get("/get-product/:slug", getSingleProductController);

// // // GET PHOTO
// // router.get("/product-photo/:pid", productPhotoController);

// // // DELETE PRODUCT
// // router.delete(
// //   "/delete-product/:pid",
// //   requireSignIn,
// //   isAdmin,
// //   deleteProductController
// // );

// // // FILTER PRODUCTS
// // router.post("/product-filters", productFiltersController);

// // // PRODUCT COUNT
// // router.get("/product-count", productCountController);

// // // PRODUCTS PER PAGE
// // router.get("/product-list/:page", productListController);

// // //serach
// // router.get('/search/:keyword', searchProductController)

// // export default router;

// import express from "express";
// import { isAdmin, requireSignIn } from "../middlewares/authMiddleware.js";
// import {
//   createProductController,
//   deleteProductController,
//   getProdcutController,
//   getSingleProductController,
//   productPhotoController,
//   updateProductController,
//   productFiltersController,
//   productCountController,
//   productListController,
//   searchProductController,
//   relatedProductController,
//   productCategoryController,
// } from "../controllers/productController.js";
// import formidable from "express-formidable";

// const router = express.Router();

// // CREATE PRODUCT
// router.post(
//   "/create-product",
//   requireSignIn,
//   isAdmin,
//   formidable(),
//   createProductController
// );

// // UPDATE PRODUCT
// router.put(
//   "/update-product/:pid",
//   requireSignIn,
//   isAdmin,
//   formidable(),
//   updateProductController
// );

// // GET ALL PRODUCTS
// router.get("/get-product", getProdcutController);

// // GET SINGLE PRODUCT
// router.get("/get-product/:slug", getSingleProductController);

// // GET PHOTO
// router.get("/product-photo/:pid", productPhotoController);

// // DELETE PRODUCT
// router.delete(
//   "/delete-product/:pid",
//   requireSignIn,
//   isAdmin,
//   deleteProductController
// );

// // ⬇️⬇️ IMPORTANT UPDATE ROUTE
// router.put("/update-product/:pid", requireSignIn, isAdmin, formidable(), updateProductController);

// // FILTER PRODUCTS (POST FIXED)
// router.post("/product-filters", productFiltersController);

// // PRODUCT COUNT
// router.get("/product-count", productCountController);

// // PAGINATION
// router.get("/product-list/:page", productListController);

// // SEARCH
// router.get("/search/:keyword", searchProductController);

// //similar product

// router.get('/related-product/:pid/:cid',relatedProductController);

// //category wise product
// router.get("/product-category/:slug", productCategoryController);



// export default router;


import express from "express";
import { isAdmin, requireSignIn } from "../middlewares/authMiddleware.js";
import {
  createProductController,
  deleteProductController,
  getProductController,
  getSingleProductController,
  productPhotoController,
  updateProductController,
  productFiltersController,
  productCountController,
  productListController,
  searchProductController,
  relatedProductController,
  productCategoryController,
} from "../controllers/productController.js";
import formidable from "express-formidable";

const router = express.Router();

// CREATE PRODUCT
router.post(
  "/create-product",
  requireSignIn,
  isAdmin,
  formidable(),
  createProductController
);

// UPDATE PRODUCT
router.put(
  "/update-product/:pid",
  requireSignIn,
  isAdmin,
  formidable(),
  updateProductController
);

// GET ALL PRODUCTS
router.get("/get-product", getProductController);

// GET SINGLE PRODUCT
router.get("/get-product/:slug", getSingleProductController);

// GET PHOTO
router.get("/product-photo/:pid", productPhotoController);

// DELETE PRODUCT
router.delete(
  "/delete-product/:pid",
  requireSignIn,
  isAdmin,
  deleteProductController
);

// FILTER PRODUCTS
router.post("/product-filters", productFiltersController);

// PRODUCT COUNT
router.get("/product-count", productCountController);

// PAGINATION
router.get("/product-list/:page", productListController);

// SEARCH PRODUCT
router.get("/search/:keyword", searchProductController);

// RELATED PRODUCTS
router.get("/related-product/:pid/:cid", relatedProductController);

// CATEGORY WISE PRODUCTS
router.get("/product-category/:slug", productCategoryController);

export default router;

