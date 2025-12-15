// import React from "react";
// import { NavLink } from "react-router-dom";

// const AdminMenu = () => {
//   return (
//     <div className="card shadow-sm border-0">
//       <div className="card-header bg-dark text-white text-center py-3">
//         <h5 className="m-0">Admin Panel</h5>
//       </div>

//       <div className="list-group list-group-flush">
//         <NavLink
//           to="/dashboard/admin"
//           className="list-group-item list-group-item-action"
//         >
//           Dashboard
//         </NavLink>

//         <NavLink
//           to="/dashboard/admin/create-category"
//           className="list-group-item list-group-item-action"
//         >
//           Create Category
//         </NavLink>

//         <NavLink
//           to="/dashboard/admin/create-product"
//           className="list-group-item list-group-item-action"
//         >
//           Create Product
//         </NavLink>

//         <NavLink
//           to="/dashboard/admin/users"
//           className="list-group-item list-group-item-action"
//         >
//          Users
//         </NavLink>
//       </div>
//     </div>
//   );
// };

// export default AdminMenu;


import React from "react";
import { NavLink } from "react-router-dom";

const AdminMenu = () => {
  return (
    <div className="card shadow-sm border-0">
      <div className="card-header bg-dark text-white text-center py-3">
        <h5 className="m-0">Admin Panel</h5>
      </div>

      <div className="list-group list-group-flush">
        <NavLink
          to="/dashboard/admin"
          className="list-group-item list-group-item-action"
        >
          Overview
        </NavLink>

        <NavLink
          to="/dashboard/admin/create-category"
          className="list-group-item list-group-item-action"
        >
          Create Category
        </NavLink>

        <NavLink
          to="/dashboard/admin/create-product"
          className="list-group-item list-group-item-action"
        >
          Create Product
        </NavLink>
        <NavLink
          to="/dashboard/admin/product"
          className="list-group-item list-group-item-action"
        >
           Products
        </NavLink>

        <NavLink
          to="/dashboard/admin/users"
          className="list-group-item list-group-item-action"
        >
          Users
        </NavLink>
      </div>
    </div>
  );
};

export default AdminMenu;
