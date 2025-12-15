// // import mongoose, { Schema } from "mongoose"

// // const userSchema = new mongoose.Schema(
// //   {
// //     name: {
// //       type: String,
// //       required: true,
// //       trim: true,
// //     },
// //     email: {
// //       type: String,
// //       required: true,
// //       unique: true,
// //     },
// //     password: {
// //       type: String,
// //       required: true,
// //     },
// //     phone: {
// //       type: String,
// //       required: true,
// //     },

// //     address: {
// //       type:{},
// //       required: true,
// //     },

// //     answer: {
// //       type: String,
// //       required: true,
// //       // remove default: true completely
// //     },
// //     role: {
// //       type: Number,
// //       default: 0,
// //     },
// //   },
// //   { timestamps: true }
// // );
// // export default mongoose.model('users',userSchema)

// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     email: {
//       type: String,
//       required: true,
//       unique: true,
//     },

//     password: {
//       type: String,
//       required: true,
//     },

//     phone: {
//       type: String,
//       required: true,
//     },

//     // FIXED: address type must be valid (String or Mixed)
//     address: {
//       type: String,
//       required: true,
//     },

//     answer: {
//       type: String,
//       required: true,
//     },

//     role: {
//       type: Number,
//       default: 0, // 0 = user, 1 = admin
//     },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("users", userSchema);


// import mongoose from "mongoose";

// const orderSchema = new mongoose.Schema(
//   {
//     user: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "users",
//       required: true,
//     },

//     orderItems: [
//       {
//         _id: {
//           type: mongoose.Schema.Types.ObjectId,
//           ref: "products",
//           required: true,
//         },
//         name: { type: String, required: true },
//         price: { type: Number, required: true },
//         quantity: { type: Number, required: true, default: 1 },
//       },
//     ],

//     shippingAddress: {
//       type: String,
//       required: true,
//     },

//     totalAmount: {
//       type: Number,
//       required: true,
//     },

//     paymentMethod: {
//       type: String,
//       enum: ["PayPal", "Card", "UPI", "COD"],
//       required: true,
//     },

//     paymentStatus: {
//       type: String,
//       enum: ["Paid", "Pending"],
//       default: "Pending",
//     },

//     paidAt: Date,
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Order", orderSchema);
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    answer: {
      type: String,
      required: true, // 🔥 THIS WAS MISSING
    },
    role: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
