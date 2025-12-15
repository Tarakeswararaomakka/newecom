// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { useAuth } from "../context/auth";
// import { useCart } from "../context/Cart";
// import Layout from "../Components/Layout/Layout";

// const CheckoutPage = () => {
//   // --- Context and Hooks ---
//   const [auth] = useAuth();
//   const [cart, setCart] = useCart();
//   const navigate = useNavigate();

//   // --- State for Payment Logic ---
//   const [paymentMethod, setPaymentMethod] = useState("");
//   const [loading, setLoading] = useState(false);

//   // --- Calculations & Data ---
//   const cartTotal = cart.reduce(
//     (acc, item) => acc + item.price * (item.quantity || 1),
//     0
//   );
//   const shippingCharge = 0;
//   const finalTotal = cartTotal + shippingCharge;
//   const displayAmount = finalTotal.toFixed(2);
//   const shippingAddress = auth?.user?.address;

//   // --- Utility Functions ---
//   const clearCart = () => {
//     localStorage.removeItem("cart");
//     setCart([]);
//   };

//   const checkAddress = () => {
//     if (!shippingAddress) {
//       toast.error(
//         "Please update your delivery address in your profile before proceeding."
//       );
//       return false;
//     }
//     return true;
//   };

//   // --- Initial Redirect Logic (Ensure user is logged in and cart is not empty) ---
//   useEffect(() => {
//     if (!auth?.token || cart.length === 0) {
//       if (!auth?.token) toast.error("Please log in to proceed.");
//       if (cart.length === 0) toast.error("Your cart is empty.");
//       navigate("/cart");
//     }
//   }, [auth, cart, navigate]);

//   // --- 1. DUMMY ORDER PLACEMENT (FOR CARD & UPI/QR) ---
//   const placeDummyOrder = (methodName) => {
//     if (!checkAddress()) return;

//     setLoading(true);
//     toast.loading(`Processing ${methodName} payment...`, {
//       id: "payment-loading",
//     });

//     // Simulate successful processing delay (professional touch)
//     setTimeout(() => {
//       // Success Simulation
//       toast.dismiss("payment-loading");
//       toast.success(`Payment successful! Order placed via ${methodName}.`);
//       clearCart();
//       setLoading(false);

//       // Redirect to Orders page
//       navigate("/dashboard/user/orders");
//     }, 2000);
//   };

//   // --- 2. COD ORDER PLACEMENT (YOUR WORKING API) ---
//   const handleCODOrder = async () => {
//     if (!checkAddress()) return;

//     try {
//       setLoading(true);
//       toast.loading("Placing COD Order...", { id: "cod-loading" });

//       const { data } = await axios.post(
//         "/api/v1/orders/cod",
//         { cartItems: cart, totalAmount: finalTotal, shippingAddress },
//         { headers: { Authorization: `Bearer ${auth?.token}` } }
//       );

//       toast.dismiss("cod-loading");

//       if (data?.success) {
//         toast.success("COD Order Placed Successfully!");
//         clearCart();
//         navigate("/dashboard/user/orders");
//       } else {
//         toast.error(data.message || "Failed to place COD order.");
//       }
//     } catch (error) {
//       toast.dismiss("cod-loading");
//       console.error("COD Order Error:", error);
//       toast.error("Error placing COD order. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // --- 3. DUMMY CARD FORM UI (Embedded directly) ---
//   const CardPaymentForm = () => (
//     <form
//       onSubmit={(e) => {
//         e.preventDefault();
//         placeDummyOrder("Credit/Debit Card");
//       }}
//     >
//       <h6 className="fw-bold mb-3 text-secondary">
//         Card Details (Simulated Gateway)
//       </h6>
//       <div className="mb-3">
//         <input
//           type="text"
//           className="form-control"
//           placeholder="Card Number (e.g., 4111 **** **** 1111)"
//           maxLength="16"
//           required
//         />
//       </div>
//       <div className="mb-3">
//         <input
//           type="text"
//           className="form-control"
//           placeholder="Card Holder Name"
//           required
//         />
//       </div>
//       <div className="row">
//         <div className="col-6">
//           <input
//             type="text"
//             className="form-control"
//             placeholder="MM/YY"
//             maxLength="5"
//             required
//           />
//         </div>
//         <div className="col-6">
//           <input
//             type="password"
//             className="form-control"
//             placeholder="CVV"
//             maxLength="3"
//             required
//           />
//         </div>
//       </div>
//       <p className="small text-danger mt-3 mb-0">
//         Note: This is a dummy form. No real payment is processed.
//       </p>
//       <button
//         type="submit"
//         className="btn btn-success w-100 fw-bold py-2 mt-3"
//         disabled={loading}
//       >
//         {loading ? "Simulating Payment..." : `Pay ₹${displayAmount}`}
//       </button>
//     </form>
//   );

//   // --- 4. DUMMY UPI/QR UI (Embedded directly) ---
//   const UPIPaymentForm = () => (
//     <div className="text-center">
//       <h6 className="fw-bold mb-3 text-secondary">Scan to Pay (Simulated)</h6>
//       <img
//         src="https://via.placeholder.com/150x150?text=Dummy+UPI+QR"
//         alt="QR Code Placeholder"
//         className="img-fluid border p-2 rounded mb-3"
//       />
//       <p className="small text-muted">
//         Scan the QR code above with your UPI app.
//       </p>
//       <p className="fw-semibold text-primary">Amount: ₹{displayAmount}</p>
//       <button
//         className="btn btn-info w-100 py-2 fw-bold mt-3"
//         onClick={() => placeDummyOrder("UPI/QR")}
//         disabled={loading}
//       >
//         {loading ? "Simulating Success..." : "Confirm UPI Payment (DUMMY)"}
//       </button>
//     </div>
//   );

//   // Handle case where cart is empty or not logged in (to prevent render errors during redirect)
//   if (cart.length === 0 || !auth?.token) {
//     return <Layout title="Checkout" />;
//   }

//   // --- MAIN RENDER ---
//   return (
//     <Layout title="Secure Checkout">
//       <div className="container py-4">
//         <h2 className="text-center fw-bold mb-5 text-primary">
//           🛒 Finalize Your Order
//         </h2>

//         {/* Professional Two-Column Layout (Stacks on mobile) */}
//         <div className="row justify-content-center g-4">
//           {/* LEFT COLUMN: Shipping Details & Order Summary */}
//           <div className="col-lg-5 col-md-12">
//             <div className="card shadow p-4 h-100 border-0">
//               <h4 className="fw-semibold mb-3 text-secondary">
//                 1. Delivery Information
//               </h4>
//               <hr />

//               {/* Address Display */}
//               <div className="mb-4">
//                 <h5 className="text-success mb-2 fw-bold">Ship To:</h5>
//                 <div
//                   className={`p-3 rounded ${
//                     shippingAddress
//                       ? "bg-light border-start border-4 border-success"
//                       : "bg-warning-subtle border-start border-4 border-danger"
//                   }`}
//                 >
//                   {shippingAddress ? (
//                     <p className="mb-0 text-dark">{shippingAddress}</p>
//                   ) : (
//                     <p className="mb-0 text-danger fw-semibold">
//                       Address Missing! Please update your profile.
//                     </p>
//                   )}
//                 </div>
//                 <button
//                   className="btn btn-outline-secondary btn-sm mt-2"
//                   onClick={() => navigate("/dashboard/user/profile")}
//                 >
//                   {shippingAddress ? "Change/Verify Address" : "Add Address"}
//                 </button>
//               </div>

//               {/* Order Summary */}
//               <h4 className="fw-semibold mt-4 mb-3 text-secondary">
//                 Order Summary
//               </h4>
//               <hr />
//               <div className="d-flex justify-content-between">
//                 <p className="text-muted">Item(s) Subtotal ({cart.length}):</p>
//                 <p>₹{cartTotal.toFixed(2)}</p>
//               </div>
//               <div className="d-flex justify-content-between">
//                 <p className="text-muted">Shipping & Handling:</p>
//                 <p className="text-success fw-bold">FREE</p>
//               </div>
//               <div className="d-flex justify-content-between border-top pt-3 mt-2">
//                 <h5 className="fw-bolder text-primary">TOTAL PAYABLE:</h5>
//                 <h4 className="fw-bolder text-primary">₹{displayAmount}</h4>
//               </div>
//             </div>
//           </div>

//           {/* RIGHT COLUMN: Payment Options */}
//           <div className="col-lg-5 col-md-12">
//             <div className="card shadow-lg p-4 h-100 border-0">
//               <h4 className="fw-semibold mb-3 text-secondary">
//                 2. Select Payment Method
//               </h4>

//               {/* Payment Selection Area */}
//               <div className="p-3 border rounded shadow-sm bg-white">
//                 <h5 className="fw-bold mb-3 text-center text-primary">
//                   Choose Option
//                 </h5>

//                 {/* RADIO BUTTONS */}
//                 <div
//                   className="d-flex flex-column gap-3 mb-4"
//                   onChange={(e) => setPaymentMethod(e.target.value)}
//                 >
//                   {/* 1. Credit/Debit Card Option */}
//                   <label
//                     className={`form-check-label p-3 border rounded cursor-pointer ${
//                       paymentMethod === "Card"
//                         ? "border-primary bg-light-blue shadow-sm"
//                         : "bg-light"
//                     }`}
//                   >
//                     <input
//                       type="radio"
//                       value="Card"
//                       name="paymentMethod"
//                       className="form-check-input me-3"
//                       style={{ transform: "scale(1.2)" }}
//                     />
//                     <span className="fw-semibold">Credit / Debit Card</span>
//                     <p className="text-muted small mb-0 mt-1 ps-4 d-flex align-items-center">
//                       <i className="bi bi-credit-card me-2"></i> Visa,
//                       MasterCard, Amex (Direct Form)
//                     </p>
//                   </label>

//                   {/* 2. UPI / QR Option */}
//                   <label
//                     className={`form-check-label p-3 border rounded cursor-pointer ${
//                       paymentMethod === "UPI"
//                         ? "border-primary bg-light-blue shadow-sm"
//                         : "bg-light"
//                     }`}
//                   >
//                     <input
//                       type="radio"
//                       value="UPI"
//                       name="paymentMethod"
//                       className="form-check-input me-3"
//                       style={{ transform: "scale(1.2)" }}
//                     />
//                     <span className="fw-semibold">
//                       UPI / QR (Google Pay, PhonePe)
//                     </span>
//                     <p className="text-muted small mb-0 mt-1 ps-4 d-flex align-items-center">
//                       <i className="bi bi-qr-code me-2"></i> Quick and secure
//                       mobile payment.
//                     </p>
//                   </label>

//                   {/* 3. COD Option */}
//                   <label
//                     className={`form-check-label p-3 border rounded cursor-pointer ${
//                       paymentMethod === "COD"
//                         ? "border-primary bg-light-blue shadow-sm"
//                         : "bg-light"
//                     }`}
//                   >
//                     <input
//                       type="radio"
//                       value="COD"
//                       name="paymentMethod"
//                       className="form-check-input me-3"
//                       style={{ transform: "scale(1.2)" }}
//                     />
//                     <span className="fw-semibold">Cash on Delivery (COD)</span>
//                     <p className="text-muted small mb-0 mt-1 ps-4 d-flex align-items-center">
//                       <i className="bi bi-wallet-fill me-2"></i> Pay when you
//                       receive your order (Working API)
//                     </p>
//                   </label>
//                 </div>

//                 <hr />

//                 {/* DYNAMIC CONTENT AREA */}
//                 <div className="mt-4 p-3 border rounded bg-light">
//                   {paymentMethod === "Card" && <CardPaymentForm />}

//                   {paymentMethod === "UPI" && <UPIPaymentForm />}

//                   {paymentMethod === "COD" && (
//                     <div className="text-center">
//                       <p className="fw-semibold text-primary">
//                         You will pay ₹{displayAmount} upon delivery.
//                       </p>
//                       <button
//                         className="btn btn-primary w-100 py-2 fw-bold"
//                         onClick={handleCODOrder}
//                         disabled={loading || !shippingAddress}
//                       >
//                         {loading ? "Placing COD Order..." : "Confirm COD Order"}
//                       </button>
//                     </div>
//                   )}

//                   {paymentMethod === "" && (
//                     <p className="text-center text-muted small">
//                       Please select a payment method above to proceed.
//                     </p>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default CheckoutPage;
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/auth";
import { useCart } from "../context/Cart";
import Layout from "../Components/Layout/Layout";

const CheckoutPage = () => {
  // --- Context and Hooks ---
  const [auth] = useAuth();
  const [cart, setCart] = useCart();
  const navigate = useNavigate();

  // --- State for Payment Logic ---
  const [paymentMethod, setPaymentMethod] = useState("");
  const [loading, setLoading] = useState(false);

  // --- Calculations & Data ---
  const cartTotal = cart.reduce(
    (acc, item) => acc + item.price * (item.quantity || 1),
    0
  );
  const shippingCharge = 0;
  const finalTotal = cartTotal + shippingCharge;
  const displayAmount = finalTotal.toFixed(2);
  const shippingAddress = auth?.user?.address;

  // --- Utility Functions ---
  const clearCart = () => {
    localStorage.removeItem("cart");
    setCart([]);
  };

  const checkAddress = () => {
    if (!shippingAddress) {
      toast.error(
        "Please update your delivery address in your profile before proceeding."
      );
      return false;
    }
    return true;
  };

  // Initial checks (address and cart)
  useEffect(() => {
    if (!auth?.token || cart.length === 0) {
      if (!auth?.token) toast.error("Please log in to proceed.");
      if (cart.length === 0) toast.error("Your cart is empty.");
      navigate("/cart");
    }
  }, [auth, cart, navigate]);

  // ==========================================================
  // 1. DUMMY PAID ORDER PLACEMENT (Card, UPI/QR, PayPal)
  // ==========================================================
  const placeDummyOrder = async (methodName) => {
    if (!checkAddress()) return;

    setLoading(true);
    toast.loading(`Processing ${methodName} payment...`, {
      id: "payment-loading",
    });

    try {
      // This backend call saves the order as 'Paid'
      const { data } = await axios.post(
        "/api/v1/orders/dummy-paid",
        {
          cartItems: cart,
          totalAmount: finalTotal,
          shippingAddress,
          paymentMethodName: methodName,
        },
        { headers: { Authorization: `Bearer ${auth?.token}` } }
      );

      toast.dismiss("payment-loading");

      if (data?.success) {
        // SUCCESS MESSAGE AND REDIRECT TO ORDERS PAGE
        toast.success(
          `Payment successful via ${methodName}! Redirecting to orders...`
        );
        clearCart();
        navigate("/dashboard/user/orders");
      } else {
        toast.error(data.message || "Failed to finalize dummy paid order.");
      }
    } catch (error) {
      toast.dismiss("payment-loading");
      console.error("Dummy Payment Error:", error);

      if (error.response && error.response.status === 404) {
        toast.error(
          "404 Error: The backend route '/api/v1/orders/dummy-paid' was not found. Please ensure routes are correct and the server is restarted."
        );
      } else {
        toast.error("An error occurred during payment. See console.");
      }
    } finally {
      setLoading(false);
    }
  };

  // ==========================================================
  // 2. COD ORDER PLACEMENT (Working Logic)
  // ==========================================================
  const handleCODOrder = async () => {
    if (!checkAddress()) return;

    try {
      setLoading(true);
      toast.loading("Placing COD Order...", { id: "cod-loading" });

      const { data } = await axios.post(
        "/api/v1/orders/cod",
        { cartItems: cart, totalAmount: finalTotal, shippingAddress },
        { headers: { Authorization: `Bearer ${auth?.token}` } }
      );

      toast.dismiss("cod-loading");

      if (data?.success) {
        // SUCCESS MESSAGE AND REDIRECT TO ORDERS PAGE
        toast.success(
          "COD Order Placed Successfully! Redirecting to orders..."
        );
        clearCart();
        navigate("/dashboard/user/orders");
      } else {
        toast.error(data.message || "Failed to place COD order.");
      }
    } catch (error) {
      toast.dismiss("cod-loading");
      console.error("COD Order Error:", error);
      toast.error("Error placing COD order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ==========================================================
  // 3. DUMMY UI COMPONENTS
  // ==========================================================

  // PayPal Simulation
  const PayPalForm = () => (
    <div className="text-center">
      <h6 className="fw-bold mb-3 text-secondary">
        Log in to PayPal (Simulated)
      </h6>
      <button
        className="btn btn-primary w-100 py-2 fw-bold mt-3"
        onClick={() => placeDummyOrder("PayPal")} // Triggers the paid order API
        disabled={loading}
      >
        {loading ? "Redirecting..." : "Pay with PayPal"}
      </button>
    </div>
  );

  // Credit/Debit Card Simulation
  const CardPaymentForm = () => (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (e.target.cardNumber.value && e.target.cardName.value) {
          placeDummyOrder("Credit/Debit Card"); // Triggers the paid order API
        } else {
          toast.error("Please complete all card fields.");
        }
      }}
    >
      <h6 className="fw-bold mb-3 text-secondary">
        Card Details (Simulated Gateway)
      </h6>
      <div className="mb-3">
        <input
          type="text"
          name="cardNumber"
          className="form-control"
          placeholder="Card Number"
          maxLength="16"
          required
        />
      </div>
      <div className="mb-3">
        <input
          type="text"
          name="cardName"
          className="form-control"
          placeholder="Card Holder Name"
          required
        />
      </div>
      <p className="small text-danger mt-3 mb-0">
        Note: This form simulates a successful transaction.
      </p>
      <button
        type="submit"
        className="btn btn-success w-100 fw-bold py-2 mt-3"
        disabled={loading}
      >
        {loading ? "Simulating Payment..." : `Pay ₹${displayAmount}`}
      </button>
    </form>
  );

  // UPI/QR Simulation
  const UPIPaymentForm = () => (
    <div className="text-center">
      <h6 className="fw-bold mb-3 text-secondary">Scan to Pay (Simulated)</h6>
      <img
        src="https://placehold.co/150x150/007bff/ffffff?text=Dummy+UPI+QR"
        alt="QR Code Placeholder"
        className="img-fluid border p-2 rounded mb-3"
      />
      <p className="fw-semibold text-primary">Amount: ₹{displayAmount}</p>
      <button
        className="btn btn-info w-100 py-2 fw-bold mt-3"
        onClick={() => placeDummyOrder("UPI/QR")} // Triggers the paid order API
        disabled={loading}
      >
        {loading ? "Simulating Success..." : "Confirm UPI Payment (DUMMY)"}
      </button>
    </div>
  );

  // Safety check for rendering
  if (cart.length === 0 || !auth?.token) {
    return <Layout title="Checkout" />;
  }

  // ==========================================================
  // 4. MAIN RENDER (Mobile Responsive Layout)
  // ==========================================================
  return (
    <Layout title="Secure Checkout">
      <div className="container py-4">
        <h2 className="text-center fw-bold mb-5 text-primary">
          🛒 Finalize Your Order
        </h2>

        {/* Responsive Grid: stacks columns on mobile */}
        <div className="row justify-content-center g-4">
          {/* LEFT COLUMN: Shipping Details & Order Summary */}
          <div className="col-lg-5 col-md-12">
            <div className="card shadow p-4 h-100 border-0">
              <h4 className="fw-semibold mb-3 text-secondary">
                1. Delivery Information
              </h4>
              <hr />

              <div className="mb-4">
                <h5 className="text-success mb-2 fw-bold">Ship To:</h5>
                <div
                  className={`p-3 rounded ${
                    shippingAddress
                      ? "bg-light border-start border-4 border-success"
                      : "bg-warning-subtle border-start border-4 border-danger"
                  }`}
                >
                  {shippingAddress ? (
                    <p className="mb-0 text-dark">{shippingAddress}</p>
                  ) : (
                    <p className="mb-0 text-danger fw-semibold">
                      Address Missing! Please update your profile.
                    </p>
                  )}
                </div>
                <button
                  className="btn btn-outline-secondary btn-sm mt-2"
                  onClick={() => navigate("/dashboard/user/profile")}
                >
                  {shippingAddress ? "Change/Verify Address" : "Add Address"}
                </button>
              </div>

              <h4 className="fw-semibold mt-4 mb-3 text-secondary">
                Order Summary
              </h4>
              <hr />
              <div className="d-flex justify-content-between">
                <p className="text-muted">Item(s) Subtotal ({cart.length}):</p>
                <p>₹{cartTotal.toFixed(2)}</p>
              </div>
              <div className="d-flex justify-content-between">
                <p className="text-muted">Shipping & Handling:</p>
                <p className="text-success fw-bold">FREE</p>
              </div>
              <div className="d-flex justify-content-between border-top pt-3 mt-2">
                <h5 className="fw-bolder text-primary">TOTAL PAYABLE:</h5>
                <h4 className="fw-bolder text-primary">₹{displayAmount}</h4>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Payment Options */}
          <div className="col-lg-5 col-md-12">
            <div className="card shadow-lg p-4 h-100 border-0">
              <h4 className="fw-semibold mb-3 text-secondary">
                2. Select Payment Method
              </h4>

              <div className="p-3 border rounded shadow-sm bg-white">
                <h5 className="fw-bold mb-3 text-center text-primary">
                
                   IF Online Makes Error choose COD
                </h5>

                {/* RADIO BUTTONS */}
                <div
                  className="d-flex flex-column gap-3 mb-4"
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <label
                    className={`form-check-label p-3 border rounded cursor-pointer ${
                      paymentMethod === "PayPal"
                        ? "border-primary bg-light-blue shadow-sm"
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
                    <span className="fw-semibold">PayPal</span>
                    <p className="text-muted small mb-0 mt-1 ps-4 d-flex align-items-center">
                      <i className="bi bi-paypal me-2"></i> Secure global
                      payment (Dummy Success)
                    </p>
                  </label>

                  <label
                    className={`form-check-label p-3 border rounded cursor-pointer ${
                      paymentMethod === "Card"
                        ? "border-primary bg-light-blue shadow-sm"
                        : "bg-light"
                    }`}
                  >
                    <input
                      type="radio"
                      value="Card"
                      name="paymentMethod"
                      className="form-check-input me-3"
                      style={{ transform: "scale(1.2)" }}
                    />
                    <span className="fw-semibold">Credit / Debit Card</span>
                    <p className="text-muted small mb-0 mt-1 ps-4 d-flex align-items-center">
                      <i className="bi bi-credit-card me-2"></i> Direct Form
                      (Dummy Success)
                    </p>
                  </label>

                  <label
                    className={`form-check-label p-3 border rounded cursor-pointer ${
                      paymentMethod === "UPI"
                        ? "border-primary bg-light-blue shadow-sm"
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
                    <span className="fw-semibold">UPI / QR</span>
                    <p className="text-muted small mb-0 mt-1 ps-4 d-flex align-items-center">
                      <i className="bi bi-qr-code me-2"></i> Quick mobile
                      payment (Dummy Success)
                    </p>
                  </label>

                  <label
                    className={`form-check-label p-3 border rounded cursor-pointer ${
                      paymentMethod === "COD"
                        ? "border-primary bg-light-blue shadow-sm"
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
                    <p className="text-muted small mb-0 mt-1 ps-4 d-flex align-items-center">
                      <i className="bi bi-wallet-fill me-2"></i> Pay when you
                      receive your order
                    </p>
                  </label>
                </div>

                <hr />

                {/* DYNAMIC CONTENT AREA */}
                <div className="mt-4 p-3 border rounded bg-light">
                  {paymentMethod === "PayPal" && <PayPalForm />}
                  {paymentMethod === "Card" && <CardPaymentForm />}
                  {paymentMethod === "UPI" && <UPIPaymentForm />}
                  {paymentMethod === "COD" && (
                    <div className="text-center">
                      <p className="fw-semibold text-primary">
                        You will pay ₹{displayAmount} upon delivery.
                      </p>
                      <button
                        className="btn btn-primary w-100 py-2 fw-bold"
                        onClick={handleCODOrder}
                        disabled={loading || !shippingAddress}
                      >
                        {loading ? "Placing COD Order..." : "Confirm COD Order"}
                      </button>
                    </div>
                  )}
                  {paymentMethod === "" && (
                    <p className="text-center text-muted small">
                      Please select a payment method above to proceed.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CheckoutPage;