// import React from "react";
// import Layout from "../../Components/Layout/Layout";
// import AdminMenu from "../../Components/Layout/AdminMenu";

// const Users = () => {
//   const users = [
//     { name: "Tarakeswara Rao", email: "tarak@example.com", role: "Admin" },
//     { name: "Manoj", email: "manoj@gmail.com", role: "User" },
//     { name: "Swathi", email: "swathi@gmail.com", role: "Seller" },
//   ];

//   return (
//     <Layout>
//       <div className="container-fluid mt-4">
//         <div className="row g-4">
//           {/* Sidebar */}
//           <div className="col-12 col-md-4 col-lg-3">
//             <AdminMenu />
//           </div>

//           {/* Main */}
//           <div className="col-12 col-md-8 col-lg-9">
//             <h3 className="fw-bold mb-4">Manage Users</h3>

//             <div className="row">
//               {users.map((u, index) => (
//                 <div className="col-sm-6 col-md-4 col-lg-3 mb-3" key={index}>
//                   <div className="card shadow-sm p-3 text-center">
//                     <h5 className="fw-bold">{u.name}</h5>
//                     <p className="text-muted">{u.email}</p>
//                     <span className="badge bg-dark">{u.role}</span>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default Users;

import React, { useState, useEffect } from "react";
import Layout from "../../Components/Layout/Layout";
import AdminMenu from "../../Components/Layout/AdminMenu";
import axios from "axios";
import { useAuth } from "../../context/auth";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [auth] = useAuth();

  const loadUsers = async () => {
    try {
      const { data } = await axios.get("/api/v1/auth/users", {
        headers: {
          Authorization: `Bearer ${auth?.token}`,
        },
      });

      if (data.success) {
        setUsers(data.users);
      }
    } catch (error) {
      console.error("Error loading users:", error);
    }
  };

  useEffect(() => {
    if (auth?.token) loadUsers();
  }, [auth?.token]);

  return (
    <Layout title="Admin - Users">
      <div className="container-fluid mt-4">
        <div className="row g-4">
          {/* Sidebar */}
          <div className="col-12 col-md-4 col-lg-3">
            <AdminMenu />
          </div>

          {/* Main */}
          <div className="col-12 col-md-8 col-lg-9">
            <h3 className="fw-bold mb-4">Manage Users</h3>

            <div className="row">
              {users.map((u) => (
                <div className="col-sm-6 col-md-4 col-lg-3 mb-3" key={u._id}>
                  <div className="card shadow-sm p-3 text-center">
                    <h5 className="fw-bold">{u.name}</h5>
                    <p className="text-muted mb-1">{u.email}</p>

                    <span
                      className={`badge ${
                        u.role === 1 ? "bg-danger" : "bg-secondary"
                      }`}
                    >
                      {u.role === 1 ? "Admin" : "User"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Users;

