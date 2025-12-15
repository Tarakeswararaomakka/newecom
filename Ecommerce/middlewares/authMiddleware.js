// // // authMiddleware.js
// // import JWT from "jsonwebtoken"; // <--- Imported as JWT (uppercase)
// // import userModel from "../models/userModel.js";

// // // GENERAL LOGIN CHECK
// // export const requireSignIn = async (req, res, next) => {
// //   try {
// //     const token = req.headers.authorization?.split(" ")[1]; // Bearer <token>
// //     if (!token) return res.status(401).send({ message: "Unauthorized" });

// //     // ✅ FIX: Changed jwt.verify to JWT.verify
// //     const decoded = JWT.verify(token, process.env.JWT_SECRET);

// //     // Now req.user will be correctly attached
// //     req.user = await userModel.findById(decoded._id).select("-password");
// //     next();
// //   } catch (error) {
// //     console.log("Auth Middleware Error:", error);
// //     return res.status(401).send({ message: "Invalid Token" });
// //   }
// // };

// // // ... the rest of the file (isAdmin) is correct ...
// // // ADMIN CHECK
// // export const isAdmin = async (req, res, next) => {
// //   try {
// //     const user = await userModel.findById(req.user._id);
// //     if (!user || user.role !== 1) {
// //       return res
// //         .status(401)
// //         .send({ success: false, message: "Admin access denied" });
// //     }
// //     next();
// //   } catch (error) {
// //     return res
// //       .status(401)
// //       .send({ success: false, message: "Admin auth error" });
// //   }
// // };

// // authMiddleware.js - CORRECTED AND COMPLETE
// // import JWT from "jsonwebtoken"; 
// // import userModel from "../models/userModel.js";

// // // GENERAL LOGIN CHECK
// // export const requireSignIn = async (req, res, next) => {
// //     try {
// //         // 1. Get the full Authorization header
// //         const authHeader = req.headers.authorization;

// //         // Check if the header exists and starts with 'Bearer '
// //         if (!authHeader || !authHeader.startsWith("Bearer ")) {
// //             console.log("Auth Middleware Error: Header missing or malformed.");
// //             return res.status(401).send({ 
// //                 success: false, 
// //                 message: "Unauthorized: Token missing or improperly formatted." 
// //             });
// //         }
        
// //         // 2. Extract the token part (everything after 'Bearer ')
// //         const token = authHeader.split(" ")[1];
        
// //         // 3. Verify the token (JWT must be uppercase as imported)
// //         const decoded = JWT.verify(token, process.env.JWT_SECRET);
        
// //         // 4. Attach user object to the request
// //         // You should await the findById call
// //         req.user = await userModel.findById(decoded._id).select("-password");
        
// //         // 5. Proceed to the next middleware/controller
// //         next();
// //     } catch (error) {
// //         // This catches token verification errors (expired, invalid signature, etc.)
// //         console.log("Auth Middleware Token Verification Failed:", error.message);
// //         return res.status(401).send({ 
// //             success: false, 
// //             message: "Unauthorized: Invalid or expired token. Please log in again." 
// //         });
// //     }
// // };

// // // ADMIN CHECK (Correct)
// // export const isAdmin = async (req, res, next) => {
// //     try {
// //         // This relies on req.user being set correctly by requireSignIn
// //         const user = await userModel.findById(req.user._id); 
// //         if (!user || user.role !== 1) {
// //             return res
// //                 .status(401)
// //                 .send({ success: false, message: "Admin access denied" });
// //         }
// //         next();
// //     } catch (error) {
// //         return res
// //             .status(401)
// //             .send({ success: false, message: "Admin auth error" });
// //     }
// // };

// // server/middlewares/authMiddleware.js

import JWT from "jsonwebtoken"; 
import userModel from "../models/userModel.js"; // ESM requires .js extension

// GENERAL LOGIN CHECK
export const requireSignIn = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        // 1. Check for valid header format
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).send({ 
                success: false, 
                message: "Unauthorized: Token missing or improperly formatted." 
            });
        }
        
        // 2. Extract the token part
        const token = authHeader.split(" ")[1];
        
        // 3. Verify the token
        const decoded = JWT.verify(token, process.env.JWT_SECRET);
        
        // 4. Attach user object to the request
        // NOTE: The .select("-password") is good practice. The logic here is correct.
        req.user = await userModel.findById(decoded._id).select("-password");
        
        // 5. Proceed
        next();
    } catch (error) {
        // Log the error details for debugging
        console.error("Auth Middleware Token Verification Failed:", error.message);
        
        // Send a generic 401 response for all token issues (expired, invalid, etc.)
        return res.status(401).send({ 
            success: false, 
            message: "Unauthorized: Invalid or expired token. Please log in again." 
        });
    }
};

// ADMIN CHECK
export const isAdmin = async (req, res, next) => {
    try {
        // OPTIMIZATION: req.user is already set by requireSignIn. 
        // We only need to check the role on the already attached user object.
        
        // If the user object wasn't retrieved in requireSignIn, we fetch it (fallback/safety).
        const user = req.user 
            ? req.user 
            : await userModel.findById(req.user._id).select("role"); 
        
        // Check if user exists and their role is 1 (assuming 1 = Admin)
        if (!user || user.role !== 1) {
            return res
                .status(403) // Use 403 Forbidden for insufficient permissions
                .send({ success: false, message: "Admin access denied" });
        }
        next();
    } catch (error) {
        console.error("Admin Auth Error:", error.message);
        return res
            .status(500) // Changed to 500 for server/db errors during role check
            .send({ success: false, message: "Server error during admin verification." });
    }
};

// import JWT from "jsonwebtoken";
// import userModel from "../models/userModel.js";

// // ================= USER AUTH =================
// export const requireSignIn = async (req, res, next) => {
//   try {
//     const authHeader = req.headers.authorization;
//     if (!authHeader || !authHeader.startsWith("Bearer ")) {
//       return res.status(401).json({ success: false });
//     }

//     const token = authHeader.split(" ")[1];
//     const decoded = JWT.verify(token, process.env.JWT_SECRET);

//     if (!decoded?._id) {
//       return res.status(401).json({ success: false });
//     }

//     const user = await userModel.findById(decoded._id).select("-password");
//     if (!user) {
//       return res.status(401).json({ success: false });
//     }

//     req.user = user;
//     next();
//   } catch (err) {
//     console.error("AUTH ERROR:", err.message);
//     return res.status(401).json({ success: false });
//   }
// };


// // ================= ADMIN AUTH =================
// export const isAdmin = (req, res, next) => {
//   try {
//     if (!req.user || req.user.role !== 1) {
//       return res.status(403).json({
//         success: false,
//         message: "Admin access denied",
//       });
//     }
//     next();
//   } catch (error) {
//     console.error("Admin Auth Error:", error.message);
//     return res.status(500).json({
//       success: false,
//       message: "Admin verification failed",
//     });
//   }
// };

