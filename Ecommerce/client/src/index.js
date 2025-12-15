// // // import React from "react";
// // // import ReactDOM from "react-dom/client";
// // // import App from "./App";
// // // import "./index.css"; // CSS import


// // // import { BrowserRouter } from "react-router-dom";
// // // import { AuthProvider } from "./context/auth";

// // // const root = ReactDOM.createRoot(document.getElementById("root"));
// // // root.render(
// // //   <AuthProvider>
// // //     <BrowserRouter>
// // //       <App />
// // //     </BrowserRouter>
// // //   </AuthProvider>
// // // );

// // // File: src/index.js (CORRECTED)

// // // import React from "react";
// // // import ReactDOM from "react-dom/client";
// // // import App from "./App";
// // // import "./index.css"; 
// // // import { BrowserRouter } from "react-router-dom";

// // // // ✅ Correct: Import AuthProvider as the DEFAULT import (NO curly braces)
// // // import AuthProvider from "./context/auth"; 
// // // // ✅ Correct: If you need useAuth elsewhere, you import it as a named export
// // // // import { useAuth } from "./context/auth"; 

// // // const root = ReactDOM.createRoot(document.getElementById("root"));
// // // root.render(
// // //   <AuthProvider>
// // //     <BrowserRouter>
// // //       <App />
// // //     </BrowserRouter>
// // //   </AuthProvider>
// // // );

// // // File: src/index.js

// // import React from "react";
// // import ReactDOM from "react-dom/client";
// // import App from "./App";
// // import "./index.css"; 
// // import { BrowserRouter } from "react-router-dom";

// // // 🎯 FIX: Import AuthProvider as the DEFAULT import (NO curly braces)
// // import AuthProvider from "./context/auth"; 

// // const root = ReactDOM.createRoot(document.getElementById("root"));
// // root.render(
// //   <AuthProvider>
// //     <BrowserRouter>
// //       <App />
// //     </BrowserRouter>
// //   </AuthProvider>
// // );

// import React from "react";
// import ReactDOM from "react-dom/client";
// import "./index.css";
// import App from "./App";
// import reportWebVitals from "./reportWebVitals";
// import { BrowserRouter } from "react-router-dom";
// import { AuthProvider } from "./context/auth";
// import { SearchProvider } from "./context/Search";
// import { CartProvider } from "./context/Cart";

// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(
//   <AuthProvider>
//     <SearchProvider>
//       <CartProvider>
//         <BrowserRouter>
//           <App />
//         </BrowserRouter>
//       </CartProvider>
//     </SearchProvider>
//   </AuthProvider>
// );

// // If you want to start measuring performance in your app, pass a function
// // to log results (for example: reportWebVitals(console.log))
// // or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();


import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/auth";
import { SearchProvider } from "./context/Search";
import { CartProvider } from "./context/Cart";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";

// Use your provided client ID
const initialOptions = {
    "clientId": "ARz7AmLIYdHRXOZ3cZ35KFqa5TLyvkDpztMYQW_exozMckq06q-_nfX8ts6UVmHTwhCDHagzcOfMGh5Y",
    "currency": "INR",
    "intent": "capture",
    "locale": "en_INR"
};

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <AuthProvider>
    <SearchProvider>
      <CartProvider>
        <BrowserRouter>
          <PayPalScriptProvider
            options={{
              "client-id":
                "ARz7AmLIYdHRXOZ3cZ35KFqa5TLyvkDpztMYQW_exozMckq06q-_nfX8ts6UVmHTwhCDHagzcOfMGh5Y", // ✔ Correct Key
              currency: "INR", // ✔ Correct
            }}
          >
            <App />
          </PayPalScriptProvider>
        </BrowserRouter>
      </CartProvider>
    </SearchProvider>
  </AuthProvider>
);

reportWebVitals();
