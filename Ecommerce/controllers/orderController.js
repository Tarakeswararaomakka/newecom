// // // // // server/controllers/orderController.js

// // // // // Use import for the Mongoose model
// // // // import Order from "../models/orderModel.js";
// // // // import mongoose from "mongoose";

// // // // // Controller for successful PayPal payment
// // // // export const createPaypalOrderController = async (req, res) => {
// // // //   try {
// // // //     const { orderData, cartItems, totalAmount, shippingAddress, userId } =
// // // //       req.body;

// // // //     // 1. Create the Order document
// // // //     const newOrder = new Order({
// // // //       user: userId,
// // // //       orderItems: cartItems,
// // // //       shippingAddress: shippingAddress,
// // // //       totalAmount: totalAmount,

// // // //       paymentMethod: "PayPal",
// // // //       paymentResult: {
// // // //         id: orderData.id,
// // // //         status: orderData.status,
// // // //         update_time: orderData.update_time,
// // // //         email_address: orderData.payer.email_address,
// // // //       },

// // // //       paymentStatus: "Paid",
// // // //       shippingStatus: "Pending Shipment",
// // // //       paidAt: Date.now(),
// // // //     });

// // // //     const createdOrder = await newOrder.save();

// // // //     res.status(201).json({
// // // //       success: true,
// // // //       message: "PayPal Order Created Successfully",
// // // //       order: createdOrder,
// // // //     });
// // // //   } catch (error) {
// // // //     console.error("Error in PayPal Order Controller:", error);
// // // //     res.status(500).json({
// // // //       success: false,
// // // //       message: "Server Error during PayPal order creation.",
// // // //     });
// // // //   }
// // // // };

// // // // // Controller for Cash on Delivery (COD)
// // // // export const createCodOrderController = async (req, res) => {
// // // //   try {
// // // //     const { cartItems, totalAmount, shippingAddress } = req.body;

// // // //     // Assuming req.user._id is available via requireSignIn middleware
// // // //     const userId = req.user._id;

// // // //     // 1. Create the Order document
// // // //     const newOrder = new Order({
// // // //       user: req.user._id,
// // // //       orderItems: cartItems,
// // // //       shippingAddress: shippingAddress,
// // // //       totalAmount: totalAmount,

// // // //       paymentMethod: "COD",
// // // //       paymentStatus: "Pending", // Payment pending for COD
// // // //       shippingStatus: "Pending Shipment",
// // // //     });

// // // //     const createdOrder = await newOrder.save();

// // // //     res.status(201).json({
// // // //       success: true,
// // // //       message: "COD Order Placed Successfully",
// // // //       order: createdOrder,
// // // //     });
// // // //   } catch (error) {
// // // //     console.error("Error in COD Order Controller:", error);
// // // //     res.status(500).json({
// // // //       success: false,
// // // //       message: "Server Error during COD order creation.",
// // // //     });
// // // //   }
// // // // };

// // // // // controllers/orderController.js (Add this function)

// // // // export const getUserOrdersController = async (req, res) => {
// // // //   try {
// // // //     // 🛑 FIX 1: Ensure we are using mongoose.Types.ObjectId for strict comparison
// // // //     const userId = new mongoose.Types.ObjectId(req.user._id); // Convert the ID string

// // // //     const orders = await orderModel
// // // //       .find({ user: userId }) // <-- Use the converted userId for the query
// // // //       .populate("products.product", "name price photo")
// // // //       .sort({ createdAt: -1 });

// // // //     // Debugging: Check your server console to confirm orders.length > 0 after this fix
// // // //     console.log(`User ${req.user._id} Fetched Orders Count: ${orders.length}`);

// // // //     res.json({ success: true, orders });
// // // //   } catch (error) {
// // // //     console.error("Error fetching user orders:", error);
// // // //     res.status(500).send({
// // // //       success: false,
// // // //       message: "Could not fetch orders.",
// // // //       error,
// // // //     });
// // // //   }
// // // // };

// // // import Order from "../models/orderModel.js";

// // // // Create order after PayPal payment success
// // // export const createPaypalOrderController = async (req, res) => {
// // //   try {
// // //     const { orderData, cartItems, totalAmount, shippingAddress } = req.body;

// // //     if (!cartItems || !cartItems.length) {
// // //       return res.status(400).json({ success: false, message: "Cart is empty" });
// // //     }

// // //     const newOrder = new Order({
// // //       user: req.user._id,
// // //       orderItems: cartItems,
// // //       shippingAddress,
// // //       totalAmount,
// // //       paymentMethod: "PayPal",
// // //       paymentStatus: "Paid",
// // //       shippingStatus: "Pending Shipment",
// // //       paymentResult: {
// // //         id: orderData?.id,
// // //         status: orderData?.status,
// // //         update_time: orderData?.update_time,
// // //         email_address:
// // //           orderData?.payer?.email_address || orderData?.payer?.email || "",
// // //       },
// // //       paidAt: Date.now(),
// // //     });

// // //     const savedOrder = await newOrder.save();
// // //     return res
// // //       .status(201)
// // //       .json({
// // //         success: true,
// // //         message: "PayPal order created",
// // //         order: savedOrder,
// // //       });
// // //   } catch (error) {
// // //     console.error("PayPal Order Error:", error);
// // //     return res
// // //       .status(500)
// // //       .json({ success: false, message: "Server error", error: error.message });
// // //   }
// // // };

// // // // Create COD order
// // // export const createCodOrderController = async (req, res) => {
// // //   try {
// // //     const { cartItems, totalAmount, shippingAddress } = req.body;

// // //     if (!cartItems || !cartItems.length) {
// // //       return res.status(400).json({ success: false, message: "Cart is empty" });
// // //     }

// // //     const newOrder = new Order({
// // //       user: req.user._id,
// // //       orderItems: cartItems,
// // //       shippingAddress,
// // //       totalAmount,
// // //       paymentMethod: "COD",
// // //       paymentStatus: "Pending",
// // //       shippingStatus: "Pending Shipment",
// // //     });

// // //     const savedOrder = await newOrder.save();
// // //     return res
// // //       .status(201)
// // //       .json({ success: true, message: "COD order placed", order: savedOrder });
// // //   } catch (error) {
// // //     console.error("COD Order Error:", error);
// // //     return res
// // //       .status(500)
// // //       .json({ success: false, message: "Server error", error: error.message });
// // //   }
// // // };

// // // // Get orders for logged-in user
// // // export const getUserOrdersController = async (req, res) => {
// // //   try {
// // //     const orders = await Order.find({ user: req.user._id }).sort({
// // //       createdAt: -1,
// // //     });
// // //     return res.json({ success: true, orders });
// // //   } catch (error) {
// // //     console.error("Get Orders Error:", error);
// // //     return res
// // //       .status(500)
// // //       .json({
// // //         success: false,
// // //         message: "Failed to fetch orders",
// // //         error: error.message,
// // //       });
// // //   }
// // // };


// // import OrderModel from "../models/orderModel.js";
// // // You might need to import productModel and userModel if you use them elsewhere
// // // import productModel from "../models/productModel.js"; 
// // // import userModel from "../models/userModel.js";

// // // --- Utility function to format products for order model ---
// // const formatProducts = (cartItems) => {
// //     return cartItems.map(item => ({
// //         product: item._id, // Assumes item._id is the MongoDB ObjectId
// //         quantity: item.quantity,
// //     }));
// // };

// // // ==========================================================
// // // 1. Create COD Order
// // // ==========================================================
// // export const createCodOrderController = async (req, res) => {
// //     try {
// //         const { cartItems, totalAmount, shippingAddress } = req.body;
// //         const buyer = req.user._id;

// //         if (!shippingAddress) {
// //             return res.status(400).send({ success: false, message: "Shipping address is required." });
// //         }

// //         const order = new OrderModel({
// //             products: formatProducts(cartItems),
// //             payment: {
// //                 success: false, 
// //                 method: "Cash on Delivery",
// //                 amount: totalAmount,
// //             },
// //             buyer,
// //             status: "Pending", 
// //             shippingAddress: shippingAddress,
// //             paymentStatus: "Not Paid", // COD
// //         });

// //         await order.save();

// //         res.status(201).send({
// //             success: true,
// //             message: "COD Order Created Successfully",
// //             order,
// //         });
// //     } catch (error) {
// //         console.error("Error in createCodOrderController:", error);
// //         res.status(500).send({
// //             success: false,
// //             message: "Error placing COD order",
// //             error,
// //         });
// //     }
// // };

// // // ==========================================================
// // // 2. Create Dummy Paid Order (For Card/UPI/QR Simulation)
// // // ==========================================================
// // export const createDummyPaidOrderController = async (req, res) => {
// //     try {
// //         const { cartItems, totalAmount, shippingAddress, paymentMethodName } = req.body;
// //         const buyer = req.user._id;

// //         if (!shippingAddress) {
// //             return res.status(400).send({ success: false, message: "Shipping address is required." });
// //         }

// //         const order = new OrderModel({
// //             products: formatProducts(cartItems),
// //             payment: {
// //                 success: true,
// //                 method: paymentMethodName, 
// //                 transactionId: `DUMMY-${paymentMethodName.replace(/\s/g, "")}-${Date.now()}`,
// //                 amount: totalAmount,
// //             },
// //             buyer,
// //             status: "Processing", 
// //             shippingAddress: shippingAddress,
// //             paymentStatus: "Paid", // KEY: Dummy Paid
// //         });

// //         await order.save();

// //         res.status(201).send({
// //             success: true,
// //             message: "Dummy Paid Order Created Successfully",
// //             order,
// //         });
// //     } catch (error) {
// //         console.error("Error in createDummyPaidOrderController:", error);
// //         res.status(500).send({
// //             success: false,
// //             message: "Error processing dummy paid order",
// //             error,
// //         });
// //     }
// // };

// // // ==========================================================
// // // 3. Get Orders Controller (Used by Orders.js)
// // // ==========================================================
// // export const getOrdersController = async (req, res) => {
// //     try {
// //         const orders = await OrderModel.find({ buyer: req.user._id })
// //             .populate("products.product", "-photo")
// //             .sort({ createdAt: -1 });

// //         res.json(orders);
// //     } catch (error) {
// //         console.error("Error getting user orders:", error);
// //         res.status(500).send({
// //             success: false,
// //             message: "Error fetching user orders",
// //             error,
// //         });
// //     }
// // };
// // // --- Ensure all necessary controllers are exported ---

// import OrderModel from "../models/orderModel.js";

// const formatProducts = (cartItems) => {
//     return cartItems.map(item => ({
//         product: item._id, 
//         quantity: item.quantity,
//     }));
// };

// // ... (createCodOrderController, getUserOrdersController, etc. must be defined here) ...

// // CRITICAL DUMMY PAID CONTROLLER (Must be defined here)
// export const createDummyPaidOrderController = async (req, res) => {
//     try {
//         const { cartItems, totalAmount, shippingAddress, paymentMethodName } = req.body;
//         const buyer = req.user._id; // Assumes requireSignIn middleware works

//         if (!shippingAddress) {
//             return res.status(400).send({ success: false, message: "Shipping address is required." });
//         }

//         const order = new OrderModel({
//             products: formatProducts(cartItems),
//             payment: {
//                 success: true,
//                 method: paymentMethodName, 
//                 transactionId: `DUMMY-${paymentMethodName.replace("/dummy-paid", "")}-${Date.now()}`,
//                 amount: totalAmount,
//             },
//             buyer,
//             status: "Processing", 
//             shippingAddress: shippingAddress,
//             paymentStatus: "Paid", // KEY: Order will show up on orders page
//         });

//         await order.save();

//         res.status(201).send({
//             success: true,
//             message: "Dummy Paid Order Created Successfully",
//             order,
//         });
//     } catch (error) {
//         console.error(" ordered Successfully:", error);
//         res.status(500).send({
//             success: false,
            
//             error,
//         });
//     }
// };

// // ... ensure all other controllers are exported ...

import Order from "../models/orderModel.js";

const buildOrderItems = (cart = []) =>
  cart.map((i) => ({
    _id: i._id,
    name: i.name,
    price: i.price,
    quantity: i.quantity || 1,
  }));

export const createCodOrderController = async (req, res) => {
  const { cartItems, totalAmount, shippingAddress } = req.body;

  const order = new Order({
    user: req.user._id,
    orderItems: buildOrderItems(cartItems),
    shippingAddress,
    totalAmount,
    paymentMethod: "COD",
    paymentStatus: "Pending",
  });

  await order.save();
  res.json({ success: true, order });
};

export const createDummyPaidOrderController = async (req, res) => {
  const { cartItems, totalAmount, shippingAddress, paymentMethodName } =
    req.body;

  const order = new Order({
    user: req.user._id,
    orderItems: buildOrderItems(cartItems),
    shippingAddress,
    totalAmount,
    paymentMethod: paymentMethodName,
    paymentStatus: "Paid",
    paidAt: new Date(),
  });

  await order.save();
  res.json({ success: true, order });
};

export const getUserOrdersController = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({
    createdAt: -1,
  });
  res.json({ success: true, orders });
};
