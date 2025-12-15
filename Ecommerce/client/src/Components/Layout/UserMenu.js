// import React from 'react'
// import { NavLink } from 'react-router-dom';

// const UserMenu = () => {
//   return (
//     <div className="card shadow-sm border-0">
//       <div className="card-header bg-dark text-white text-center py-3">
//         <h5 className="m-0">User Panel</h5>
//       </div>

//       <div className="list-group list-group-flush">
//         <NavLink
//           to="/dashboard/user/profile"
//           className="list-group-item list-group-item-action"
//         >
//           Profile
//         </NavLink>

//         <NavLink
//           to="/dashboard/user/orders"
//           className="list-group-item list-group-item-action"
//         >
//         Orders
//         </NavLink>

       
//       </div>
//     </div>
//   );
// }

// export default UserMenu


import React from "react";
import { NavLink } from "react-router-dom";

const UserMenu = () => {
  return (
    <div className="card shadow-sm border-0">
      <div className="card-header bg-dark text-white text-center py-3">
        <h5 className="m-0">User Panel</h5>
      </div>

      <div className="list-group list-group-flush">
        <NavLink
          to="/dashboard/user/profile"
          className="list-group-item list-group-item-action"
        >
          Profile
        </NavLink>

        <NavLink
          to="/dashboard/user/orders"
          className="list-group-item list-group-item-action"
        >
          Orders
        </NavLink>
      </div>
    </div>
  );
};

export default UserMenu;
