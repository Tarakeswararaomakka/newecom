// // // // // // server/routes/orderRoutes.js

// import express from "express";
// // // // // const router = express.Router();

// // // // // // NOTE: '.js' extension is mandatory in ESM
//  import { requireSignIn } from "../middlewares/authMiddleware.js";
//  import {
//    createPaypalOrderController,
//    createCodOrderController,
//    getUserOrdersController,
// } from "../controllers/orderController.js";

// // // // // // ROUTE 1: PayPal Payment Success and Order Creation
//  router.post("/paypal", requireSignIn, createPaypalOrderController);

// // // // // // ROUTE 2: Cash on Delivery (COD) Order Creation
//  router.post("/cod", requireSignIn, createCodOrderController);


//  router.get("/user-orders", requireSignIn, getUserOrdersController);
// export default router;

// // // // import express from "express";
// // // // const router = express.Router();

// // // // import { requireSignIn } from "../middlewares/authMiddleware.js";

// // // // import {
// // // //   createPaypalOrderController,
// // // //   createCodOrderController,
// // // //   getUserOrdersController,
// // // // } from "../controllers/orderController.js";

// // // // // PayPal order creation
// // // // router.post("/paypal", requireSignIn, createPaypalOrderController);

// // // // // COD order creation
// // // // router.post("/cod", requireSignIn, createCodOrderController);

// // // // // Fetch logged-in user's orders
// // // // router.get("/user-orders", requireSignIn, getUserOrdersController);

// // // // export default router;
// // // import express from "express";
// // // const router = express.Router();

// // // import { requireSignIn } from "../middlewares/authMiddleware.js";
// // // import {
// // //   createPaypalOrderController,
// // //   createCodOrderController,
// // //   getUserOrdersController,
// // // } from "../controllers/orderController.js";

// // // router.post("/paypal", requireSignIn, createPaypalOrderController);
// // // router.post("/cod", requireSignIn, createCodOrderController);
// // // router.get("/user-orders", requireSignIn, getUserOrdersController);

// // // export default router;
// // import express from "express";
// // const router = express.Router();

// // import { requireSignIn } from "../middlewares/authMiddleware.js";
// // import {
// //   // Existing Controllers
// //   createPaypalOrderController,
// //   createCodOrderController,
// //   getUserOrdersController,

// //   // CRITICAL NEW IMPORT: The controller that saves Card/UPI/PayPal simulations
// //   createDummyPaidOrderController,
// // } from "../controllers/orderController.js";

// // // ==========================================================
// // // EXISTING AND NEW ORDER ROUTES
// // // ==========================================================

// // // 1. PayPal Payment (Existing/Simulated)
// // // NOTE: Even if the frontend simulation doesn't use this directly, it should exist if your controller has it.
// // router.post("/paypal", requireSignIn, createPaypalOrderController);

// // // 2. COD Payment (Working Route)
// // router.post("/cod", requireSignIn, createCodOrderController);

// // // 3. Get User Orders (For Orders Page Display)
// // router.get("/user-orders", requireSignIn, getUserOrdersController);

// // // 4. CRITICAL FIX: Dummy Paid Order Route (For Card/UPI/QR/PayPal Simulations)
// // // This must be present for the 'placeDummyOrder' function in the frontend to work.
// // router.post(
// //   "/dummy-paid",
// //   requireSignIn,
// //   createDummyPaidOrderController // <-- FIXES THE 404 ERROR
// // );

// // export default router;

import express from "express";
import { requireSignIn } from "../middlewares/authMiddleware.js";
import {
  createCodOrderController,
  createDummyPaidOrderController,
  getUserOrdersController,
} from "../controllers/orderController.js";

const router = express.Router();

router.post("/cod", requireSignIn, createCodOrderController);
router.post("/dummy-paid", requireSignIn, createDummyPaidOrderController);
router.get("/user-orders", requireSignIn, getUserOrdersController);

export default router;
