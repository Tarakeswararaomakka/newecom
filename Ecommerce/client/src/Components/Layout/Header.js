// import React, { useState } from "react";
// import { NavLink } from "react-router-dom";
// import { GiShoppingBag } from "react-icons/gi";
// import { useAuth } from "../../context/auth";
// import toast from "react-hot-toast";
// import SearchInput from "./Form/SearchInput";
// import useCategory from "../../hooks/useCategory";

// const Header = () => {
//   const [auth, setAuth] = useAuth();

//   const [categories,setCategories] = useState()

//   const handleLogout = () => {
//     setAuth({ user: null, token: "" });
//     localStorage.removeItem("auth");
//     toast.success("Logout Successfully");
//   };

//   return (
//     <nav className="navbar navbar-expand-lg bg-body-tertiary sticky-top">
//       <div className="container-fluid">
//         {/* Brand */}
//         <NavLink className="navbar-brand fw-bold" to="/">
//           <GiShoppingBag className="me-2" /> Mart
//         </NavLink>

//         {/* Search Input */}
//         <div className="mx-auto d-none d-lg-block" style={{ width: "40%" }}>
//           <SearchInput />
//         </div>

//         {/* Mobile Toggle */}
//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarNav"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         {/* Menu */}
//         <div className="collapse navbar-collapse" id="navbarNav">
//           {/* Search visible on mobile */}
//           <div className="w-100 d-lg-none my-2">
//             <SearchInput />
//           </div>

//           <ul className="navbar-nav ms-auto align-items-center">
//             <li className="nav-item">
//               <NavLink
//                 to="/"
//                 className={({ isActive }) =>
//                   `nav-link ${isActive ? "active fw-bold" : ""}`
//                 }
//                 end
//               >
//                 Home
//               </NavLink>
//             </li>

//             <li className="nav-item">
//               <NavLink
//                 to="/category"
//                 className={({ isActive }) =>
//                   `nav-link ${isActive ? "active fw-bold" : ""}`
//                 }
//               >
//                 Category
//               </NavLink>
//             </li>

//             {!auth?.user ? (
//               <>
//                 <li className="nav-item">
//                   <NavLink
//                     to="/register"
//                     className={({ isActive }) =>
//                       `nav-link ${isActive ? "active fw-bold" : ""}`
//                     }
//                   >
//                     Register
//                   </NavLink>
//                 </li>

//                 <li className="nav-item">
//                   <NavLink
//                     to="/login"
//                     className={({ isActive }) =>
//                       `nav-link ${isActive ? "active fw-bold" : ""}`
//                     }
//                   >
//                     Login
//                   </NavLink>
//                 </li>
//               </>
//             ) : (
//               <li className="nav-item dropdown">
//                 <button
//                   className="nav-link dropdown-toggle d-flex align-items-center"
//                   type="button"
//                   data-bs-toggle="dropdown"
//                 >
//                   👤 {auth.user?.name}
//                 </button>

//                 <ul className="dropdown-menu dropdown-menu-end">
//                   <li>
//                     <NavLink
//                       to={
//                         auth.user.role === 1
//                           ? "/dashboard/admin"
//                           : "/dashboard/user"
//                       }
//                       className="dropdown-item"
//                     >
//                       Dashboard
//                     </NavLink>
//                   </li>

//                   <li>
//                     <hr className="dropdown-divider" />
//                   </li>

//                   <li>
//                     <button className="dropdown-item" onClick={handleLogout}>
//                       Logout
//                     </button>
//                   </li>
//                 </ul>
//               </li>
//             )}

//             <li className="nav-item">
//               <NavLink
//                 to="/cart"
//                 className={({ isActive }) =>
//                   `nav-link ${isActive ? "active fw-bold" : ""}`
//                 }
//               >
//                 🛒 Cart
//               </NavLink>
//             </li>
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Header;
// import React from "react";
// import { NavLink } from "react-router-dom";
// import { GiShoppingBag } from "react-icons/gi";
// import { useAuth } from "../../context/auth";
// import toast from "react-hot-toast";
// import SearchInput from "./Form/SearchInput";
// import useCategory from "../../hooks/useCategory";

// const Header = () => {
//   const [auth, setAuth] = useAuth();
//   const categories = useCategory(); // get categories from custom hook

//   const handleLogout = () => {
//     setAuth({ user: null, token: "" });
//     localStorage.removeItem("auth");
//     toast.success("Logout Successfully");
//   };

//   return (
//     <nav className="navbar navbar-expand-lg bg-body-tertiary sticky-top">
//       <div className="container-fluid">
//         {/* Brand */}
//         <NavLink className="navbar-brand fw-bold" to="/">
//           <GiShoppingBag className="me-2" /> Mart
//         </NavLink>

//         {/* Search Input (desktop) */}
//         <div className="mx-auto d-none d-lg-block" style={{ width: "40%" }}>
//           <SearchInput />
//         </div>

//         {/* Mobile Toggle */}
//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarNav"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         {/* Menu */}
//         <div className="collapse navbar-collapse" id="navbarNav">
//           {/* Search visible on mobile */}
//           <div className="w-100 d-lg-none my-2">
//             <SearchInput />
//           </div>

//           <ul className="navbar-nav ms-auto align-items-center">
//             {/* Home Link */}
//             <li className="nav-item">
//               <NavLink
//                 to="/"
//                 className={({ isActive }) =>
//                   `nav-link ${isActive ? "active fw-bold" : ""}`
//                 }
//                 end
//               >
//                 Home
//               </NavLink>
//             </li>

//             {/* Categories Dropdown */}
//             <li className="nav-item dropdown">
//               <button
//                 className="nav-link dropdown-toggle"
//                 type="button"
//                 data-bs-toggle="dropdown"
//               >
//                 Categories
//               </button>

//               <ul className="dropdown-menu">
             
//                 {categories?.length > 0 ? (
//                   categories.map((c) => (
//                     <li key={c._id}>
//                       <NavLink
//                         to={`/category/${c.slug}`}
//                         className="dropdown-item"
//                       >
//                         {c.name}
//                       </NavLink>
//                     </li>
//                   ))
//                 ) : (
//                   <li>
//                     <span className="dropdown-item text-muted">
//                       No Categories Found
//                     </span>
//                   </li>
//                 )}
//               </ul>
//             </li>

//             {/* Auth Links */}
//             {!auth?.user ? (
//               <>
//                 <li className="nav-item">
//                   <NavLink
//                     to="/register"
//                     className={({ isActive }) =>
//                       `nav-link ${isActive ? "active fw-bold" : ""}`
//                     }
//                   >
//                     Register
//                   </NavLink>
//                 </li>
//                 <li className="nav-item">
//                   <NavLink
//                     to="/login"
//                     className={({ isActive }) =>
//                       `nav-link ${isActive ? "active fw-bold" : ""}`
//                     }
//                   >
//                     Login
//                   </NavLink>
//                 </li>
//               </>
//             ) : (
//               <li className="nav-item dropdown">
//                 <button
//                   className="nav-link dropdown-toggle d-flex align-items-center"
//                   type="button"
//                   data-bs-toggle="dropdown"
//                 >
//                   👤 {auth.user?.name}
//                 </button>
//                 <ul className="dropdown-menu dropdown-menu-end">
//                   <li>
//                     <NavLink
//                       to={
//                         auth.user.role === 1
//                           ? "/dashboard/admin"
//                           : "/dashboard/user"
//                       }
//                       className="dropdown-item"
//                     >
//                       Dashboard
//                     </NavLink>
//                   </li>
//                   <li>
//                     <hr className="dropdown-divider" />
//                   </li>
//                   <li>
//                     <button className="dropdown-item" onClick={handleLogout}>
//                       Logout
//                     </button>
//                   </li>
//                 </ul>
//               </li>
//             )}

//             {/* Cart Link */}
//             <li className="nav-item">
//               <NavLink
//                 to="/cart"
//                 className={({ isActive }) =>
//                   `nav-link ${isActive ? "active fw-bold" : ""}`
//                 }
//               >
//                 🛒 Cart
//               </NavLink>
//             </li>
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Header;

import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { GiShoppingBag } from "react-icons/gi";
import { useAuth } from "../../context/auth";
import toast from "react-hot-toast";
import SearchInput from "./Form/SearchInput";
import useCategory from "../../hooks/useCategory";
import { useCart } from "../../context/Cart";
import {Badge} from "antd";


const Header = () => {
  const [auth, setAuth] = useAuth();
  const categories = useCategory(); // fetch categories
 const [cart] = useCart();
  const handleLogout = () => {
    setAuth({ user: null, token: "" });
    localStorage.removeItem("auth");
    toast.success("Logout Successfully");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary sticky-top">
      <div className="container-fluid">
        {/* Brand */}
        <NavLink className="navbar-brand fw-bold" to="/">
          <GiShoppingBag className="me-2" /> Mart
        </NavLink>

        {/* Search Input (desktop) */}
        <div className="mx-auto d-none d-lg-block" style={{ width: "40%" }}>
          <SearchInput />
        </div>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navbarNav">
          {/* Search visible on mobile */}
          <div className="w-100 d-lg-none my-2">
            <SearchInput />
          </div>

          <ul className="navbar-nav ms-auto align-items-center">
            {/* Home Link */}
            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-bold" : ""}`
                }
                end
              >
                Home
              </NavLink>
            </li>

            {/* Categories Dropdown */}
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle"
                type="button"
                data-bs-toggle="dropdown"
              >
                Categories
              </button>

              <ul className="dropdown-menu">
                {/* All Categories Link */}
                <li>
                  <NavLink to="/categories" className="dropdown-item">
                    All Categories
                  </NavLink>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>

                {/* Dynamic Categories */}
                {categories?.length > 0 ? (
                  categories.map((c) => (
                    <li key={c._id}>
                      <NavLink
                        to={`/category/${c.slug}`}
                        className="dropdown-item"
                      >
                        {c.name}
                      </NavLink>
                    </li>
                  ))
                ) : (
                  <li>
                    <span className="dropdown-item text-muted">
                      No Categories Found
                    </span>
                  </li>
                )}
              </ul>
            </li>

            {/* Auth Links */}
            {!auth?.user ? (
              <>
                <li className="nav-item">
                  <NavLink
                    to="/register"
                    className={({ isActive }) =>
                      `nav-link ${isActive ? "active fw-bold" : ""}`
                    }
                  >
                    Register
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    to="/login"
                    className={({ isActive }) =>
                      `nav-link ${isActive ? "active fw-bold" : ""}`
                    }
                  >
                    Login
                  </NavLink>
                </li>
              </>
            ) : (
              <li className="nav-item dropdown">
                <button
                  className="nav-link dropdown-toggle d-flex align-items-center"
                  type="button"
                  data-bs-toggle="dropdown"
                >
                  👤 {auth.user?.name}
                </button>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li>
                    <NavLink
                      to={
                        auth.user.role === 1
                          ? "/dashboard/admin"
                          : "/dashboard/user"
                      }
                      className="dropdown-item"
                    >
                      Dashboard
                    </NavLink>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <button className="dropdown-item" onClick={handleLogout}>
                      Logout
                    </button>
                  </li>
                </ul>
              </li>
            )}

            {/* Cart Link */}
            <li className="nav-item">
              <Badge count={cart?.length} showZero>
                <NavLink
                  to="/cart"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active fw-bold" : ""}`
                  }
                >
                  🛒 Cart{cart?.length}
                </NavLink>
              </Badge>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
