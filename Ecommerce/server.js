// // // const express = require ('express');
// // import express from "express"
// // import colors  from "colors"
// // import dotenv from "dotenv"
// // import morgan from "morgan"
// // import connectDB from "./config/db.js"
// // import authRoutes from "./routes/authRoute.js"
// // import cors from "cors";
// // import categoryRoutes from "./routes/CategoryRoutes.js"
// // import productRoutes from  "./routes/productRoute.js"
// // // config env
// // dotenv.config();

// // //database config
// // connectDB();


// // //rest object
// //  const app = express()

// //  //middlewares
// //  app.use(cors());
// // app.use(express.json())
// // app.use(morgan('dev'))

// // //routes
// // app.use('/api/v1/auth',authRoutes);
// // app.use('/api/v1/category', categoryRoutes);
// // app.use('/api/v1/product',productRoutes);

// // //rest api
// // app.get('/',(req,res) =>{
// //     res.send({
// //       message: `<h1>Welcome to ecom App</h1>`,
// //     });
// // })

// // //PORT
// // const PORT= process.env.PORT || 5000

// // //run listen
// // app.listen(PORT ,()=>{
// //     console.log(
// //       `Server is Running On ${process.env.DEV_MODE} mode on port ${PORT}`.bgCyan.white
// //     );
// // })


// // File: server.js (or index.js in the backend root)

// import express from "express";
// import colors from "colors";
// import dotenv from "dotenv";
// import morgan from "morgan";
// import connectDB from "./config/db.js";
// import authRoutes from "./routes/authRoute.js";
// import cors from "cors";
// import categoryRoutes from "./routes/CategoryRoutes.js";
// import productRoutes from "./routes/productRoute.js";
// import authRoutes from "./routes/authRoute.js";

// // config env
// dotenv.config();

// // database config
// connectDB();

// // rest object
// const app = express();

// // middlewares
// app.use(cors());
// app.use(express.json());
// app.use(morgan("dev"));

// // routes
// app.use("/api/v1/auth", authRoutes);
// app.use("/api/v1/category", categoryRoutes);
// app.use("/api/v1/product", productRoutes);

// // rest api
// app.get("/", (req, res) => {
//   // Use res.send for simple JSON/text response
//   res.status(200).send({
//     message: "Welcome to ecom App",
//   });
// });

// // PORT
// const PORT = process.env.PORT || 5000;

// // run listen
// app.listen(PORT, () => {
//   console.log(
//     `Server is Running On ${process.env.DEV_MODE || 'development'} mode on port ${PORT}`.bgCyan.white
//   );
// });
import express from "express";
import colors from "colors";
import dotenv from "dotenv";
import morgan from "morgan";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoute.js";
import cors from "cors";
import categoryRoutes from "./routes/CategoryRoutes.js";
import productRoutes from "./routes/productRoute.js";
   

//  import paypalRoutes from "./routes/paypalRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
// config env
dotenv.config();

// database config
connectDB();

// express app
const app = express();

// middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/category", categoryRoutes);
app.use("/api/v1/product", productRoutes);


// mount routes
// app.use("/api/v1/paypal", paypalRoutes);
app.use("/api/v1/orders", orderRoutes);
// home
app.get("/", (req, res) => {
  res.status(200).send({
    message: "Welcome to ecom App",
  });
});

// PORT
const PORT = process.env.PORT || 5000;

// listen
app.listen(PORT, () => {
  console.log(
    `Server Running in ${
      process.env.DEV_MODE || "development"
    } mode on port ${PORT}`.bgCyan.white
  );
});
