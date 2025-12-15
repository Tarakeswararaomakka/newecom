// // // // // // // // import React from "react";
// // // // // // // // import Layout from "../Components/Layout/Layout";
// // // // // // // // import UserMenu from "../Components/Layout/UserMenu";

// // // // // // // // const Orders = () => {
// // // // // // // //   return (
// // // // // // // //     <Layout title={"Your Orders"}>
// // // // // // // //       <div className="container-fluid p-3 m-3">
// // // // // // // //         <div className="row">
// // // // // // // //           <div className="col-md-3">
// // // // // // // //             <UserMenu />
// // // // // // // //           </div>

// // // // // // // //           <div className="col-md-9">
// // // // // // // //             <h1>All Orders</h1>
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //       </div>
// // // // // // // //     </Layout>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export default Orders;

// // // // // // // import React, { useState, useEffect } from "react";
// // // // // // // import UserMenu from "../Components/Layout/UserMenu";
// // // // // // // import Layout from "antd/es/layout/layout";
// // // // // // // import axios from "axios";
// // // // // // // import toast from "react-hot-toast";
// // // // // // // import { useAuth} from "../context/auth"
// // // // // // // import moment from "moment"; // Import moment for date formatting

// // // // // // // const Orders = () => {
// // // // // // //   const [orders, setOrders] = useState([]);
// // // // // // //   const [auth] = useAuth();

// // // // // // //   // Function to fetch orders
// // // // // // //   const getOrders = async () => {
// // // // // // //     try {
// // // // // // //       // Axios will automatically use the Bearer token set in AuthProvider
// // // // // // //       const { data } = await axios.get("/api/v1/orders/user-orders");
// // // // // // //       if (data.success) {
// // // // // // //         setOrders(data.orders);
// // // // // // //       }
// // // // // // //     } catch (error) {
// // // // // // //       console.error("Error fetching orders:", error);
// // // // // // //       toast.error("Failed to load orders. Please try again.");
// // // // // // //     }
// // // // // // //   };

// // // // // // //   useEffect(() => {
// // // // // // //     // Fetch only if the user is authenticated (token is present)
// // // // // // //     if (auth?.token) getOrders();
// // // // // // //   }, [auth?.token]);

// // // // // // //   return (
// // // // // // //     <Layout title={"Your Orders"}>
// // // // // // //       <div className="container-fluid m-3 p-3">
// // // // // // //         <div className="row">
// // // // // // //           <div className="col-md-3">
// // // // // // //             <UserMenu />
// // // // // // //           </div>
// // // // // // //           <div className="col-md-9">
// // // // // // //             <h1 className="text-3xl font-bold mb-5 text-center text-indigo-700">
// // // // // // //               Your Order History
// // // // // // //             </h1>

// // // // // // //             {orders.length === 0 && (
// // // // // // //               <p className="text-center text-gray-500">
// // // // // // //                 You have not placed any orders yet.
// // // // // // //               </p>
// // // // // // //             )}

// // // // // // //             {orders?.map((order, index) => (
// // // // // // //               <div
// // // // // // //                 key={order._id}
// // // // // // //                 className="border shadow-lg p-4 mb-6 rounded-xl bg-white"
// // // // // // //               >
// // // // // // //                 <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
// // // // // // //                   <h4 className="text-lg font-semibold text-gray-800">
// // // // // // //                     Order #{index + 1}
// // // // // // //                   </h4>
// // // // // // //                   <span
// // // // // // //                     className={`badge ${
// // // // // // //                       order.status === "Processing"
// // // // // // //                         ? "bg-warning"
// // // // // // //                         : order.status === "Shipped"
// // // // // // //                         ? "bg-primary"
// // // // // // //                         : order.status === "Delivered"
// // // // // // //                         ? "bg-success"
// // // // // // //                         : "bg-secondary"
// // // // // // //                     }`}
// // // // // // //                   >
// // // // // // //                     {order.status}
// // // // // // //                   </span>
// // // // // // //                 </div>

// // // // // // //                 <table className="table table-striped table-bordered text-center">
// // // // // // //                   <thead>
// // // // // // //                     <tr>
// // // // // // //                       <th>Date</th>
// // // // // // //                       <th>Payment Status</th>
// // // // // // //                       <th>Total Amount</th>
// // // // // // //                       <th>Payment Method</th>
// // // // // // //                     </tr>
// // // // // // //                   </thead>
// // // // // // //                   <tbody>
// // // // // // //                     <tr>
// // // // // // //                       <td>{moment(order.createdAt).format("MMMM Do YYYY")}</td>
// // // // // // //                       <td>
// // // // // // //                         <span
// // // // // // //                           className={`badge ${
// // // // // // //                             order.paymentStatus === "Paid"
// // // // // // //                               ? "bg-success"
// // // // // // //                               : order.paymentStatus === "COD"
// // // // // // //                               ? "bg-warning"
// // // // // // //                               : "bg-danger"
// // // // // // //                           }`}
// // // // // // //                         >
// // // // // // //                           {order.paymentStatus || "Awaiting Payment"}
// // // // // // //                         </span>
// // // // // // //                       </td>
// // // // // // //                       <td>
// // // // // // //                         $
// // // // // // //                         {order.totalAmount
// // // // // // //                           ? order.totalAmount.toFixed(2)
// // // // // // //                           : "N/A"}
// // // // // // //                       </td>
// // // // // // //                       <td>
// // // // // // //                         {order.paymentId ? "PayPal/Card" : "Cash on Delivery"}
// // // // // // //                       </td>
// // // // // // //                     </tr>
// // // // // // //                   </tbody>
// // // // // // //                 </table>

// // // // // // //                 {/* Product Details */}
// // // // // // //                 <div className="mt-4">
// // // // // // //                   <h5 className="font-semibold mb-3">Products:</h5>
// // // // // // //                   {order.products.map((p, i) => (
// // // // // // //                     <div
// // // // // // //                       className="d-flex align-items-center border-top py-2"
// // // // // // //                       key={i}
// // // // // // //                     >
// // // // // // //                       <div className="flex-shrink-0 me-3">
// // // // // // //                         {/* Replace with your image component logic */}
// // // // // // //                         {/* <img src={`/api/v1/product/product-photo/${p.product._id}`} alt={p.product.name} style={{ width: '60px', height: '60px', objectFit: 'cover' }} className="rounded" /> */}
// // // // // // //                       </div>
// // // // // // //                       <div className="flex-grow-1">
// // // // // // //                         <p className="mb-0 font-medium">{p.product.name}</p>
// // // // // // //                         <small className="text-muted">
// // // // // // //                           Price: ${p.product.price} | Qty: {p.quantity}
// // // // // // //                         </small>
// // // // // // //                       </div>
// // // // // // //                     </div>
// // // // // // //                   ))}
// // // // // // //                 </div>
// // // // // // //               </div>
// // // // // // //             ))}
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     </Layout>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default Orders;

// // // // // // import React, { useEffect, useState } from "react";
// // // // // // import axios from "axios";
// // // // // // import { useAuth } from "../context/auth";
// // // // // // import UserMenu from "../Components/Layout/UserMenu"
// // // // // // const OrdersPage = () => {
// // // // // //   const [orders, setOrders] = useState([]);
// // // // // //   const [auth] = useAuth();

// // // // // //   const loadOrders = async () => {
// // // // // //     try {
// // // // // //       const { data } = await axios.get("/api/v1/orders/user-orders", {
// // // // // //         headers: {
// // // // // //           Authorization: `Bearer ${auth?.token}`,
// // // // // //         },
// // // // // //       });

// // // // // //       if (data.success) setOrders(data.orders);
// // // // // //     } catch (error) {
// // // // // //       console.error("Error fetching orders:", error);
// // // // // //     }
// // // // // //   };

// // // // // //   useEffect(() => {
// // // // // //     if (auth?.token) loadOrders();
// // // // // //   }, [auth?.token]);

// // // // // //   return (
// // // // // //     <div className="container mt-4">
// // // // // //       <UserMenu/>
// // // // // //       <h2>Your Orders</h2>
// // // // // //       <hr />

// // // // // //       {orders.length === 0 ? (
// // // // // //         <p>No orders found.</p>
// // // // // //       ) : (
// // // // // //         <table className="table table-bordered table-hover">
// // // // // //           <thead className="table-dark">
// // // // // //             <tr>
// // // // // //               <th>Order ID</th>
// // // // // //               <th>Total</th>
// // // // // //               <th>Payment</th>
// // // // // //               <th>Status</th>
// // // // // //               <th>Items</th>
// // // // // //               <th>Date</th>
// // // // // //             </tr>
// // // // // //           </thead>

// // // // // //           <tbody>
// // // // // //             {orders.map((order) => (
// // // // // //               <tr key={order._id}>
// // // // // //                 <td>{order._id}</td>
// // // // // //                 <td>₹{order.totalAmount}</td>
// // // // // //                 <td>{order.paymentMethod}</td>
// // // // // //                 <td>{order.paymentStatus}</td>

// // // // // //                 <td>
// // // // // //                   {order.orderItems.map((item) => (
// // // // // //                     <div key={item._id}>
// // // // // //                       {item.name} — ₹{item.price} x {item.quantity}
// // // // // //                     </div>
// // // // // //                   ))}
// // // // // //                 </td>

// // // // // //                 <td>{new Date(order.createdAt).toLocaleDateString()}</td>
// // // // // //               </tr>
// // // // // //             ))}
// // // // // //           </tbody>
// // // // // //         </table>
// // // // // //       )}
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default OrdersPage;


// // // // // import React, { useEffect, useState } from "react";
// // // // // import axios from "axios";
// // // // // import { useAuth } from "../context/auth";

// // // // // const OrdersPage = () => {
// // // // //   const [orders, setOrders] = useState([]);
// // // // //   const [auth] = useAuth();

// // // // //   const loadOrders = async () => {
// // // // //     try {
// // // // //       const { data } = await axios.get("/api/v1/orders/user-orders", {
// // // // //         headers: { Authorization: `Bearer ${auth?.token}` },
// // // // //       });
// // // // //       if (data.success) setOrders(data.orders);
// // // // //     } catch (error) {
// // // // //       console.error("Error fetching orders:", error);
// // // // //     }
// // // // //   };

// // // // //   useEffect(() => {
// // // // //     if (auth?.token) loadOrders();
// // // // //   }, [auth?.token]);

// // // // //   return (
// // // // //     <div className="container mt-4">
// // // // //       <h2>Your Orders</h2>
// // // // //       <hr />
// // // // //       {orders.length === 0 ? (
// // // // //         <p>No orders found.</p>
// // // // //       ) : (
// // // // //         <table className="table table-bordered table-hover">
// // // // //           <thead className="table-dark">
// // // // //             <tr>
// // // // //               <th>Order ID</th>
// // // // //               <th>Total</th>
// // // // //               <th>Payment Method</th>
// // // // //               <th>Payment Status</th>
// // // // //               <th>Shipping Status</th>
// // // // //               <th>Items</th>
// // // // //               <th>Date</th>
// // // // //             </tr>
// // // // //           </thead>
// // // // //           <tbody>
// // // // //             {orders.map((order) => (
// // // // //               <tr key={order._id}>
// // // // //                 <td>{order._id}</td>
// // // // //                 <td>₹{order.totalAmount}</td>
// // // // //                 <td>{order.paymentMethod}</td>
// // // // //                 <td>{order.paymentStatus}</td>
// // // // //                 <td>{order.shippingStatus}</td>
// // // // //                 <td>
// // // // //                   {order.orderItems.map((it, idx) => (
// // // // //                     <div key={`${it._id}-${idx}`}>
// // // // //                       {it.name} — ₹{it.price} x {it.quantity}
// // // // //                     </div>
// // // // //                   ))}
// // // // //                 </td>
// // // // //                 <td>{new Date(order.createdAt).toLocaleString()}</td>
// // // // //               </tr>
// // // // //             ))}
// // // // //           </tbody>
// // // // //         </table>
// // // // //       )}
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default OrdersPage;


// // // // import React, { useEffect, useState } from "react";
// // // // import axios from "axios";
// // // // import { useAuth } from "../context/auth";

// // // // const Orders = () => {
// // // //   const [orders, setOrders] = useState([]);
// // // //   const [auth] = useAuth();

// // // //   const loadOrders = async () => {
// // // //     try {
// // // //       const { data } = await axios.get("/api/v1/orders/user-orders", {
// // // //         headers: { Authorization: `Bearer ${auth?.token}` },
// // // //       });
// // // //       if (data.success) setOrders(data.orders);
// // // //     } catch (error) {
// // // //       console.error("Error fetching orders:", error);
// // // //     }
// // // //   };

// // // //   useEffect(() => {
// // // //     if (auth?.token) loadOrders();
// // // //   }, [auth?.token]);

// // // //   return (
// // // //     <div className="container mt-4">
// // // //       <h2>Your Orders</h2>
// // // //       <hr />
// // // //       {orders.length === 0 ? (
// // // //         <p>No orders found.</p>
// // // //       ) : (
// // // //         <table className="table table-bordered table-hover">
// // // //           <thead className="table-dark">
// // // //             <tr>
// // // //               <th>Order ID</th>
// // // //               <th>Total</th>
// // // //               <th>Payment Method</th>
// // // //               <th>Payment Status</th>
// // // //               <th>Shipping Status</th>
// // // //               <th>Items</th>
// // // //               <th>Date</th>
// // // //             </tr>
// // // //           </thead>
// // // //           <tbody>
// // // //             {orders.map((order) => (
// // // //               <tr key={order._id}>
// // // //                 <td>{order._id}</td>
// // // //                 <td>₹{order.totalAmount}</td>
// // // //                 <td>{order.paymentMethod}</td>
// // // //                 <td>{order.paymentStatus}</td>
// // // //                 <td>{order.shippingStatus}</td>
// // // //                 <td>
// // // //                   {order.orderItems.map((it, idx) => (
// // // //                     <div key={`${it._id}-${idx}`}>
// // // //                       {it.name} — ₹{it.price} x {it.quantity}
// // // //                     </div>
// // // //                   ))}
// // // //                 </td>
// // // //                 <td>{new Date(order.createdAt).toLocaleString()}</td>
// // // //               </tr>
// // // //             ))}
// // // //           </tbody>
// // // //         </table>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Orders;

// // // import React, { useEffect, useState } from "react";
// // // import axios from "axios";
// // // import { useAuth } from "../context/auth";
// // // import UserMenu from "../Components/Layout/UserMenu"

// // // const Orders = () => {
// // //   const [orders, setOrders] = useState([]);
// // //   const [auth] = useAuth();

// // //   const loadOrders = async () => {
// // //     try {
// // //       const { data } = await axios.get("/api/v1/orders/user-orders", {
// // //         headers: { Authorization: `Bearer ${auth?.token}` },
// // //       });

// // //       if (data.success) setOrders(data.orders);
// // //     } catch (error) {
// // //       console.error("Error fetching orders:", error);
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     if (auth?.token) loadOrders();
// // //   }, [auth?.token]);

// // //   return (
// // //     <div className="container py-4">
// // //       <UserMenu/>
// // //       <h2 className="mb-3">Your Orders</h2>
// // //       <hr />

// // //       {orders.length === 0 ? (
// // //         <p>No orders found.</p>
// // //       ) : (
// // //         orders.map((order, orderIndex) => (
// // //           <div
// // //             key={order._id}
// // //             className="card shadow-sm mb-4 border-0 p-3"
// // //             style={{ borderRadius: "12px" }}
// // //           >
// // //             {/* ORDER HEADER */}
// // //             <div className="d-flex justify-content-between align-items-center mb-3">
// // //               <div>
// // //                 <h5 className="mb-1">Order #{order._id}</h5>
// // //                 <small className="text-muted">
// // //                   Date: {new Date(order.createdAt).toLocaleString()}
// // //                 </small>
// // //                 <br />
// // //                 <small className="text-muted">User: {auth?.user?.name}</small>
// // //               </div>

// // //               <div className="text-end">
// // //                 <span className="badge bg-primary me-2">
// // //                   {order.paymentMethod}
// // //                 </span>
// // //                 <span
// // //                   className={`badge ${
// // //                     order.paymentStatus === "Paid"
// // //                       ? "bg-success"
// // //                       : "bg-warning text-dark"
// // //                   }`}
// // //                 >
// // //                   {order.paymentStatus}
// // //                 </span>
// // //                 <div className="mt-1">
// // //                   <span className="badge bg-info text-dark">
// // //                     {order.shippingStatus}
// // //                   </span>
// // //                 </div>
// // //               </div>
// // //             </div>

// // //             {/* ORDER ITEMS */}
// // //             <div className="border-top pt-3">
// // //               {order.orderItems.map((item, idx) => (
// // //                 <div
// // //                   key={`${item._id}-${idx}`}
// // //                   className="d-flex align-items-center mb-3"
// // //                 >
// // //                   {/* IMAGE */}
// // //                   <img
// // //                     src={`/api/v1/product/product-photo/${item._id}`}
// // //                     alt={item.name}
// // //                     style={{
// // //                       width: "90px",
// // //                       height: "90px",
// // //                       objectFit: "cover",
// // //                       borderRadius: "8px",
// // //                       marginRight: "15px",
// // //                     }}
// // //                   />

// // //                   {/* INFO */}
// // //                   <div className="flex-grow-1">
// // //                     <h6 className="mb-1">{item.name}</h6>
// // //                     <p className="mb-1 text-muted">
// // //                       ₹{item.price} × {item.quantity}
// // //                     </p>
// // //                   </div>

// // //                   {/* TOTAL */}
// // //                   <h6 className="mb-0">₹{item.price * item.quantity}</h6>
// // //                 </div>
// // //               ))}
// // //             </div>

// // //             {/* ORDER TOTAL */}
// // //             <div className="border-top pt-3 d-flex justify-content-between">
// // //               <h5>Total Amount</h5>
// // //               <h5 className="fw-bold">₹{order.totalAmount}</h5>
// // //             </div>
// // //           </div>
// // //         ))
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default Orders;

// // import React, { useEffect, useState } from "react";
// // import axios from "axios";
// // import { useAuth } from "../context/auth";
// // import UserMenu from "../Components/Layout/UserMenu";

// // const Orders = () => {
// //   const [orders, setOrders] = useState([]);
// //   const [auth] = useAuth();

// //   const loadOrders = async () => {
// //     try {
// //       const { data } = await axios.get("/api/v1/orders/user-orders", {
// //         headers: { Authorization: `Bearer ${auth?.token}` },
// //       });

// //       if (data.success) setOrders(data.orders);
// //     } catch (error) {
// //       console.error("Error fetching orders:", error);
// //     }
// //   };

// //   useEffect(() => {
// //     if (auth?.token) loadOrders();
// //   }, [auth?.token]);

// //   return (
// //     <div className="container py-4">
      
// //       <UserMenu />

// //       <h2 className="fw-bold mb-3">Your Orders</h2>
// //       <hr />

// //       {orders.length === 0 ? (
// //         <p>No orders found.</p>
// //       ) : (
// //         orders.map((order) => (
// //           <div
// //             key={order._id}
// //             className="card border-0 shadow-sm mb-4 p-4"
// //             style={{ borderRadius: "14px" }}
// //           >
// //             {/* ORDER HEADER */}
// //             <div className="d-flex justify-content-between align-items-start mb-3">
// //               <div>
// //                 <h5 className="fw-bold">Order #{order._id}</h5>

// //                 <div className="text-muted small">
// //                   <div>
// //                     Placed on: {new Date(order.createdAt).toLocaleString()}
// //                   </div>
// //                   <div>User: {auth?.user?.name}</div>
// //                 </div>
// //               </div>

// //               {/* ORDER BADGES */}
// //               <div className="text-end">
// //                 <span className="badge bg-primary px-3 py-2 me-2">
// //                   {order.paymentMethod}
// //                 </span>

// //                 <span
// //                   className={`badge px-3 py-2 ${
// //                     order.paymentStatus === "Paid"
// //                       ? "bg-success"
// //                       : "bg-warning text-dark"
// //                   }`}
// //                 >
// //                   {order.paymentStatus}
// //                 </span>

// //                 <div className="mt-2">
// //                   <span className="badge bg-info text-dark px-3 py-2">
// //                     {order.shippingStatus}
// //                   </span>
// //                 </div>
// //               </div>
// //             </div>

// //             {/* ORDER ITEMS */}
// //             <div className="border-top pt-3">
// //               {order.orderItems.map((item, idx) => (
// //                 <div
// //                   key={`${item._id}-${idx}`}
// //                   className="d-flex align-items-center p-2 mb-3"
// //                   style={{
// //                     backgroundColor: "#fafafa",
// //                     borderRadius: "10px",
// //                   }}
// //                 >
// //                   {/* IMAGE */}
// //                   <img
// //                     src={`/api/v1/product/product-photo/${item._id}`}
// //                     alt={item.name}
// //                     style={{
// //                       width: "100px",
// //                       height: "100px",
// //                       objectFit: "cover",
// //                       borderRadius: "12px",
// //                       marginRight: "15px",
// //                     }}
// //                   />

// //                   {/* PRODUCT TEXT */}
// //                   <div className="flex-grow-1">
// //                     <h6 className="fw-semibold mb-1">{item.name}</h6>
// //                     <p className="text-muted small mb-1">
// //                       ₹{item.price} × {item.quantity}
// //                     </p>
// //                   </div>

// //                   {/* TOTAL PRICE PER ITEM */}
// //                   <div>
// //                     <h6 className="fw-bold">₹{item.price * item.quantity}</h6>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>

// //             {/* ORDER TOTAL */}
// //             <div className="border-top pt-3 d-flex justify-content-between">
// //               <h5 className="fw-semibold">Total Amount</h5>
// //               <h4 className="fw-bold text-success">₹{order.totalAmount}</h4>
// //             </div>
// //           </div>
// //         ))
// //       )}
// //     </div>
// //   );
// // };

// // export default Orders;

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Layout from "../Components/Layout/Layout";
// import { useAuth } from "../context/auth";
// import UserMenu from "../Components/Layout/UserMenu";

// const Orders = () => {
//   const [orders, setOrders] = useState([]);
//   const [auth] = useAuth();

//   const loadOrders = async () => {
//     try {
//       const { data } = await axios.get("/api/v1/orders/user-orders", {
//         headers: { Authorization: `Bearer ${auth?.token}` },
//       });
//       if (data.success) setOrders(data.orders);
//     } catch (error) {
//       console.error("Error fetching orders:", error);
//     }
//   };

//   useEffect(() => {
//     if (auth?.token) loadOrders();
//   }, [auth?.token]);

//   return (
//     <div className="container-fluid m-3 p-3 dashboard">
//       <div className="row">
//         {/* LEFT SIDE MENU */}
//         <div className="col-md-3">
//           <UserMenu />
//         </div>

//         {/* RIGHT SIDE CONTENT */}
//         <div className="col-md-9">
//           <h2 className="fw-bold mb-3">Your Orders</h2>
//           <hr />

//           {orders.length === 0 ? (
//             <p>No orders found.</p>
//           ) : (
//             orders.map((order) => (
//               <div
//                 key={order._id}
//                 className="card border-0 shadow-sm mb-4 p-4"
//                 style={{ borderRadius: "14px" }}
//               >
//                 {/* ORDER HEADER */}
//                 <div className="d-flex justify-content-between align-items-start mb-3">
//                   <div>
//                     <h5 className="fw-bold">Order #{order._id}</h5>
//                     <div className="text-muted small">
//                       <div>
//                         Placed on: {new Date(order.createdAt).toLocaleString()}
//                       </div>
//                       <div>User: {auth?.user?.name}</div>
//                     </div>
//                   </div>

//                   {/* ORDER STATUS BADGES */}
//                   <div className="text-end">
//                     <span className="badge bg-primary px-3 py-2 me-2">
//                       {order.paymentMethod}
//                     </span>

//                     <span
//                       className={`badge px-3 py-2 ${
//                         order.paymentStatus === "Paid"
//                           ? "bg-success"
//                           : "bg-warning text-dark"
//                       }`}
//                     >
//                       {order.paymentStatus}
//                     </span>

//                     <div className="mt-2">
//                       <span className="badge bg-info text-dark px-3 py-2">
//                         {order.shippingStatus}
//                       </span>
//                     </div>
//                   </div>
//                 </div>

//                 {/* ORDER ITEMS */}
//                 <div className="border-top pt-3">
//                   {order.orderItems.map((item, idx) => (
//                     <div
//                       key={`${item._id}-${idx}`}
//                       className="d-flex align-items-center p-2 mb-3"
//                       style={{
//                         backgroundColor: "#fafafa",
//                         borderRadius: "10px",
//                       }}
//                     >
//                       <img
//                         src={`/api/v1/product/product-photo/${item._id}`}
//                         alt={item.name}
//                         style={{
//                           width: "100px",
//                           height: "100px",
//                           objectFit: "cover",
//                           borderRadius: "12px",
//                           marginRight: "15px",
//                         }}
//                       />

//                       <div className="flex-grow-1">
//                         <h6 className="fw-semibold mb-1">{item.name}</h6>
//                         <p className="text-muted small mb-1">
//                           ₹{item.price} × {item.quantity}
//                         </p>
//                       </div>

//                       <div>
//                         <h6 className="fw-bold">
//                           ₹{item.price * item.quantity}
//                         </h6>
//                       </div>
//                     </div>
//                   ))}
//                 </div>

//                 {/* TOTAL */}
//                 <div className="border-top pt-3 d-flex justify-content-between">
//                   <h5 className="fw-semibold">Total Amount</h5>
//                   <h4 className="fw-bold text-success">₹{order.totalAmount}</h4>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Orders;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/auth";
import UserMenu from "../Components/Layout/UserMenu";
import Layout from "../Components/Layout/Layout";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [auth] = useAuth();

  const loadOrders = async () => {
    try {
      const { data } = await axios.get("/api/v1/orders/user-orders", {
        headers: { Authorization: `Bearer ${auth?.token}` },
      });

      if (data.success) setOrders(data.orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  useEffect(() => {
    if (auth?.token) loadOrders();
  }, [auth?.token]);

  return (
    <Layout title="Your Orders">
      <div className="container-fluid m-3 p-3 dashboard">
        <div className="row">
          {/* LEFT MENU */}
          <div className="col-md-3">
            <UserMenu />
          </div>

          {/* RIGHT ORDERS LIST */}
          <div className="col-md-9">
            <h2 className="fw-bold mb-3">Your Orders</h2>
            <hr />

            {orders.length === 0 ? (
              <p>No orders found.</p>
            ) : (
              orders.map((order) => (
                <div
                  key={order._id}
                  className="card border-0 shadow-sm mb-4 p-4"
                  style={{ borderRadius: "14px" }}
                >
                  {/* HEADER */}
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <h5 className="fw-bold">Order #{order._id}</h5>
                      <div className="text-muted small">
                        <div>
                          Placed on:{" "}
                          {new Date(order.createdAt).toLocaleString()}
                        </div>
                        <div>User: {auth?.user?.name}</div>
                      </div>
                    </div>

                    {/* BADGES */}
                    <div className="text-end">
                      <span className="badge bg-primary px-3 py-2 me-2">
                        {order.paymentMethod}
                      </span>

                      <span
                        className={`badge px-3 py-2 ${
                          order.paymentStatus === "Paid"
                            ? "bg-success"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {order.paymentStatus}
                      </span>

                      <div className="mt-2">
                        <span className="badge bg-info text-dark px-3 py-2">
                          {order.shippingStatus}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* ORDER ITEMS */}
                  <div className="border-top pt-3">
                    {order.orderItems.map((item, idx) => (
                      <div
                        key={`${item._id}-${idx}`}
                        className="d-flex align-items-center p-2 mb-3"
                        style={{
                          backgroundColor: "#fafafa",
                          borderRadius: "10px",
                        }}
                      >
                        <img
                          src={`/api/v1/product/product-photo/${item._id}`}
                          alt={item.name}
                          style={{
                            width: "100px",
                            height: "100px",
                            objectFit: "cover",
                            borderRadius: "12px",
                            marginRight: "15px",
                          }}
                        />

                        <div className="flex-grow-1">
                          <h6 className="fw-semibold mb-1">{item.name}</h6>
                          <p className="text-muted small mb-1">
                            ₹{item.price} × {item.quantity}
                          </p>
                        </div>

                        <div>
                          <h6 className="fw-bold">
                            ₹{item.price * item.quantity}
                          </h6>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* TOTAL */}
                  <div className="border-top pt-3 d-flex justify-content-between">
                    <h5 className="fw-semibold">Total Amount</h5>
                    <h4 className="fw-bold text-success">
                      ₹{order.totalAmount}
                    </h4>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Orders;

