// // // import { Routes, Route } from "react-router-dom";
// // // import Home from "./pages/Home";
// // // import Login from "./pages/Auth/Login";
// // // import Register from "./pages/Auth/Register";
// // // import PrivateRoute from "./Routes/Private";
// // // import AdminRoute from "./Routes/Admin";
// // // import Dashboard from "./user/Dashboard";
// // // import AdminDashboard from "./pages/Admin/AdminDashboard";
// // // import CreateProduct from "./pages/Admin/CreateProduct";
// // // import CreateCategory from "./pages/Admin/CreateCategory";
// // // import Users from "./pages/Admin/Users";
// // // import Profile from "./user/Profile";
// // // import Orders from "./user/Orders";
// // // import Pagenotfound from "./pages/Pagenotfound";

// // // function App() {
// // //   return (
// // //     <Routes>
// // //       <Route path="/" element={<Home />} />
// // //       <Route path="/register" element={<Register />} />
// // //       <Route path="/login" element={<Login />} />
// // //       <Route path="/dashboard/user" element={<PrivateRoute />}>
// // //         <Route index element={<Dashboard />} />
// // //         <Route path="profile" element={<Profile />} />
// // //         <Route path="orders" element={<Orders />} />
// // //       </Route>

// // //       <Route path="/dashboard/admin" element={<AdminRoute />}>
// // //         <Route index element={<AdminDashboard />} />
// // //         <Route path="create-product" element={<CreateProduct />} />
// // //         <Route path="create-category" element={<CreateCategory />} />
// // //         <Route path="users" element={<Users />} />
// // //       </Route>

// // //       <Route path="*" element={<Pagenotfound />} />
// // //     </Routes>
// // //   );
// // // }

// // // export default App;


// // import { Routes, Route } from "react-router-dom";
// // import Home from "./pages/Home";
// // import Login from "./pages/Auth/Login";
// // import Register from "./pages/Auth/Register";
// // import PrivateRoute from "./Routes/Private";
// // import AdminRoute from "./Routes/Admin";
// // import Dashboard from "./user/Dashboard";
// // import AdminDashboard from "./pages/Admin/AdminDashboard";
// // import CreateProduct from "./pages/Admin/CreateProduct";
// // import CreateCategory from "./pages/Admin/CreateCategory";
// // import Users from "./pages/Admin/Users";
// // import Profile from "./user/Profile";
// // import Orders from "./user/Orders";
// // import Pagenotfound from "./pages/Pagenotfound";
// // import About from "./pages/About";
// // import Contact from "./pages/Contact"
// // import Policies from "./pages/Policies"
// // import CategoryForm from "./Components/Layout/Form/CategoryForm";
// // import Products from "./pages/Admin/Products";
// // import UpdateProduct from "./pages/Admin/UpdateProduct";
// // import Search from "./pages/search";
// // import ProductDetails from "./pages/ProductDetails";
// // import Categories from "./pages/Categories";
// // import CategoryProduct from "./pages/CategoryProduct";
// // import CartPage from "./pages/CartPage";

// // function App() {
// //   return (
// //     // <Routes>
// //     //   {/* Public */}
// //     //   <Route path="/" element={<Home />} />
// //     //   <Route path="/product/:slug" element={<ProductDetails />} />
// //     //   <Route path="/register" element={<Register />} />
// //     //   <Route path="/categories" element={<Categories />} />
// //     //   <Route path="/category/:slug" element={<CategoryProduct />} />
// //     //   <Route path="/login" element={<Login />} />
// //     //   <Route path="/cart" element={<CartPage/>} />
// //     //   <Route path="/category-form" element={<CategoryForm />} />
// //     //   <Route path="/search" element={<Search />} />
// //     //   <Route path="/about" element={<About />} />
// //     //   <Route path="/contact" element={<Contact />} />
// //     //   <Route path="/policies" element={<Policies />} />

// //     //   {/* USER DASHBOARD */}
// //     //   <Route path="/dashboard/user" element={<PrivateRoute />}>
// //     //     <Route index element={<Dashboard />} />
// //     //     <Route path="profile" element={<Profile />} />
// //     //     <Route path="orders" element={<Orders />} />
// //     //   </Route>

// //     //   {/* ADMIN DASHBOARD */}
// //     //   <Route path="/dashboard/admin" element={<AdminRoute />}>
// //     //     <Route index element={<AdminDashboard />} />
// //     //     <Route path="create-product" element={<CreateProduct />} />
// //     //     <Route path="product/:slug" element={<UpdateProduct />} />
// //     //     <Route path="product" element={<Products />} />
// //     //     <Route path="create-category" element={<CreateCategory />} />
// //     //     <Route path="users" element={<Users />} />
// //     //   </Route>

// //     //   <Route path="*" element={<Pagenotfound />} />
// //     // </Routes>
// //     <Routes>
// //       {/* Public */}
// //       <Route path="/" element={<Home />} />
// //       <Route path="/product/:slug" element={<ProductDetails />} />
// //       <Route path="/register" element={<Register />} />
// //       <Route path="/categories" element={<Categories />} />
// //       <Route path="/category/:slug" element={<CategoryProduct />} />
// //       <Route path="/login" element={<Login />} />
// //       <Route path="/cart" element={<CartPage />} />
// //       <Route path="/search" element={<Search />} />
// //       <Route path="/about" element={<About />} />
// //       <Route path="/contact" element={<Contact />} />
// //       <Route path="/policies" element={<Policies />} />
// //       {/* USER DASHBOARD - PrivateRoute */}
// //       {/* <Route path="/dashboard/user" element={<PrivateRoute />}>
// //         <Route index element={<Dashboard />} />
// //         <Route path="profile" element={<Profile />} />
// //         <Route path="orders" element={<Orders />} />
// //       </Route> */}
// //       {/* ADMIN DASHBOARD - AdminRoute */}
// //       {/* <Route path="/dashboard/admin" element={<AdminRoute />}>
// //         <Route index element={<AdminDashboard />} />
// //         <Route path="create-product" element={<CreateProduct />} />
// //         <Route path="product/:slug" element={<UpdateProduct />} />
// //         <Route path="product" element={<Products />} />
// //         <Route path="create-category" element={<CreateCategory />} />
// //         <Route path="users" element={<Users />} />
// //       </Route> */}
// //       // USER DASHBOARD
// //       <Route path="/dashboard/user" element={<PrivateRoute />}>
// //         <Route index element={<Dashboard />} />
// //         <Route path="profile" element={<Profile />} />
// //         <Route path="orders" element={<Orders />} />
// //       </Route>
// //       {/* // ADMIN DASHBOARD */}
// //       <Route path="/dashboard/admin" element={<AdminRoute />}>
// //         <Route index element={<AdminDashboard />} />
// //         <Route path="create-product" element={<CreateProduct />} />
// //         <Route path="product/:slug" element={<UpdateProduct />} />
// //         <Route path="product" element={<Products />} />
// //         <Route path="create-category" element={<CreateCategory />} />
// //         <Route path="users" element={<Users />} />
// //       </Route>
// //       <Route path="*" element={<Pagenotfound />} />
// //     </Routes>
// //   );
// // }

// // export default App;

// import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Login from "./pages/Auth/Login";
// import Register from "./pages/Auth/Register";
// import PrivateRoute from "./Routes/Private";
// import AdminRoute from "./Routes/Admin";
// import Dashboard from "./user/Dashboard";
// import AdminDashboard from "./pages/Admin/AdminDashboard";
// import CreateProduct from "./pages/Admin/CreateProduct";
// import CreateCategory from "./pages/Admin/CreateCategory";
// import Users from "./pages/Admin/Users";
// import Profile from "./user/Profile";
// import Orders from "./user/Orders";
// import Pagenotfound from "./pages/Pagenotfound";
// import About from "./pages/About";
// import Contact from "./pages/Contact";
// import Policies from "./pages/Policies";
// import CategoryForm from "./Components/Layout/Form/CategoryForm";
// import Products from "./pages/Admin/Products";
// import UpdateProduct from "./pages/Admin/UpdateProduct";
// import Search from "./pages/search";
// import ProductDetails from "./pages/ProductDetails";
// import Categories from "./pages/Categories";
// import CategoryProduct from "./pages/CategoryProduct";
// import CartPage from "./pages/CartPage";

// function App() {
//   return (
//     <Routes>
//       {/* Public Routes */}
//       <Route path="/" element={<Home />} />
//       <Route path="/product/:slug" element={<ProductDetails />} />
//       <Route path="/register" element={<Register />} />
//       <Route path="/categories" element={<Categories />} />
//       <Route path="/category/:slug" element={<CategoryProduct />} />
//       <Route path="/login" element={<Login />} />
//       <Route path="/cart" element={<CartPage />} />
//       <Route path="/category-form" element={<CategoryForm />} />
//       <Route path="/search" element={<Search />} />
//       <Route path="/about" element={<About />} />
//       <Route path="/contact" element={<Contact />} />
//       <Route path="/policies" element={<Policies />} />

//       {/* User Dashboard Routes */}
//       <Route path="/dashboard/user" element={<PrivateRoute />}>
//         <Route index element={<Dashboard />} />
//         <Route path="profile" element={<Profile />} />
//         <Route path="orders" element={<Orders />} />
//       </Route>

//       {/* Admin Dashboard Routes */}
//       <Route path="/dashboard/admin" element={<AdminRoute />}>
//         <Route index element={<AdminDashboard />} />
//         <Route path="create-product" element={<CreateProduct />} />
//         <Route path="product/:slug" element={<UpdateProduct />} />
//         <Route path="product" element={<Products />} />

//         <Route path="create-category" element={<CreateCategory />} />
//         <Route path="users" element={<Users />} />
//       </Route>

//       {/* Catch-all */}
//       <Route path="*" element={<Pagenotfound />} />
//     </Routes>
//   );
// }

// export default App;

import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import PrivateRoute from "./Routes/Private";
import AdminRoute from "./Routes/Admin";
import Dashboard from "./user/Dashboard";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import CreateProduct from "./pages/Admin/CreateProduct";
import CreateCategory from "./pages/Admin/CreateCategory";
import Users from "./pages/Admin/Users";
import Profile from "./user/Profile";
import Orders from "./user/Orders";
import Pagenotfound from "./pages/Pagenotfound";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Policies from "./pages/Policies";
import CategoryForm from "./Components/Layout/Form/CategoryForm";
import Products from "./pages/Admin/Products";
import UpdateProduct from "./pages/Admin/UpdateProduct";
import Search from "./pages/search";
import ProductDetails from "./pages/ProductDetails";
import Categories from "./pages/Categories";
import CategoryProduct from "./pages/CategoryProduct";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/Checkout";



function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/product/:slug" element={<ProductDetails />} />
      <Route path="/register" element={<Register />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/category/:slug" element={<CategoryProduct />} />
      <Route path="/login" element={<Login />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage/>} />
      <Route path="/category-form" element={<CategoryForm />} />
      <Route path="/search" element={<Search />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/policies" element={<Policies />} />

      {/* User Dashboard Routes */}
      <Route path="/dashboard/user" element={<PrivateRoute />}>
        <Route index element={<Dashboard />} />
        <Route path="profile" element={<Profile />} />
        <Route path="orders" element={<Orders />} />
        {/* <Route path="paypal-orders" element={<UserOrdersPage />} />{" "} */}
        {/* new route */}
      </Route>

      {/* Admin Dashboard Routes */}
      <Route path="/dashboard/admin" element={<AdminRoute />}>
        <Route index element={<AdminDashboard />} />
        <Route path="create-product" element={<CreateProduct />} />
        <Route path="product/:slug" element={<UpdateProduct />} />
        <Route path="product" element={<Products />} />
        <Route path="create-category" element={<CreateCategory />} />
        <Route path="users" element={<Users />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Pagenotfound />} />
    </Routes>
  );
}

export default App;
