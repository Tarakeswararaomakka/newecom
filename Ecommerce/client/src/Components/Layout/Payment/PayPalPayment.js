// // // // src/Components/Payment/PayPalPayment.jsx

// // // import React from "react";
// // // import { PayPalButtons } from "@paypal/react-paypal-js";
// // // import axios from "axios";
// // // import toast from "react-hot-toast";
// // // import { useCart } from "../../../context/Cart";
// // // import { useNavigate } from "react-router-dom";
// // // import { useAuth } from "../../../context/auth";

// // // const PayPalPayment = ({ amount, cartItems, shippingAddress }) => {
// // //   const [, setCart] = useCart();
// // //   const navigate = useNavigate();
// // //   const [auth] = useAuth(); // Needed to confirm user ID

// // //   // 1. Creates the PayPal order on the client
// // //   const createOrder = (data, actions) => {
// // //     return actions.order.create({
// // //       purchase_units: [
// // //         {
// // //           amount: {
// // //             currency_code: "USD",
// // //             value: amount, // The final total price
// // //           },
// // //         },
// // //       ],
// // //     });
// // //   };

// // //   // 2. Captures the payment and sends details to your server
// // //   const onApprove = (data, actions) => {
// // //     return actions.order.capture().then(async (details) => {
// // //       // details contains the payment confirmation from PayPal

// // //       try {
// // //         // Call your backend route to save the order
// // //         const response = await axios.post("/api/v1/orders/paypal", {
// // //           orderData: details,
// // //           cartItems,
// // //           totalAmount: amount,
// // //           shippingAddress,
// // //           userId: auth.user._id, // Pass user ID for order creation
// // //         });

// // //         if (response.data?.success) {
// // //           toast.success("Payment Successful! Order Placed.");
// // //           localStorage.removeItem("cart");
// // //           setCart([]); // Clear cart context
// // //           navigate("/dashboard/user/orders"); // Redirect
// // //         } else {
// // //           // Handle server-side error even if payment succeeded
// // //           toast.error(
// // //             "Payment successful, but failed to record order. Contact support."
// // //           );
// // //         }
// // //       } catch (serverError) {
// // //         console.error("Server Order Creation Error:", serverError);
// // //         toast.error(
// // //           "Payment successful, but failed to record order due to server error."
// // //         );
// // //       }
// // //     });
// // //   };

// // //   const onError = (err) => {
// // //     console.error("PayPal Error:", err);
// // //     toast.error("PayPal transaction error.");
// // //   };

// // //   return (
// // //     <PayPalButtons
// // //       style={{ layout: "vertical" }}
// // //       createOrder={createOrder}
// // //       onApprove={onApprove}
// // //       onError={onError}
// // //       disabled={!shippingAddress} // Disable if no address
// // //     />
// // //   );
// // // };

// // // export default PayPalPayment;


// // import React from "react";
// // import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
// // import axios from "axios";
// // import toast from "react-hot-toast";
// // import { useAuth } from "../../../context/auth";
// // import { useCart } from "../../../context/Cart";
// // import { useNavigate } from "react-router-dom";

// // const PayPalPayment = ({
// //   amount,
// //   cartItems,
// //   shippingAddress,
// //   currency = "INR",
// // }) => {
// //   const [auth] = useAuth();
// //   const [, setCart] = useCart();
// //   const navigate = useNavigate();

// //   // 1. Initial configuration for the SDK
// //   const initialOptions = {
// //     // IMPORTANT: Replace with your actual PayPal client ID
// //     "client-id":
// //       process.env.REACT_APP_PAYPAL_CLIENT_ID || "YOUR_SANDBOX_CLIENT_ID",
// //     currency: currency, // Uses the prop (e.g., "INR")
// //     intent: "capture",
// //   };

// //   // Check for necessary data
// //   if (!auth?.token || !shippingAddress) {
// //     return (
// //       <div className="text-danger">Error: Missing user or address data.</div>
// //     );
// //   }

// //   // 2. Creates the PayPal Order on the client side
// //   const createOrder = (data, actions) => {
// //     return actions.order.create({
// //       purchase_units: [
// //         {
// //           description: "E-commerce Order",
// //           amount: {
// //             currency_code: currency, // CRITICAL: Must match the script currency
// //             value: amount, // The total amount passed from props
// //           },
// //         },
// //       ],
// //     });
// //   };

// //   // 3. Captures the payment and sends the order details to your backend
// //   const onApprove = async (data, actions) => {
// //     // Capture the payment through PayPal API
// //     const details = await actions.order.capture();

// //     try {
// //       // Send the entire order details to your server's /paypal endpoint
// //       const res = await axios.post(
// //         "/api/v1/orders/paypal",
// //         {
// //           cartItems: cartItems,
// //           paymentId: details.id, // PayPal's unique transaction ID
// //           payerId: details.payer.payer_id,
// //           totalAmount: amount,
// //           paymentStatus: details.status,
// //           shippingAddress: shippingAddress,
// //         },
// //         // CRITICAL: Must include the token for the requireSignIn middleware
// //         {
// //           headers: {
// //             Authorization: `Bearer ${auth.token}`,
// //           },
// //         }
// //       );

// //       if (res.data?.success) {
// //         toast.success("Payment Successful! Order Placed.");
// //         localStorage.removeItem("cart");
// //         setCart([]); // Clear cart context
// //         navigate("/dashboard/user/orders");
// //       } else {
// //         toast.error(
// //           res.data.message || "Payment successful, but failed to record order."
// //         );
// //       }
// //     } catch (error) {
// //       console.error("PayPal Capture Error:", error);
// //       toast.error("An error occurred after payment. Please contact support.");
// //     }
// //   };

// //   // 4. Handles errors
// //   const onError = (err) => {
// //     console.error("PayPal Error:", err);
// //     toast.error("PayPal transaction failed. Please try again.");
// //   };

// //   return (
// //     <PayPalScriptProvider options={initialOptions}>
// //       <PayPalButtons
// //         style={{ layout: "vertical" }}
// //         createOrder={createOrder}
// //         onApprove={onApprove}
// //         onError={onError}
// //       />
// //     </PayPalScriptProvider>
// //   );
// // };

// // export default PayPalPayment;

// import React from "react";
// import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { useAuth } from "../../../context/auth";
// import { useCart } from "../../../context/Cart";
// import { useNavigate } from "react-router-dom";

// const PayPalPayment = ({
//   amount,
//   cartItems,
//   shippingAddress,
//   currency = "INR",
// }) => {
//   const [auth] = useAuth();
//   const [, setCart] = useCart();
//   const navigate = useNavigate();

//   // 1. Initial configuration for the SDK
//   const initialOptions = {
//     // IMPORTANT: Use your actual client ID (Sandbox or Production)
//     "client-id":
//       process.env.REACT_APP_PAYPAL_CLIENT_ID ||
//       "ARz7AmLIYdHRXOZ3cZ35KFqa5TLyvkDpztMYQW_exozMckq06q-_nfX8ts6UVmHTwhCDHagzcOfMGh5Y",
//     currency: currency,
//     intent: "capture",
//     // CRITICAL: Add components and vault to enable advanced card/method display
//     components: "buttons,funding-eligibility,marks,card",
//     // OPTIONAL: Add funding sources if needed, e.g., funding-sources: 'card,paypal,paylater',
//   };

//   // Check for necessary data
//   if (!auth?.token || !shippingAddress) {
//     return (
//       <div className="text-danger p-3 bg-light rounded">
//         Error: Missing user or address data for payment processing.
//       </div>
//     );
//   }

//   // 2. Creates the PayPal Order on the client side
//   const createOrder = (data, actions) => {
//     return actions.order.create({
//       purchase_units: [
//         {
//           description: "E-commerce Order",
//           amount: {
//             currency_code: currency,
//             value: amount,
//           },
//         },
//       ],
//     });
//   };

//   // 3. Captures the payment and sends the order details to your backend
//   const onApprove = async (data, actions) => {
//     const details = await actions.order.capture();

//     try {
//       // Token injection is handled here for the backend API call
//       const res = await axios.post(
//         "/api/v1/orders/paypal",
//         {
//           cartItems: cartItems,
//           paymentId: details.id,
//           payerId: details.payer.payer_id,
//           totalAmount: amount,
//           paymentStatus: details.status, // Should be 'COMPLETED'
//           shippingAddress: shippingAddress,
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${auth.token}`,
//           },
//         }
//       );

//       if (res.data?.success) {
//         toast.success("Payment Successful! Order Placed.");
//         localStorage.removeItem("cart");
//         setCart([]);
//         navigate("/dashboard/user/orders");
//       } else {
//         // If payment was recorded but order failed to save on our end
//         toast.error(
//           "Payment successful, but failed to record order details. Contact support."
//         );
//       }
//     } catch (error) {
//       console.error("PayPal Capture/Order Error:", error);
//       toast.error(
//         "A critical error occurred after payment. Please contact support."
//       );
//     }
//   };

//   // 4. Handles errors
//   const onError = (err) => {
//     console.error("PayPal Error:", err);
//     toast.error(
//       "PayPal transaction failed. Please check the console for details."
//     );
//   };

//   return (
//     <PayPalScriptProvider options={initialOptions}>
//       {/* The style object is what customizes the appearance of the button/forms */}
//       <PayPalButtons
//         style={{
//           layout: "vertical",
//           color: "blue",
//           shape: "rect",
//           label: "pay",
//           tagline: false,
//         }}
//         createOrder={createOrder}
//         onApprove={onApprove}
//         onError={onError}
//       />
//     </PayPalScriptProvider>
//   );
// };

// export default PayPalPayment;

import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../../../context/auth";
import { useNavigate } from "react-router-dom";

const PayPalPayment = ({ amount, cartItems, shippingAddress, clearCart }) => {
  const paypalRef = useRef();
  const [loaded, setLoaded] = useState(false);
  const [auth] = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (document.getElementById("paypal-sdk")) {
      setLoaded(true);
      return;
    }
    const script = document.createElement("script");
    script.id = "paypal-sdk";
    script.src = `https://www.paypal.com/sdk/js?client-id=${process.env.REACT_APP_PAYPAL_CLIENT_ID}&currency=USD`;
    script.async = true;
    script.onload = () => setLoaded(true);
    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    if (!window.paypal) {
      console.error("PayPal SDK not loaded");
      return;
    }

    window.paypal
      .Buttons({
        createOrder: (data, actions) => {
          return actions.order.create({
            purchase_units: [{ amount: { value: String(amount) } }],
          });
        },

        onApprove: async (data, actions) => {
          try {
            const orderData = await actions.order.capture();

            const res = await axios.post(
              "/api/v1/orders/paypal",
              { orderData, cartItems, totalAmount: amount, shippingAddress },
              { headers: { Authorization: `Bearer ${auth?.token}` } }
            );

            if (res.data?.success) {
              toast.success("Payment successful and order created");
              if (typeof clearCart === "function") clearCart();
              navigate("/dashboard/user/orders");
            } else {
              toast.error(res.data?.message || "Order creation failed");
            }
          } catch (err) {
            console.error("PayPal onApprove error:", err);
            toast.error(
              "Payment succeeded but server error when creating order"
            );
          }
        },

        onError: (err) => {
          console.error("PayPal Button Error:", err);
          toast.error("PayPal error occurred");
        },
      })
      .render(paypalRef.current);
  }, [loaded, amount, cartItems, shippingAddress, auth, navigate, clearCart]);

  return <div ref={paypalRef} />;
};

export default PayPalPayment;
