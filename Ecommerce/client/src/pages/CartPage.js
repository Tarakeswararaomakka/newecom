// // // // // import React, { useState, useEffect } from "react";
// // // // // import Layout from "../Components/Layout/Layout";
// // // // // import { useCart } from "../context/Cart";
// // // // // import { useAuth } from "../context/auth";
// // // // // import { useNavigate } from "react-router-dom";
// // // // // // import DropIn from "braintree-web-drop-in-react";
// // // // // // import { AiFillWarning } from "react-icons/ai";
// // // // // import axios from "axios";
// // // // // import toast from "react-hot-toast";


// // // // // const CartPage = () => {
// // // // //   const [auth, setAuth] = useAuth();
// // // // //   const [cart, setCart] = useCart();
// // // // //   const [clientToken, setClientToken] = useState("");
// // // // //   const [instance, setInstance] = useState("");
// // // // //   const [loading, setLoading] = useState(false);
// // // // //   const navigate = useNavigate();

// // // // //   //total price
// // // // //   const totalPrice = () => {
// // // // //     try {
// // // // //       let total = 0;
// // // // //       cart?.map((item) => {
// // // // //         total = total + item.price;
// // // // //       });
// // // // //       return total.toLocaleString("en-US", {
// // // // //         style: "currency",
// // // // //         currency: "USD",
// // // // //       });
// // // // //     } catch (error) {
// // // // //       console.log(error);
// // // // //     }
// // // // //   };
// // // // //   //detele item
// // // // //   const removeCartItem = (pid) => {
// // // // //     try {
// // // // //       let myCart = [...cart];
// // // // //       let index = myCart.findIndex((item) => item._id === pid);
// // // // //       myCart.splice(index, 1);
// // // // //       setCart(myCart);
// // // // //       localStorage.setItem("cart", JSON.stringify(myCart));
// // // // //     } catch (error) {
// // // // //       console.log(error);
// // // // //     }
// // // // //   };

// // // // //   //get payment gateway token
// // // // //   const getToken = async () => {
// // // // //     try {
// // // // //       const { data } = await axios.get("/api/v1/product/braintree/token");
// // // // //       setClientToken(data?.clientToken);
// // // // //     } catch (error) {
// // // // //       console.log(error);
// // // // //     }
// // // // //   };
// // // // //   useEffect(() => {
// // // // //     getToken();
// // // // //   }, [auth?.token]);

// // // // //   //handle payments
// // // // //   const handlePayment = async () => {
// // // // //     try {
// // // // //       setLoading(true);
// // // // //       const { nonce } = await instance.requestPaymentMethod();
// // // // //       const { data } = await axios.post("/api/v1/product/braintree/payment", {
// // // // //         nonce,
// // // // //         cart,
// // // // //       });
// // // // //       setLoading(false);
// // // // //       localStorage.removeItem("cart");
// // // // //       setCart([]);
// // // // //       navigate("/dashboard/user/orders");
// // // // //       toast.success("Payment Completed Successfully ");
// // // // //     } catch (error) {
// // // // //       console.log(error);
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };
// // // // //   return (
// // // // //     <Layout>
// // // // //       <div className=" cart-page">
// // // // //         <div className="row">
// // // // //           <div className="col-md-12">
// // // // //             <h1 className="text-center bg-light p-2 mb-1">
// // // // //               {!auth?.user
// // // // //                 ? "Hello Guest"
// // // // //                 : `Hello  ${auth?.token && auth?.user?.name}`}
// // // // //               <p className="text-center">
// // // // //                 {cart?.length
// // // // //                   ? `You Have ${cart.length} items in your cart ${
// // // // //                       auth?.token ? "" : "please login to checkout !"
// // // // //                     }`
// // // // //                   : " Your Cart Is Empty"}
// // // // //               </p>
// // // // //             </h1>
// // // // //           </div>
// // // // //         </div>
// // // // //         <div className="container ">
// // // // //           <div className="row ">
// // // // //             <div className="col-md-7  p-0 m-0">
// // // // //               {cart?.map((p) => (
// // // // //                 <div className="row card flex-row" key={p._id}>
// // // // //                   <div className="col-md-4">
// // // // //                     <img
// // // // //                       src={`/api/v1/product/product-photo/${p._id}`}
// // // // //                       className="card-img-top"
// // // // //                       alt={p.name}
// // // // //                       width="100%"
// // // // //                       height={"130px"}
// // // // //                     />
// // // // //                   </div>
// // // // //                   <div className="col-md-4">
// // // // //                     <p>{p.name}</p>
// // // // //                     <p>{p.description.substring(0, 30)}</p>
// // // // //                     <p>Price : {p.price}</p>
// // // // //                   </div>
// // // // //                   <div className="col-md-4 cart-remove-btn">
// // // // //                     <button
// // // // //                       className="btn btn-danger"
// // // // //                       onClick={() => removeCartItem(p._id)}
// // // // //                     >
// // // // //                       Remove
// // // // //                     </button>
// // // // //                   </div>
// // // // //                 </div>
// // // // //               ))}
// // // // //             </div>
// // // // //             <div className="col-md-5 cart-summary ">
// // // // //               <h2>Cart Summary</h2>
// // // // //               <p>Total | Checkout | Payment</p>
// // // // //               <hr />
// // // // //               <h4>Total : {totalPrice()} </h4>
// // // // //               {auth?.user?.address ? (
// // // // //                 <>
// // // // //                   <div className="mb-3">
// // // // //                     <h4>Current Address</h4>
// // // // //                     <h5>{auth?.user?.address}</h5>
// // // // //                     <button
// // // // //                       className="btn btn-outline-warning"
// // // // //                       onClick={() => navigate("/dashboard/user/profile")}
// // // // //                     >
// // // // //                       Update Address
// // // // //                     </button>
// // // // //                   </div>
// // // // //                 </>
// // // // //               ) : (
// // // // //                 <div className="mb-3">
// // // // //                   {auth?.token ? (
// // // // //                     <button
// // // // //                       className="btn btn-outline-warning"
// // // // //                       onClick={() => navigate("/dashboard/user/profile")}
// // // // //                     >
// // // // //                       Update Address
// // // // //                     </button>
// // // // //                   ) : (
// // // // //                     <button
// // // // //                       className="btn btn-outline-warning"
// // // // //                       onClick={() =>
// // // // //                         navigate("/login", {
// // // // //                           state: "/cart",
// // // // //                         })
// // // // //                       }
// // // // //                     >
// // // // //                       Plase Login to checkout
// // // // //                     </button>
// // // // //                   )}
// // // // //                 </div>
// // // // //               )}
// // // // //               <div className="mt-2">
// // // // //                 {!clientToken || !auth?.token || !cart?.length ? (
// // // // //                   ""
// // // // //                 ) : (
// // // // //                   <>
// // // // //                     {/* <DropIn
// // // // //                       options={{
// // // // //                         authorization: clientToken,
// // // // //                         paypal: {
// // // // //                           flow: "vault",
// // // // //                         },
// // // // //                       }}
// // // // //                       onInstance={(instance) => setInstance(instance)}
// // // // //                     /> */}

// // // // //                     <button
// // // // //                       className="btn btn-primary"
// // // // //                       onClick={handlePayment}
// // // // //                       disabled={loading || !instance || !auth?.user?.address}
// // // // //                     >
// // // // //                       {loading ? "Processing ...." : "Make Payment"}
// // // // //                     </button>
// // // // //                   </>
// // // // //                 )}
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </div>
// // // // //     </Layout>
// // // // //   );
// // // // // };

// // // // // export default CartPage;

// // // // import React, { useState, useEffect } from "react";
// // // // import Layout from "../Components/Layout/Layout";
// // // // import { useCart } from "../context/Cart";
// // // // import { useAuth } from "../context/auth";
// // // // import { useNavigate } from "react-router-dom";
// // // // import axios from "axios";
// // // // import toast from "react-hot-toast";

// // // // const CartPage = () => {
// // // //   const [auth] = useAuth();
// // // //   const [cart, setCart] = useCart();
// // // //   const [clientToken, setClientToken] = useState("");
// // // //   const [instance, setInstance] = useState("");
// // // //   const [loading, setLoading] = useState(false);
// // // //   const navigate = useNavigate();

// // // //   //total price
// // // //   const totalPrice = () => {
// // // //     try {
// // // //       let total = 0;
// // // //       cart?.map((item) => {
// // // //         total = total + item.price;
// // // //       });
// // // //       return total.toLocaleString("en-US", {
// // // //         style: "currency",
// // // //         currency: "USD",
// // // //       });
// // // //     } catch (error) {
// // // //       console.log(error);
// // // //     }
// // // //   };

// // // //   //remove item
// // // //   const removeCartItem = (pid) => {
// // // //     try {
// // // //       let myCart = [...cart];
// // // //       let index = myCart.findIndex((item) => item._id === pid);
// // // //       myCart.splice(index, 1);
// // // //       setCart(myCart);
// // // //       localStorage.setItem("cart", JSON.stringify(myCart));
// // // //     } catch (error) {
// // // //       console.log(error);
// // // //     }
// // // //   };

// // // //   //get payment gateway token
// // // //   const getToken = async () => {
// // // //     try {
// // // //       const { data } = await axios.get("/api/v1/product/braintree/token");
// // // //       setClientToken(data?.clientToken);
// // // //     } catch (error) {
// // // //       console.log(error);
// // // //     }
// // // //   };
// // // //   useEffect(() => {
// // // //     getToken();
// // // //   }, [auth?.token]);

// // // //   //handle payments
// // // //   const handlePayment = async () => {
// // // //     try {
// // // //       setLoading(true);
// // // //       const { nonce } = await instance.requestPaymentMethod();
// // // //       const { data } = await axios.post("/api/v1/product/braintree/payment", {
// // // //         nonce,
// // // //         cart,
// // // //       });
// // // //       setLoading(false);
// // // //       localStorage.removeItem("cart");
// // // //       setCart([]);
// // // //       navigate("/dashboard/user/orders");
// // // //       toast.success("Payment Completed Successfully ");
// // // //     } catch (error) {
// // // //       console.log(error);
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   return (
// // // //     <Layout>
// // // //       <div className="container py-4">
// // // //         {/* HEADER */}
// // // //         <div className="text-center shadow-sm p-3 mb-4 rounded bg-white">
// // // //           <h2 className="fw-bold mb-1">
// // // //             {!auth?.user ? "Hello Guest" : `Hello ${auth?.user?.name}`}
// // // //           </h2>

// // // //           <p className="mb-0">
// // // //             {cart?.length
// // // //               ? `You have ${cart.length} items in your cart`
// // // //               : "Your Cart is Empty"}
// // // //           </p>
// // // //         </div>

// // // //         <div className="row">
// // // //           {/* CART ITEMS */}
// // // //           <div className="col-md-7">
// // // //             {cart?.length > 0 &&
// // // //               cart?.map((p) => (
// // // //                 <div
// // // //                   key={p._id}
// // // //                   className="d-flex p-3 mb-3 rounded shadow-sm cart-card"
// // // //                   style={{
// // // //                     transition: "0.3s",
// // // //                     cursor: "pointer",
// // // //                     background: "#fff",
// // // //                     borderRadius: "10px",
// // // //                   }}
// // // //                 >
// // // //                   <img
// // // //                     src={`/api/v1/product/product-photo/${p._id}`}
// // // //                     alt={p.name}
// // // //                     className="rounded"
// // // //                     style={{
// // // //                       width: "130px",
// // // //                       height: "130px",
// // // //                       objectFit: "cover",
// // // //                     }}
// // // //                   />

// // // //                   <div className="px-3" style={{ width: "60%" }}>
// // // //                     <h5 className="fw-semibold m-0">{p.name}</h5>
// // // //                     <small className="text-muted">
// // // //                       {p.description.substring(0, 50)}...
// // // //                     </small>
// // // //                     <p className="mt-2 fw-bold">Price: ${p.price}</p>
// // // //                   </div>

// // // //                   <div className="ms-auto d-flex align-items-center">
// // // //                     <button
// // // //                       className="btn btn-outline-danger"
// // // //                       onClick={() => removeCartItem(p._id)}
// // // //                     >
// // // //                       Remove
// // // //                     </button>
// // // //                   </div>
// // // //                 </div>
// // // //               ))}
// // // //           </div>

// // // //           {/* CART SUMMARY */}
// // // //           <div className="col-md-5">
// // // //             <div className="p-4 rounded shadow-sm bg-white">
// // // //               <h3 className="fw-bold mb-2">Cart Summary</h3>
// // // //               <hr />

// // // //               <h4 className="fw-bold text-success">Total: {totalPrice()}</h4>

// // // //               <div className="mt-4">
// // // //                 {auth?.user?.address ? (
// // // //                   <>
// // // //                     <h5 className="fw-semibold">Delivery Address</h5>
// // // //                     <p className="text-muted">{auth?.user?.address}</p>
// // // //                     <button
// // // //                       className="btn btn-outline-primary"
// // // //                       onClick={() => navigate("/dashboard/user/profile")}
// // // //                     >
// // // //                       Update Address
// // // //                     </button>
// // // //                   </>
// // // //                 ) : (
// // // //                   <>
// // // //                     {auth?.token ? (
// // // //                       <button
// // // //                         className="btn btn-outline-warning"
// // // //                         onClick={() => navigate("/dashboard/user/profile")}
// // // //                       >
// // // //                         Add Delivery Address
// // // //                       </button>
// // // //                     ) : (
// // // //                       <button
// // // //                         className="btn btn-outline-info"
// // // //                         onClick={() => navigate("/login", { state: "/cart" })}
// // // //                       >
// // // //                         Please Login to Checkout
// // // //                       </button>
// // // //                     )}
// // // //                   </>
// // // //                 )}
// // // //               </div>

// // // //               {/* PAYMENT BUTTON */}
// // // //               {clientToken && auth?.token && cart.length > 0 && (
// // // //                 <div className="mt-4">
// // // //                   <button
// // // //                     className="btn btn-success w-100 py-2 fw-bold shadow-sm"
// // // //                     onClick={handlePayment}
// // // //                     disabled={loading || !auth?.user?.address}
// // // //                   >
// // // //                     {loading ? "Processing Payment..." : "Make Payment"}
// // // //                   </button>
// // // //                 </div>
// // // //               )}
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       </div>

// // // //       {/* EFFECTS CSS */}
// // // //       <style>{`
// // // //         .cart-card:hover {
// // // //           transform: scale(1.01);
// // // //           box-shadow: 0px 4px 15px rgba(0,0,0,0.15);
// // // //         }
// // // //       `}</style>
// // // //     </Layout>
// // // //   );
// // // // };

// // // // export default CartPage;
// // // // src/Pages/CartPage.jsx - MODIFIED

// // // import React, { useEffect } from "react";
// // // import Layout from "../Components/Layout/Layout";
// // // import { useCart } from "../context/Cart";
// // // import { useAuth } from "../context/auth";
// // // import { useNavigate } from "react-router-dom";
// // // import PaymentOptions from "../Components/Layout/Payment/PaymentOptions"; // NEW IMPORT
// // // // NOTE: We don't need useState for clientToken, instance, or the getToken/handlePayment logic

// // // const CartPage = () => {
// // //     const [auth] = useAuth();
// // //     const [cart, setCart] = useCart();
// // //     // Removed Braintree states: [clientToken, setClientToken], [instance, setInstance], [loading, setLoading]
// // //     const navigate = useNavigate();

// // //     // The total price in a raw number format for calculations (e.g., 150.00)
// // //     const rawTotal = cart?.reduce((total, item) => total + item.price, 0) || 0;

// // //     // total price in formatted string for display
// // //     const formattedTotalPrice = () => {
// // //         return rawTotal.toLocaleString("en-US", {
// // //             style: "currency",
// // //             currency: "USD",
// // //         });
// // //     };

// // //     // detele item
// // //     const removeCartItem = (pid) => {
// // //         // ... (existing logic remains)
// // //         try {
// // //             let myCart = [...cart];
// // //             let index = myCart.findIndex((item) => item._id === pid);
// // //             myCart.splice(index, 1);
// // //             setCart(myCart);
// // //             localStorage.setItem("cart", JSON.stringify(myCart));
// // //         } catch (error) {
// // //             console.log(error);
// // //         }
// // //     };

// // //     return (
// // //         <Layout>
// // //             {/* ... (Existing JSX header and cart items remain the same) ... */}
// // //             <div className="container py-4">
// // //                 {/* HEADER */}
// // //                 <div className="text-center shadow-sm p-3 mb-4 rounded bg-white">
// // //                     <h2 className="fw-bold mb-1">
// // //                         {!auth?.user ? "Hello Guest" : `Hello ${auth?.user?.name}`}
// // //                     </h2>
// // //                     <p className="mb-0">
// // //                         {cart?.length
// // //                             ? `You have ${cart.length} items in your cart`
// // //                             : "Your Cart is Empty"}
// // //                     </p>
// // //                 </div>

// // //                 <div className="row">
// // //                     {/* CART ITEMS LIST */}
// // //                     <div className="col-md-7">
// // //                         {/* ... Existing Cart Item Mapping ... */}
// // //                         {cart?.length > 0 &&
// // //                             cart?.map((p) => (
// // //                                 // ... (cart item card remains)
// // //                                 <div key={p._id} className="d-flex p-3 mb-3 rounded shadow-sm cart-card" style={{ transition: "0.3s", cursor: "pointer", background: "#fff", borderRadius: "10px", }}>
// // //                                     <img src={`/api/v1/product/product-photo/${p._id}`} alt={p.name} className="rounded" style={{ width: "130px", height: "130px", objectFit: "cover", }} />
// // //                                     <div className="px-3" style={{ width: "60%" }}>
// // //                                         <h5 className="fw-semibold m-0">{p.name}</h5>
// // //                                         <small className="text-muted">{p.description.substring(0, 50)}...</small>
// // //                                         <p className="mt-2 fw-bold">Price: ${p.price}</p>
// // //                                     </div>
// // //                                     <div className="ms-auto d-flex align-items-center">
// // //                                         <button className="btn btn-outline-danger" onClick={() => removeCartItem(p._id)}>
// // //                                             Remove
// // //                                         </button>
// // //                                     </div>
// // //                                 </div>
// // //                             ))}
// // //                     </div>

// // //                     {/* CART SUMMARY & PAYMENT */}
// // //                     <div className="col-md-5">
// // //                         <div className="p-4 rounded shadow-sm bg-white">
// // //                             <h3 className="fw-bold mb-2">Cart Summary</h3>
// // //                             <hr />

// // //                             <h4 className="fw-bold text-success">Total: {formattedTotalPrice()}</h4>

// // //                             <div className="mt-4">
// // //                                 {/* Address Block (Keep existing logic) */}
// // //                                 {auth?.user?.address ? (
// // //                                     <>
// // //                                         <h5 className="fw-semibold">Delivery Address</h5>
// // //                                         <p className="text-muted">{auth?.user?.address}</p>
// // //                                         <button
// // //                                             className="btn btn-outline-primary mb-3"
// // //                                             onClick={() => navigate("/dashboard/user/profile")}
// // //                                         >
// // //                                             Update Address
// // //                                         </button>
// // //                                     </>
// // //                                 ) : (
// // //                                     // ... Login/Add Address buttons (Keep existing logic)
// // //                                     <>
// // //                                         {auth?.token ? (
// // //                                             <button className="btn btn-outline-warning mb-3" onClick={() => navigate("/dashboard/user/profile")}>
// // //                                                 Add Delivery Address
// // //                                             </button>
// // //                                         ) : (
// // //                                             <button className="btn btn-outline-info mb-3" onClick={() => navigate("/login", { state: "/cart" })}>
// // //                                                 Please Login to Checkout
// // //                                             </button>
// // //                                         )}
// // //                                     </>
// // //                                 )}
// // //                             </div>
                            
// // //                             {/* PAYMENT OPTIONS BLOCK */}
// // //                             {auth?.token && cart.length > 0 && auth?.user?.address && (
// // //                                 <PaymentOptions 
// // //                                     cartTotal={formattedTotalPrice()}
// // //                                     cartItems={cart}
// // //                                 />
// // //                             )}
                            
// // //                             {!auth?.token && (
// // //                                 <p className="text-danger text-center mt-3">Please log in to see payment options.</p>
// // //                             )}

// // //                         </div>
// // //                     </div>
// // //                 </div>
// // //             </div>
// // //             {/* ... (Existing style block) ... */}
// // //         </Layout>
// // //     );
// // // };

// // // export default CartPage;

// // import React from "react";
// // import PaymentOptions from "../Components/Layout/Payment/PaymentOptions";
// // import { useCart } from "../context/Cart";

// // const CartPage = () => {
// //   const [cart, setCart] = useCart();

// //   const cartTotal = cart.reduce(
// //     (acc, item) => acc + item.price * (item.quantity || 1),
// //     0
// //   );

// //   const clearCart = () => {
// //     localStorage.removeItem("cart");
// //     setCart([]);
// //   };

// //   return (
// //     <div className="container mt-4">
// //       <div className="row">
// //         {/* LEFT: Cart items */}
// //         <div className="col-md-8">
// //           <h3>Your Cart ({cart.length})</h3>
// //           {cart.length === 0 ? (
// //             <p>No items in cart</p>
// //           ) : (
// //             cart.map((item, index) => (
// //               <div
// //                 key={`${item._id}-${index}`}
// //                 className="border p-2 mb-2 d-flex justify-content-between align-items-center"
// //               >
// //                 <div>
// //                   <strong>{item.name}</strong>
// //                   <div>
// //                     ₹{item.price} x {item.quantity || 1}
// //                   </div>
// //                 </div>
// //                 <div>
// //                   <button
// //                     className="btn btn-danger btn-sm"
// //                     onClick={() => {
// //                       const newCart = cart.filter((c, i) => i !== index);
// //                       setCart(newCart);
// //                       localStorage.setItem("cart", JSON.stringify(newCart));
// //                     }}
// //                   >
// //                     Remove
// //                   </button>
// //                 </div>
// //               </div>
// //             ))
// //           )}
// //         </div>

// //         {/* RIGHT: Summary & Payment */}
// //         <div className="col-md-4">
// //           <div className="border p-3 mb-3">
// //             <h4>Summary</h4>
// //             <p>
// //               Total: <strong>₹{cartTotal}</strong>
// //             </p>
// //             <button
// //               className="btn btn-secondary w-100 mb-2"
// //               onClick={clearCart}
// //             >
// //               Clear Cart
// //             </button>
// //             <div>
// //               <h6>Shipping Address</h6>
// //               <p>
// //                 {/* show user's address from auth context where available */}
// //               </p>
// //             </div>
// //           </div>

// //           <PaymentOptions cartItems={cart} />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default CartPage;

// import React from "react";
// import { useCart } from "../context/Cart";
// import PaymentOptions from "../Components/Layout/Payment/PaymentOptions";

// const CartPage = () => {
//   const [cart, setCart] = useCart();

//   // Calculate total dynamically
//   const cartTotal = cart.reduce(
//     (acc, item) => acc + item.price * (item.quantity || 1),
//     0
//   );

//   // Remove single item
//   const removeItem = (index) => {
//     const newCart = [...cart];
//     newCart.splice(index, 1);
//     setCart(newCart);
//     localStorage.setItem("cart", JSON.stringify(newCart));
//   };

//   // Increase quantity
//   const increaseQty = (index) => {
//     const newCart = [...cart];
//     newCart[index].quantity = (newCart[index].quantity || 1) + 1;
//     setCart(newCart);
//     localStorage.setItem("cart", JSON.stringify(newCart));
//   };

//   // Decrease quantity
//   const decreaseQty = (index) => {
//     const newCart = [...cart];

//     // Minimum quantity = 1
//     if (newCart[index].quantity > 1) {
//       newCart[index].quantity -= 1;
//       setCart(newCart);
//       localStorage.setItem("cart", JSON.stringify(newCart));
//     }
//   };

//   const clearCart = () => {
//     setCart([]);
//     localStorage.removeItem("cart");
//   };

//   return (
//     <div className="container mt-4">
//       <div className="row">
//         {/* LEFT: Cart Items */}
//         <div className="col-md-8">
//           <h3>Your Cart ({cart.length})</h3>
//           <hr />

//           {cart.length === 0 && <h5>No items in your cart.</h5>}

//           {cart.map((item, index) => (
//             <div
//               key={`${item._id}-${index}`}
//               className="d-flex align-items-center border rounded p-3 mb-3 shadow-sm"
//             >
//               {/* IMAGE */}
//               <img
//                 src={`/api/v1/product/product-photo/${item._id}`}
//                 alt={item.name}
//                 style={{
//                   width: "110px",
//                   height: "110px",
//                   objectFit: "cover",
//                   borderRadius: "8px",
//                   marginRight: "15px",
//                 }}
//               />

//               {/* ITEM DETAILS */}
//               <div className="flex-grow-1">
//                 <h5 className="mb-1">{item.name}</h5>
//                 <p className="mb-1">₹{item.price}</p>

//                 {/* Quantity Buttons */}
//                 <div className="d-flex align-items-center">
//                   <button
//                     className="btn btn-outline-secondary btn-sm"
//                     onClick={() => decreaseQty(index)}
//                   >
//                     -
//                   </button>

//                   <span className="mx-2 fw-bold">{item.quantity || 1}</span>

//                   <button
//                     className="btn btn-outline-secondary btn-sm"
//                     onClick={() => increaseQty(index)}
//                   >
//                     +
//                   </button>
//                 </div>
//               </div>

//               {/* REMOVE BUTTON */}
//               <div>
//                 <button
//                   className="btn btn-danger btn-sm"
//                   onClick={() => removeItem(index)}
//                 >
//                   Remove
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* RIGHT: Summary + Payment */}
//         <div className="col-md-4">
//           <div className="border p-3 rounded shadow-sm">
//             <h4 className="mb-3">Order Summary</h4>
//             <h5>Total: ₹{cartTotal}</h5>
//             <button
//               className="btn btn-secondary w-100 mt-2"
//               onClick={clearCart}
//             >
//               Clear Cart
//             </button>
//           </div>

//           {/* Payment Section */}
//           {cart.length > 0 && (
//             <div className="mt-4">
//               <PaymentOptions cartItems={cart} />
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CartPage;

import React from "react";
import { useCart } from "../context/Cart";
import { useAuth } from "../context/auth"; // Need auth to check login state
import { useNavigate } from "react-router-dom"; // Need navigate
import Layout from "../Components/Layout/Layout";
// import PaymentOptions from "../Components/Layout/Payment/PaymentOptions"; // REMOVE THIS

const CartPage = () => {
  const [cart, setCart] = useCart();
  const [auth] = useAuth();
  const navigate = useNavigate();

  const cartTotal = cart.reduce(
    (acc, item) => acc + item.price * (item.quantity || 1),
    0
  );

  // ... (removeItem, increaseQty, decreaseQty, clearCart functions remain the same) ...
  const removeItem = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const increaseQty = (index) => {
    const newCart = [...cart];
    newCart[index].quantity = (newCart[index].quantity || 1) + 1;
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const decreaseQty = (index) => {
    const newCart = [...cart];
    if (newCart[index].quantity > 1) {
      newCart[index].quantity -= 1;
      setCart(newCart);
      localStorage.setItem("cart", JSON.stringify(newCart));
    }
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
  };

  const handleCheckout = () => {
    if (auth?.token) {
      navigate("/checkout");
    } else {
      // If not logged in, navigate to login with a redirect state
      navigate("/login", { state: "/checkout" });
    }
  };

  return (
    <Layout title="Your Shopping Cart">
      <div className="container mt-4">
        <h2 className="text-center mb-4">🛒 Shopping Cart</h2>
        <div className="row">
          {/* LEFT: Cart Items */}
          <div className="col-md-8 mb-4">
            <h3 className="fw-semibold">Your Items ({cart.length})</h3>
            <hr />

            {cart.length === 0 && (
              <h5 className="text-muted">No items in your cart.</h5>
            )}

            {cart.map((item, index) => (
              <div
                key={`${item._id}-${index}`}
                className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center border rounded p-3 mb-3 shadow-sm bg-light"
              >
                {/* IMAGE */}
                <img
                  src={`/api/v1/product/product-photo/${item._id}`}
                  alt={item.name}
                  style={{
                    width: "100px",
                    height: "100px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    marginRight: "15px",
                    marginBottom: "10px",
                  }}
                />

                {/* ITEM DETAILS */}
                <div className="flex-grow-1 w-100">
                  <h5 className="mb-1 fw-bold">{item.name}</h5>
                  <p className="mb-2">₹{item.price}</p>

                  {/* Quantity Buttons */}
                  <div className="d-flex align-items-center">
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => decreaseQty(index)}
                    >
                      -
                    </button>

                    <span className="mx-3 fw-bold">{item.quantity || 1}</span>

                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => increaseQty(index)}
                    >
                      +
                    </button>
                    <p className="ms-auto fw-bold mb-0 d-block d-sm-none">
                      Total: ₹{(item.price * (item.quantity || 1)).toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* REMOVE BUTTON & SUBTOTAL */}
                <div className="ms-sm-4 mt-2 mt-sm-0 d-flex flex-column align-self-end align-self-sm-center">
                  <p className="fw-bold mb-1 text-end d-none d-sm-block">
                    Subtotal: ₹{(item.price * (item.quantity || 1)).toFixed(2)}
                  </p>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => removeItem(index)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: Summary + Checkout Button */}
          <div className="col-md-4">
            <div
              className="border p-4 rounded shadow-lg bg-light mb-4 sticky-top"
              style={{ top: "20px" }}
            >
              <h4 className="mb-3 text-center text-secondary">Summary</h4>
              <div className="d-flex justify-content-between border-top pt-3">
                <h5 className="fw-semibold">Items Total:</h5>
                <h5 className="fw-bold">₹{cartTotal.toFixed(2)}</h5>
              </div>
              <div className="d-flex justify-content-between border-bottom pb-3">
                <h5 className="fw-semibold">Shipping:</h5>
                <h5 className="fw-bold text-success">Free</h5>
              </div>
              <div className="d-flex justify-content-between mt-3">
                <h4 className="fw-bolder text-primary">Payable:</h4>
                <h4 className="fw-bolder text-primary">
                  ₹{cartTotal.toFixed(2)}
                </h4>
              </div>

              <button
                className="btn btn-success w-100 py-2 fw-bold mt-4"
                onClick={handleCheckout}
                disabled={cart.length === 0}
              >
                Proceed to Checkout
              </button>
              <button
                className="btn btn-outline-danger w-100 mt-2"
                onClick={clearCart}
                disabled={cart.length === 0}
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CartPage;