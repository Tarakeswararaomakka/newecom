// // // // src/Components/Payment/PaymentOptions.jsx

// // // import React, { useState } from "react";
// // // import axios from "axios";
// // // import toast from "react-hot-toast";
// // // import { useAuth } from "../../../context/auth";
// // // import { useCart } from "../../../context/Cart";
// // // import { useNavigate } from "react-router-dom";
// // // import PayPalPayment from "./PayPalPayment"; // Import the PayPal Component

// // // const PaymentOptions = ({ cartTotal, cartItems }) => {
// // //   const [paymentMethod, setPaymentMethod] = useState("");
// // //   const [loading, setLoading] = useState(false);
// // //   const [auth] = useAuth();
// // //   const [, setCart] = useCart(); // Destructure to get setCart
// // //   const navigate = useNavigate();

// // //   // Ensure cartTotal is a number, not a formatted string
// // //   const totalAmount = cartItems.reduce((acc, item) => acc + item.price, 0);

// // //   // --- COD HANDLER ---
// // //   const handleCODOrder = async () => {
// // //     if (!auth?.user?.address) {
// // //       toast.error("Please update your delivery address first.");
// // //       return;
// // //     }

// // //     try {
// // //       setLoading(true);
// // //       const { data } = await axios.post("/api/v1/orders/cod", {
// // //         cartItems,
// // //         totalAmount,
// // //         shippingAddress: auth.user.address, // Pass address from auth context
// // //       });

// // //       if (data?.success) {
// // //         toast.success("COD Order Placed Successfully!");
// // //         localStorage.removeItem("cart");
// // //         setCart([]); // Clear cart context
// // //         navigate("/dashboard/user/orders"); // Redirect to orders
// // //       } else {
// // //         toast.error(data.message || "Failed to place COD order.");
// // //       }
// // //     } catch (error) {
// // //       console.error("COD Order Error:", error);
// // //       toast.error("Error placing COD order. Please try again.");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   return (
// // //     <div className="mt-4 p-3 border rounded">
// // //       <h5 className="fw-semibold mb-3">Select Payment Option</h5>

// // //       {/* Payment Method Selector */}
// // //       <div
// // //         className="d-flex flex-column gap-2 mb-3"
// // //         onChange={(e) => setPaymentMethod(e.target.value)}
// // //       >
// // //         <label className="form-check-label">
// // //           <input
// // //             type="radio"
// // //             value="PayPal"
// // //             name="paymentMethod"
// // //             className="form-check-input me-2"
// // //           />
// // //           Pay with PayPal or Card (Online)
// // //         </label>
// // //         <label className="form-check-label">
// // //           <input
// // //             type="radio"
// // //             value="COD"
// // //             name="paymentMethod"
// // //             className="form-check-input me-2"
// // //           />
// // //           Cash on Delivery (COD)
// // //         </label>
// // //       </div>

// // //       <hr />

// // //       {/* Conditional Display */}
// // //       {paymentMethod === "PayPal" && (
// // //         <div className="mt-3">
// // //           <p className="text-info">Proceed with a secure online payment:</p>
// // //           {/* The PayPalPayment component handles the full transaction lifecycle */}
// // //           <PayPalPayment
// // //             amount={totalAmount.toFixed(2)}
// // //             cartItems={cartItems}
// // //             shippingAddress={auth.user.address}
// // //           />
// // //         </div>
// // //       )}

// // //       {paymentMethod === "COD" && (
// // //         <div className="mt-3">
// // //           <p>You will pay **{cartTotal}** upon receiving the order.</p>
// // //           <button
// // //             className="btn btn-primary w-100 py-2 fw-bold"
// // //             onClick={handleCODOrder}
// // //             disabled={loading || !auth?.user?.address}
// // //           >
// // //             {loading ? "Placing Order..." : "Place Order (Pay on Delivery)"}
// // //           </button>
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default PaymentOptions;


// // // src/Components/Payment/PaymentOptions.jsx

// // import React, { useState } from "react";
// // import axios from "axios";
// // import toast from "react-hot-toast";
// // import { useAuth } from "../../../context/auth";
// // import { useCart } from "../../../context/Cart";
// // import { useNavigate } from "react-router-dom";
// // import PayPalPayment from "./PayPalPayment";

// // const PaymentOptions = ({ cartItems }) => {
// //   const [paymentMethod, setPaymentMethod] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const [auth] = useAuth();
// //   const [, setCart] = useCart();
// //   const navigate = useNavigate();

// //   // FIXED: correct total calculation (price * quantity)
// //   const totalAmount = cartItems.reduce(
// //     (acc, item) => acc + item.price * (item.quantity || 1),
// //     0
// //   );

// //   // ------------------ COD ORDER HANDLER ------------------
// //   const handleCODOrder = async () => {
// //     if (!auth?.user?.address) {
// //       toast.error("Please update your delivery address first.");
// //       return;
// //     }

// //     try {
// //       setLoading(true);

// //       const { data } = await axios.post(
// //         "/api/v1/orders/cod",
// //         {
// //           cartItems,
// //           totalAmount,
// //           shippingAddress: auth.user.address,
// //         },
// //         {
// //           // FIXED: TOKEN HEADER ADDED to prevent 401
// //           headers: {
// //             Authorization: `Bearer ${auth?.token}`,
// //           },
// //         }
// //       );

// //       if (data?.success) {
// //         toast.success("COD Order Placed Successfully!");
// //         localStorage.removeItem("cart");
// //         setCart([]);
// //         navigate("/dashboard/user/orders");
// //       } else {
// //         toast.error(data.message || "Failed to place COD order.");
// //       }
// //     } catch (error) {
// //       console.error("COD Order Error:", error);
// //       toast.error("Error placing COD order. Please try again.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div className="mt-4 p-3 border rounded">
// //       <h5 className="fw-semibold mb-3">Select Payment Option</h5>

// //       {/* Payment Option Selection */}
// //       <div
// //         className="d-flex flex-column gap-2 mb-3"
// //         onChange={(e) => setPaymentMethod(e.target.value)}
// //       >
// //         <label className="form-check-label">
// //           <input
// //             type="radio"
// //             value="PayPal"
// //             name="paymentMethod"
// //             className="form-check-input me-2"
// //           />
// //           Pay with PayPal / Card (Online)
// //         </label>

// //         <label className="form-check-label">
// //           <input
// //             type="radio"
// //             value="COD"
// //             name="paymentMethod"
// //             className="form-check-input me-2"
// //           />
// //           Cash on Delivery (COD)
// //         </label>
// //       </div>

// //       <hr />

// //       {/* ----------------- PayPal Payment Block ----------------- */}
// //       {paymentMethod === "PayPal" && (
// //         <div className="mt-3">
// //           <p className="text-info">Proceed securely using PayPal:</p>

// //           <PayPalPayment
// //             amount={totalAmount.toFixed(2)}
// //             cartItems={cartItems}
// //             shippingAddress={auth?.user?.address}
// //           />
// //         </div>
// //       )}

// //       {/* ----------------- COD Payment Block ----------------- */}
// //       {paymentMethod === "COD" && (
// //         <div className="mt-3">
// //           <p>You will pay ₹{totalAmount} when your order arrives.</p>

// //           <button
// //             className="btn btn-primary w-100 py-2 fw-bold"
// //             onClick={handleCODOrder}
// //             disabled={loading}
// //           >
// //             {loading ? "Placing Order..." : "Place Order (COD)"}
// //           </button>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default PaymentOptions;

// import React, { useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { useAuth } from "../../../context/auth";
// import { useCart } from "../../../context/Cart";
// import { useNavigate } from "react-router-dom";
// import PayPalPayment from "./PayPalPayment";

// const PaymentOptions = ({ cartItems }) => {
//   const [paymentMethod, setPaymentMethod] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [auth] = useAuth();
//   const [, setCart] = useCart();
//   const navigate = useNavigate();

//   const totalAmount = cartItems.reduce(
//     (acc, item) => acc + item.price * (item.quantity || 1),
//     0
//   );

//   const clearCart = () => {
//     localStorage.removeItem("cart");
//     setCart([]);
//   };

//   const handleCODOrder = async () => {
//     if (!auth?.user?.address) {
//       toast.error("Please update your delivery address first.");
//       return;
//     }

//     try {
//       setLoading(true);
//       const { data } = await axios.post(
//         "/api/v1/orders/cod",
//         { cartItems, totalAmount, shippingAddress: auth.user.address },
//         { headers: { Authorization: `Bearer ${auth?.token}` } }
//       );

//       if (data?.success) {
//         toast.success("COD Order Placed Successfully!");
//         clearCart();
//         navigate("/dashboard/user/orders");
//       } else {
//         toast.error(data.message || "Failed to place COD order.");
//       }
//     } catch (error) {
//       console.error("COD Order Error:", error);
//       toast.error("Error placing COD order. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="mt-4 p-3 border rounded">
//       <h5 className="fw-semibold mb-3">Select Payment Option</h5>

//       <div
//         className="d-flex flex-column gap-2 mb-3"
//         onChange={(e) => setPaymentMethod(e.target.value)}
//       >
//         <label className="form-check-label">
//           <input
//             type="radio"
//             value="PayPal"
//             name="paymentMethod"
//             className="form-check-input me-2"
//           />
//           Pay with PayPal / Card (Online)
//         </label>
//         <label className="form-check-label">
//           <input
//             type="radio"
//             value="COD"
//             name="paymentMethod"
//             className="form-check-input me-2"
//           />
//           Cash on Delivery (COD)
//         </label>
//       </div>

//       <hr />

//       {paymentMethod === "PayPal" && (
//         <div className="mt-3">
//           <p className="text-info">Proceed securely using PayPal:</p>
//           <PayPalPayment
//             amount={totalAmount.toFixed(2)}
//             cartItems={cartItems}
//             shippingAddress={auth?.user?.address}
//             clearCart={clearCart}
//           />
//         </div>
//       )}

//       {paymentMethod === "COD" && (
//         <div className="mt-3">
//           <p>You will pay ₹{totalAmount} when your order arrives.</p>
//           <button
//             className="btn btn-primary w-100 py-2 fw-bold"
//             onClick={handleCODOrder}
//             disabled={loading}
//           >
//             {loading ? "Placing Order..." : "Place Order (COD)"}
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default PaymentOptions;
import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../../../context/auth";
import { useCart } from "../../../context/Cart";
import { useNavigate } from "react-router-dom";
import PayPalPayment from "./PayPalPayment"; // Keep this for PayPal/Card

const PaymentOptions = ({ cartItems }) => {
  const [paymentMethod, setPaymentMethod] = useState("");
  const [loading, setLoading] = useState(false);
  const [auth] = useAuth();
  const [, setCart] = useCart();
  const navigate = useNavigate();

  const totalAmount = cartItems.reduce(
    (acc, item) => acc + item.price * (item.quantity || 1),
    0
  );

  // Use fixed 2 decimals for the amount passed to payment gateways
  const paypalAmount = totalAmount.toFixed(2);

  const clearCart = () => {
    localStorage.removeItem("cart");
    setCart([]);
  };

  const handleCODOrder = async () => {
    if (!auth?.user?.address) {
      toast.error("Please update your delivery address first.");
      return;
    }

    try {
      setLoading(true);
      const { data } = await axios.post(
        "/api/v1/orders/cod",
        { cartItems, totalAmount, shippingAddress: auth.user.address },
        { headers: { Authorization: `Bearer ${auth?.token}` } }
      );

      if (data?.success) {
        toast.success("COD Order Placed Successfully!");
        clearCart();
        navigate("/dashboard/user/orders");
      } else {
        toast.error(data.message || "Failed to place COD order.");
      }
    } catch (error) {
      console.error("COD Order Error:", error);
      toast.error("Error placing COD order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Placeholder function for UPI/QR order - you will replace this
  const handleAlternativeOrder = () => {
    // In a real app, this would initiate a UPI or QR code payment flow
    toast.info(
      "UPI / QR payment flow is simulated. Please integrate a payment gateway."
    );
  };

  return (
    <div className="mt-4 p-3 border rounded shadow-lg bg-white">
      <h4 className="fw-bold mb-4 text-center text-primary">
        💰 Choose Payment Method 
      </h4>

      <div
        className="d-flex flex-column gap-3 mb-4"
        onChange={(e) => setPaymentMethod(e.target.value)}
      >
        {/* Option 1: PayPal (Covers PayPal Account & Debit/Credit Card) */}
        <label
          className={`form-check-label p-3 border rounded cursor-pointer ${
            paymentMethod === "PayPal"
              ? "border-primary bg-light-blue"
              : "bg-light"
          }`}
        >
          <input
            type="radio"
            value="PayPal"
            name="paymentMethod"
            className="form-check-input me-3"
            style={{ transform: "scale(1.2)" }}
          />
          <span className="fw-semibold">Online Payment (PayPal / Card)</span>
          <p className="text-muted small mb-0 mt-1 ps-4">
            Pay securely using PayPal or any Credit/Debit Card via PayPal's
            gateway.
          </p>
        </label>

        {/* Option 2: UPI / QR (Placeholder for future integration) */}
        <label
          className={`form-check-label p-3 border rounded cursor-pointer ${
            paymentMethod === "UPI"
              ? "border-primary bg-light-blue"
              : "bg-light"
          }`}
        >
          <input
            type="radio"
            value="UPI"
            name="paymentMethod"
            className="form-check-input me-3"
            style={{ transform: "scale(1.2)" }}
          />
          <span className="fw-semibold">UPI / QR Payment (Future Feature)</span>
          <p className="text-muted small mb-0 mt-1 ps-4">
            Secure payment via Google Pay, PhonePe, or other UPI apps.
          </p>
        </label>

        {/* Option 3: COD */}
        <label
          className={`form-check-label p-3 border rounded cursor-pointer ${
            paymentMethod === "COD"
              ? "border-primary bg-light-blue"
              : "bg-light"
          }`}
        >
          <input
            type="radio"
            value="COD"
            name="paymentMethod"
            className="form-check-input me-3"
            style={{ transform: "scale(1.2)" }}
          />
          <span className="fw-semibold">Cash on Delivery (COD)</span>
          <p className="text-muted small mb-0 mt-1 ps-4">
            Pay in cash when your order is delivered.
          </p>
        </label>
      </div>

      <hr />

      {/* RENDER SECTIONS BASED ON SELECTION */}

      {paymentMethod === "PayPal" && (
        <div className="mt-4 p-3 border-start border-5 border-success bg-white rounded shadow-sm">
          <p className="text-success fw-semibold">
            Total Payable (USD Equivalent): ${paypalAmount}
          </p>
          <p className="text-info small mb-3">
            A secure PayPal window will appear. You can log in to PayPal or
            select "Pay with Debit or Credit Card."
          </p>
          <PayPalPayment
            amount={paypalAmount}
            cartItems={cartItems}
            shippingAddress={auth?.user?.address}
            clearCart={clearCart}
          />
        </div>
      )}

      {paymentMethod === "UPI" && (
        <div className="mt-4 p-3 border-start border-5 border-warning bg-white rounded shadow-sm">
          <p className="fw-semibold text-warning">
            Total Payable: ₹{totalAmount}
          </p>
          <p className="text-muted small">
            This section is a placeholder. You need to integrate a payment
            provider (like Razorpay) here to generate the UPI QR code or payment
            link.
          </p>
          <button
            className="btn btn-warning w-100 py-2 fw-bold"
            onClick={handleAlternativeOrder}
          >
            Proceed to UPI / QR Payment (Simulated)
          </button>
        </div>
      )}

      {paymentMethod === "COD" && (
        <div className="mt-4 p-3 border-start border-5 border-info bg-white rounded shadow-sm">
          <p className="fw-semibold text-info">
            You will pay ₹{totalAmount} when your order arrives.
          </p>
          <button
            className="btn btn-primary w-100 py-2 fw-bold"
            onClick={handleCODOrder}
            disabled={loading}
          >
            {loading ? "Placing COD Order..." : "Place Order (COD)"}
          </button>
        </div>
      )}
    </div>
  );
};

export default PaymentOptions;