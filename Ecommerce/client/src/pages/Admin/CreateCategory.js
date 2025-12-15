// // // File: src/pages/Admin/CreateCategory.js

// // import React, { useState, useEffect } from "react";
// // import axios from "axios";
// // import { toast } from "react-hot-toast";
// // import AdminMenu from "../../Components/Layout/AdminMenu";
// // import Layout from "../../Components/Layout/Layout";
// // import CategoryForm from "../../Components/Layout/Form/CategoryForm";
// // import { useAuth } from "../../context/auth";

// // const CreateCategory = () => {
// //   const [categories, setCategories] = useState([]);
// //   const [name, setName] = useState("");

// //   // Handle category creation submission
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     try {
// //       // FIX: Use relative path, relies on the proxy setting in package.json
// //       const { data } = await axios.post(
// //         "/api/v1/category/create-category",
// //         { name }
// //       );

// //       if (data?.success) {
// //         toast.success(`${data.category.name} created`);
// //         setName(""); // Clear the input field on successful submission
// //         getAllCategory(); // Reload categories
// //       } else {
// //         toast.error(data.message);
// //       }
// //     } catch (error) {
// //       console.log(error);
// //       toast.error("Something went wrong in category creation");
// //     }
// //   };

// //   // Get all categories
// //   const getAllCategory = async () => {
// //     try {
// //       // FIX: Use relative path, relies on the proxy setting in package.json
// //       const { data } = await axios.get("/api/v1/category/get-category");
// //       if (data?.success) setCategories(data.categories);
// //     } catch (error) {
// //       console.log(error);
// //       // This is the line that was failing due to the 'undefined' variable:
// //       // CreateCategory.js:248 GET http://localhost:3000/api/v1/category/get-category 404 (Not Found)
// //       toast.error("Error while getting categories");
// //     }
// //   };

// //   // Load categories on page load
// //   useEffect(() => {
// //     getAllCategory();
// //   }, []);

// //   return (
// //     <Layout title={"Dashboard - Create Category"}>
// //       <div className="container-fluid mt-4">
// //         <div className="row g-4">
// //           {/* Sidebar */}
// //           <div className="col-12 col-md-4 col-lg-3">
// //             <AdminMenu />
// //           </div>

// //           {/* Main Content Area */}
// //           <div className="col-12 col-md-8 col-lg-9">
// //             <h1>Manage Category</h1>

// //             <div className="p-3 w-50">
// //               <CategoryForm
// //                 handleSubmit={handleSubmit}
// //                 value={name}
// //                 setValue={setName}
// //               />
// //             </div>

// //             {/* Category Table */}
// //             <table className="table table-bordered table-striped">
// //               <thead className="table-dark">
// //                 <tr>
// //                   <th>S.NO</th>
// //                   <th>Category</th>
// //                   <th>Actions</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {categories.map((c, i) => (
// //                   <tr key={c._id}>
// //                     <td>{i + 1}</td>
// //                     <td>{c.name}</td>
// //                     <td>
// //                       <button className="btn btn-warning btn-sm me-2">
// //                         Edit
// //                       </button>
// //                       <button className="btn btn-danger btn-sm">Delete</button>
// //                     </td>
// //                   </tr>
// //                 ))}
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>
// //       </div>
// //     </Layout>
// //   );
// // };

// // export default CreateCategory;


// // // File: src/pages/Admin/CreateCategory.js

// // import React, { useState, useEffect } from "react";
// // import axios from "axios";
// // import { toast } from "react-hot-toast";
// // import AdminMenu from "../../Components/Layout/AdminMenu";
// // import Layout from "../../Components/Layout/Layout";
// // import CategoryForm from "../../Components/Layout/Form/CategoryForm";

// // const CreateCategory = () => {
// //   const [categories, setCategories] = useState([]);
// //   const [name, setName] = useState("");

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     try {
// //       // FIX: Use relative path (works with package.json proxy)
// //       const { data } = await axios.post(
// //         "http://localhost:5000/api/v1/category/create-category",
// //         { name }
// //       );

// //       if (data?.success) {
// //         toast.success(`${data.category.name} created`);
// //         setName(""); 
// //         getAllCategory(); 
// //       } else {
// //         toast.error(data.message);
// //       }
// //     } catch (error) {
// //       console.log(error);
// //       toast.error("Something went wrong in category creation");
// //     }
// //   };

// //   const getAllCategory = async () => {
// //     try {
// //       // FIX: Use relative path (works with package.json proxy)
// //       const { data } = await axios.get("http://localhost:5000/api/v1/category/get-category");
// //       if (data?.success) setCategories(data.categories);
// //     } catch (error) {
// //       console.log(error);
// //       // NOTE: If the 500 error persists, check the backend terminal logs!
// //       toast.error("Error while getting categories");
// //     }
// //   };

// //   useEffect(() => {
// //     getAllCategory();
// //   }, []);

// //   return (
// //     <Layout title={"Dashboard - Create Category"}>
// //       <div className="container-fluid mt-4">
// //         <div className="row g-4">
// //           <div className="col-12 col-md-4 col-lg-3">
// //             <AdminMenu />
// //           </div>

// //           <div className="col-12 col-md-8 col-lg-9">
// //             <h1>Manage Category</h1>

// //             <div className="p-3 w-50">
// //               <CategoryForm
// //                 handleSubmit={handleSubmit}
// //                 value={name}
// //                 setValue={setName}
// //               />
// //             </div>

// //             <table className="table table-bordered table-striped">
// //               <thead className="table-dark">
// //                 <tr>
// //                   <th>S.NO</th>
// //                   <th>Category</th>
// //                   <th>Actions</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {categories.map((c, i) => (
// //                   <tr key={c._id}>
// //                     <td>{i + 1}</td>
// //                     <td>{c.name}</td>
// //                     <td>
// //                       <button className="btn btn-warning btn-sm me-2">
// //                         Edit
// //                       </button>
// //                       <button className="btn btn-danger btn-sm">Delete</button>
// //                     </td>
// //                   </tr>
// //                 ))}
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>
// //       </div>
// //     </Layout>
// //   );
// // };

// // export default CreateCategory;



// // File: src/pages/Admin/CreateCategory.js

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import AdminMenu from "../../Components/Layout/AdminMenu";
// import Layout from "../../Components/Layout/Layout";
// import CategoryForm from "../../Components/Layout/Form/CategoryForm";

// const CreateCategory = () => {
//   const [categories, setCategories] = useState([]);
//   const [name, setName] = useState("");

//   // ------------------ CREATE CATEGORY ------------------
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const stored = localStorage.getItem("auth");
//       const auth = stored ? JSON.parse(stored) : null;

//       const { data } = await axios.post(
//         "http://localhost:5000/api/v1/category/create-category",
//         { name },
//         {
//           headers: {
//             Authorization: `Bearer ${auth?.token}`,
//           },
//         }
//       );

//       if (data?.success) {
//         toast.success(`${data.category.name} created successfully`);
//         setName("");
//         getAllCategory();
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error("Something went wrong while creating category");
//     }
//   };

//   // ------------------ GET ALL CATEGORIES ------------------
//   const getAllCategory = async () => {
//     try {
//       const { data } = await axios.get(
//         "http://localhost:5000/api/v1/category/get-category"
//       );
//       if (data?.success) setCategories(data.categories);
//     } catch (error) {
//       console.log(error);
//       toast.error("Error while fetching categories");
//     }
//   };

//   useEffect(() => {
//     getAllCategory();
//   }, []);

//   // ------------------ RENDER ------------------
//   return (
//     <Layout title={"Dashboard - Create Category"}>
//       <div className="container-fluid mt-4">
//         <div className="row g-4">
//           <div className="col-12 col-md-4 col-lg-3">
//             <AdminMenu />
//           </div>

//           <div className="col-12 col-md-8 col-lg-9">
//             <h1>Manage Category</h1>

//             <div className="p-3 w-50">
//               <CategoryForm
//                 handleSubmit={handleSubmit}
//                 value={name}
//                 setValue={setName}
//               />
//             </div>

//             <table className="table table-bordered table-striped">
//               <thead className="table-dark">
//                 <tr>
//                   <th>S.No</th>
//                   <th>Category</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {categories?.map((c, i) => (
//                   <tr key={c._id}>
//                     <td>{i + 1}</td>
//                     <td>{c.name}</td>
//                     <td>
//                       <button className="btn btn-warning btn-sm me-2">Edit</button>
//                       <button className="btn btn-danger btn-sm">Delete</button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>

//           </div>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default CreateCategory;

import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import AdminMenu from "../../Components/Layout/AdminMenu";
import Layout from "../../Components/Layout/Layout";
import CategoryForm from "../../Components/Layout/Form/CategoryForm";

const CreateCategory = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [selected, setSelected] = useState(null);
  const [updatedName, setUpdatedName] = useState("");

  // ------------------ CREATE CATEGORY ------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const stored = localStorage.getItem("auth");
      const auth = stored ? JSON.parse(stored) : null;

      const { data } = await axios.post(
        "http://localhost:5000/api/v1/category/create-category",
        { name },
        {
          headers: {
            Authorization: `Bearer ${auth?.token}`,
          },
        }
      );

      if (data?.success) {
        toast.success(`${data.category.name} created successfully`);
        setName("");
        getAllCategory();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong while creating category");
    }
  };

  // ------------------ GET ALL CATEGORIES ------------------
  const getAllCategory = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/category/get-category"
      );
      if (data?.success) setCategories(data.categories);
    } catch (error) {
      console.log(error);
      toast.error("Error while fetching categories");
    }
  };

  useEffect(() => {
    getAllCategory();
  }, []);

  // ------------------ UPDATE CATEGORY ------------------
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const stored = localStorage.getItem("auth");
      const auth = stored ? JSON.parse(stored) : null;

      const { data } = await axios.put(
        `http://localhost:5000/api/v1/category/update-category/${selected._id}`,
        { name: updatedName },
        {
          headers: {
            Authorization: `Bearer ${auth?.token}`,
          },
        }
      );

      if (data.success) {
        toast.success(`${updatedName} updated successfully`);
        setSelected(null);
        setUpdatedName("");
        getAllCategory();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Error while updating category");
    }
  };

  // ------------------ DELETE CATEGORY ------------------
  const handleDelete = async (id) => {
    try {
      const stored = localStorage.getItem("auth");
      const auth = stored ? JSON.parse(stored) : null;

      const { data } = await axios.delete(
        `http://localhost:5000/api/v1/category/delete-category/${id}`,
        {
          headers: {
            Authorization: `Bearer ${auth?.token}`,
          },
        }
      );

      if (data.success) {
        toast.success("Category deleted successfully");
        getAllCategory();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Error while deleting category");
    }
  };

  // ------------------ RENDER ------------------
  return (
    <Layout title={"Dashboard - Create Category"}>
      <div className="container-fluid mt-4">
        <div className="row g-4">
          <div className="col-12 col-md-4 col-lg-3">
            <AdminMenu />
          </div>

          <div className="col-12 col-md-8 col-lg-9">
            <h1>Manage Category</h1>

            <div className="p-3 w-50">
              <CategoryForm
                handleSubmit={handleSubmit}
                value={name}
                setValue={setName}
              />
            </div>

            <table className="table table-bordered table-striped mt-4">
              <thead className="table-dark">
                <tr>
                  <th>S.No</th>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {categories?.map((c, i) => (
                  <tr key={c._id}>
                    <td>{i + 1}</td>
                    <td>{c.name}</td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        data-bs-toggle="modal"
                        data-bs-target="#editModal"
                        onClick={() => {
                          setSelected(c);
                          setUpdatedName(c.name);
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(c._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* ---------- Edit Modal ---------- */}
            <div
              className="modal fade"
              id="editModal"
              tabIndex="-1"
              aria-hidden="true"
            >
              <div className="modal-dialog">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">Edit Category</h5>
                    <button
                      type="button"
                      className="btn-close"
                      data-bs-dismiss="modal"
                    ></button>
                  </div>

                  <div className="modal-body">
                    <CategoryForm
                      handleSubmit={handleUpdate}
                      value={updatedName}
                      setValue={setUpdatedName}
                    />
                  </div>
                </div>
              </div>
            </div>
            {/* ---------- End Modal ---------- */}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CreateCategory;
