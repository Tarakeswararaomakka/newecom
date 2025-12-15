// // controllers/authController.js - CORRECTED EXPORTS
// import userModel from "../models/userModel.js"
// import { comparePassword, hashPassword } from "../helpers/authHelper.js";
// import JWT from "jsonwebtoken";

// // REGISTER CONTROLLER
// // REGISTER CONTROLLER
// export const registerController = async (req, res) => {
//   try {
//     const { name, email, password, phone, address, answer, role } = req.body;

//     if (!name || !email || !password || !phone || !address || !answer) {
//       return res.status(400).send({
//         success: false,
//         message: "All fields required",
//       });
//     }

//     const existingUser = await userModel.findOne({ email });
//     if (existingUser) {
//       return res.status(400).send({
//         success: false,
//         message: "User already exists",
//       });
//     }

//     const newUser = await userModel.create({
//       name,
//       email,
//       password: await hashPassword(password),
//       phone,
//       address,
//       answer,
//       role: role ?? 0, // 0 = user, 1 = admin
//     });

//     return res.status(201).send({
//       success: true,
//       message: "User registered successfully",
//       user: {
//         _id: newUser._id,
//         name: newUser.name,
//         email: newUser.email,
//         role: newUser.role,
//       },
//     });
//   } catch (error) {
//     res.status(500).send({
//       success: false,
//       message: "Error in registration",
//       error: error.message,
//     });
//   }
// };

// // LOGIN CONTROLLER
// export const loginController = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     console.log("Login attempt for:", email);

//     if (!email || !password) {
//       return res.status(400).send({
//         success: false,
//         message: "Email and password are required",
//       });
//     }

//     const user = await userModel.findOne({ email });
//     if (!user) {
//       console.log("User not found:", email);
//       return res.status(404).send({
//         success: false,
//         message: "Email not registered",
//       });
//     }

//     console.log("User found, comparing password...");
//     const match = await comparePassword(password, user.password);
//     if (!match) {
//       console.log("Password mismatch for:", email);
//       return res.status(401).send({
//         success: false,
//         message: "Invalid password",
//       });
//     }

//     console.log("Password matched, generating token...");
//     const token = JWT.sign(
//       { _id: user._id, role: user.role },
//       process.env.JWT_SECRET,
//       { expiresIn: "7d" }
//     );


//     res.status(200).send({
//       success: true,
//       user: {
//         _id: user._id,
//         name: user.name,
//         email: user.email,
//         phone: user.phone,
//         address: user.address,
//         role: user.role, // 0 or 1
//       },
//       token,
//     });

//   } catch (error) {
//     console.log("LOGIN ERROR:", error);
//     res.status(500).send({
//       success: false,
//       message: "Error in login",
//       error: error.message,
//     });
//   }
// };

// // FORGOT PASSWORD CONTROLLER - FIXED EXPORT
// export const forgotPasswordController = async (req, res) => {
//   try {
//     const { email, answer, newPassword } = req.body;

//     if (!email || !answer || !newPassword) {
//       return res.status(400).send({
//         success: false,
//         message: "All fields are required",
//       });
//     }

//     const user = await userModel.findOne({ email, answer });
//     if (!user) {
//       return res.status(404).send({
//         success: false,
//         message: "Wrong email or answer",
//       });
//     }

//     const hashed = await hashPassword(newPassword);
//     await userModel.findByIdAndUpdate(user._id, { password: hashed });

//     res.status(200).send({
//       success: true,
//       message: "Password reset successfully",
//     });
//   } catch (error) {
//     console.log(error);
//     res.status(500).send({
//       success: false,
//       message: "Something went wrong",
//       error: error.message,
//     });
//   }
// };

// // TEST CONTROLLER
// export const testController = (req, res) => {
//   res.send("Protected route working!");
// };

// // Make sure ALL exports are listed here
// export default {
//   registerController,
//   loginController,
//   forgotPasswordController,
//   testController,
// };


// //update profile
// export const updateProfileController = async (req, res) => {
//   try {
//     // req.user._id is populated by the requireSignIn middleware
//     if (!req.user || !req.user._id) {
//       // This line should technically be unreachable if requireSignIn works,
//       // but it's a good fail-safe.
//       return res.status(401).send({
//         success: false,
//         message: "Unauthorized: User ID not found in request.",
//       });
//     }

//     const { name, password, phone, address } = req.body;

//     // Find the user using the ID attached by the middleware
//     const user = await userModel.findById(req.user._id);

//     if (!user)
//       return res.status(404).send({ success: false, error: "User not found" });

//     // Password validation
//     if (password && password.length < 6) {
//       return res.json({
//         success: false,
//         error: "Password must be 6 characters long",
//       });
//     }

//     const hashedPassword = password
//       ? await hashPassword(password)
//       : user.password; // Use existing hashed password if new one is empty

//     const updatedUser = await userModel
//       .findByIdAndUpdate(
//         req.user._id,
//         {
//           // Only update fields that were provided in the request body
//           name: name || user.name,
//           password: hashedPassword,
//           phone: phone || user.phone,
//           address: address || user.address,
//         },
//         { new: true } // Return the updated document
//       )
//       .select("-password"); // Ensure password is not returned in the response

//     res.status(200).send({
//       success: true,
//       message: "Profile updated successfully",
//       updatedUser,
//     });
//   } catch (error) {
//     console.log("PROFILE UPDATE ERROR:", error);
//     res.status(500).send({
//       // Changed 400 to 500 for general server error
//       success: false,
//       message: "Internal Server Error while Updating Profile",
//       error: error.message,
//     });
//   }
// };



// // GET ALL USERS (ADMIN ONLY)
// export const getAllUsersController = async (req, res) => {
//   try {
//     const users = await userModel.find().select("-password -answer");

//     res.status(200).send({
//       success: true,
//       users,
//     });
//   } catch (error) {
//     res.status(500).send({
//       success: false,
//       message: "Error fetching users",
//       error,
//     });
//   }
// };
// controllers/authController.js
import userModel from "../models/userModel.js";
import { comparePassword, hashPassword } from "../helpers/authHelper.js";
import JWT from "jsonwebtoken";

// ========================== REGISTER ==========================
export const registerController = async (req, res) => {
  try {
    const { name, email, password, phone, address, answer, role } = req.body;

    if (!name || !email || !password || !phone || !address || !answer) {
      return res.status(400).send({
        success: false,
        message: "All fields required",
      });
    }

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(400).send({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPass = await hashPassword(password);

    const newUser = await userModel.create({
      name,
      email,
      password: hashedPass,
      phone,
      address,
      answer,
      role: role ?? 0,
    });

    return res.status(201).send({
      success: true,
      message: "User registered successfully",
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in registration",
      error: error.message,
    });
  }
};

// ============================ LOGIN ============================
export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).send({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "Email not registered",
      });
    }

    const match = await comparePassword(password, user.password);
    if (!match) {
      return res.status(401).send({
        success: false,
        message: "Invalid password",
      });
    }

    const token = JWT.sign(
      { _id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).send({
      success: true,
      message: "Login successful",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Login error",
      error: error.message,
    });
  }
};

// ===================== FORGOT PASSWORD ==========================
export const forgotPasswordController = async (req, res) => {
  try {
    const { email, answer, newPassword } = req.body;

    if (!email || !answer || !newPassword) {
      return res.status(400).send({
        success: false,
        message: "All fields are required",
      });
    }

    const user = await userModel.findOne({ email, answer });
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "Wrong email or answer",
      });
    }

    const hashed = await hashPassword(newPassword);
    await userModel.findByIdAndUpdate(user._id, { password: hashed });

    res.status(200).send({
      success: true,
      message: "Password reset successfully",
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error resetting password",
      error: error.message,
    });
  }
};

// ========================== UPDATE PROFILE ======================
export const updateProfileController = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).send({
        success: false,
        message: "Unauthorized",
      });
    }

    const { name, password, phone, address } = req.body;
    const user = await userModel.findById(req.user._id);

    if (!user)
      return res.status(404).send({ success: false, message: "User not found" });

    let hashedPassword = user.password;
    if (password) {
      if (password.length < 6)
        return res.send({ success: false, message: "Password must be 6 characters" });
      hashedPassword = await hashPassword(password);
    }

    const updatedUser = await userModel
      .findByIdAndUpdate(
        req.user._id,
        {
          name: name || user.name,
          password: hashedPassword,
          phone: phone || user.phone,
          address: address || user.address,
        },
        { new: true }
      )
      .select("-password");

    res.status(200).send({
      success: true,
      message: "Profile updated successfully",
      updatedUser,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error updating profile",
      error: error.message,
    });
  }
};

// ========================== GET ALL USERS =======================
export const getAllUsersController = async (req, res) => {
  try {
    const users = await userModel.find().select("-password -answer");
    res.status(200).send({
      success: true,
      users,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error fetching users",
      error: error.message,
    });
  }
};

// ============================= TEST =============================
export const testController = (req, res) => {
  res.send("Protected route working!");
};
