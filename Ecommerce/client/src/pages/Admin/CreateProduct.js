// // // import React from "react";
// // // import Layout from "../../Components/Layout/Layout";
// // // import AdminMenu from "../../Components/Layout/AdminMenu";

// // // const CreateProduct = () => {
// // //   return (
// // //     <Layout>
// // //       <div className="container-fluid mt-4">
// // //         <div className="row g-4">
// // //           {/* Sidebar */}
// // //           <div className="col-12 col-md-4 col-lg-3">
// // //             <AdminMenu />
// // //           </div>

// // //           {/* Main */}
// // //           <div className="col-12 col-md-8 col-lg-9">
// // //             <h3 className="fw-bold mb-4">Create New Product</h3>

// // //             <div className="card p-4 shadow-sm">
// // //               <form>
// // //                 <div className="mb-3">
// // //                   <label className="form-label fw-semibold">Product Name</label>
// // //                   <input
// // //                     type="text"
// // //                     className="form-control"
// // //                     placeholder="Enter product name"
// // //                   />
// // //                 </div>

// // //                 <div className="mb-3">
// // //                   <label className="form-label fw-semibold">Price</label>
// // //                   <input
// // //                     type="number"
// // //                     className="form-control"
// // //                     placeholder="Enter price"
// // //                   />
// // //                 </div>

// // //                 <div className="mb-3">
// // //                   <label className="form-label fw-semibold">Description</label>
// // //                   <textarea
// // //                     className="form-control"
// // //                     rows="3"
// // //                     placeholder="Product description"
// // //                   ></textarea>
// // //                 </div>

// // //                 <button className="btn btn-dark w-100">Create Product</button>
// // //               </form>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </Layout>
// // //   );
// // // };

// // // export default CreateProduct;


// // import React, { useState, useEffect } from "react";
// // import Layout from "../../Components/Layout/Layout";
// // import AdminMenu from "../../Components/Layout/AdminMenu";
// // import axios from "axios";
// // import { toast } from "react-hot-toast";
// // import { useNavigate } from "react-router-dom";

// // const CreateProduct = () => {
// //   const navigate = useNavigate();

// //   const [categories, setCategories] = useState([]);
// //   const [name, setName] = useState("");
// //   const [description, setDescription] = useState("");
// //   const [price, setPrice] = useState("");
// //   const [category, setCategory] = useState("");
// //   const [quantity, setQuantity] = useState("");
// //   const [shipping, setShipping] = useState("");
// //   const [photo, setPhoto] = useState("");

// //   // --------- GET ALL CATEGORY ----------
// //   const getAllCategory = async () => {
// //     try {
// //       const { data } = await axios.get(
// //         "http://localhost:5000/api/v1/category/get-category"
// //       );
// //       if (data?.success) {
// //         setCategories(data.categories);
// //       }
// //     } catch (error) {
// //       console.log(error);
// //       toast.error("Error loading categories");
// //     }
// //   };

// //   useEffect(() => {
// //     getAllCategory();
// //   }, []);

// //   // --------- CREATE PRODUCT ----------
// //   const handleCreate = async (e) => {
// //     e.preventDefault();

// //     try {
// //       const stored = localStorage.getItem("auth");
// //       const auth = stored ? JSON.parse(stored) : null;

// //       const productData = new FormData();
// //       productData.append("name", name);
// //       productData.append("description", description);
// //       productData.append("price", price);
// //       productData.append("quantity", quantity);
// //       productData.append("shipping", shipping);
// //       productData.append("category", category);
// //       productData.append("photo", photo);

// //       const { data } = await axios.post(
// //         "http://localhost:5000/api/v1/product/create-product",
// //         productData,
// //         {
// //           headers: {
// //             Authorization: `Bearer ${auth?.token}`,
// //           },
// //         }
// //       );

// //       if (data?.success) {
// //         toast.success("Product Created Successfully");
// //         navigate("/dashboard/admin/products");
// //       } else {
// //         toast.error(data.message);
// //       }
// //     } catch (error) {
// //       console.log(error);
// //       toast.error("Something went wrong");
// //     }
// //   };

// //   return (
// //     <Layout title={"Dashboard - Create Product"}>
// //       <div className="row p-4">
// //         <div className="col-md-3">
// //           <AdminMenu />
// //         </div>

// //         <div className="col-md-9">
// //           <h1>Create Product</h1>

// //           {/* CATEGORY DROPDOWN */}
// //           <div className="mb-3">
// //             <select
// //               className="form-select"
// //               value={category}
// //               onChange={(e) => setCategory(e.target.value)}
// //             >
// //               <option value="">Select Category</option>
// //               {categories?.map((c) => (
// //                 <option key={c._id} value={c._id}>
// //                   {c.name}
// //                 </option>
// //               ))}
// //             </select>
// //           </div>

// //           {/* PHOTO UPLOAD */}
// //           <div className="mb-3">
// //             <label className="btn btn-outline-secondary col-md-12">
// //               {photo ? photo.name : "Upload Photo"}
// //               <input
// //                 type="file"
// //                 name="photo"
// //                 accept="image/*"
// //                 onChange={(e) => setPhoto(e.target.files[0])}
// //                 hidden
// //               />
// //             </label>
// //           </div>

// //           {photo && (
// //             <div className="mb-3 text-center">
// //               <img
// //                 src={URL.createObjectURL(photo)}
// //                 alt="product_photo"
// //                 height="200px"
// //               />
// //             </div>
// //           )}

// //           {/* PRODUCT NAME */}
// //           <div className="mb-3">
// //             <input
// //               type="text"
// //               value={name}
// //               placeholder="Enter Product Name"
// //               className="form-control"
// //               onChange={(e) => setName(e.target.value)}
// //             />
// //           </div>

// //           {/* PRODUCT DESCRIPTION */}
// //           <div className="mb-3">
// //             <textarea
// //               value={description}
// //               placeholder="Enter Product Description"
// //               className="form-control"
// //               onChange={(e) => setDescription(e.target.value)}
// //             />
// //           </div>

// //           {/* PRICE */}
// //           <div className="mb-3">
// //             <input
// //               type="number"
// //               value={price}
// //               placeholder="Enter Price"
// //               className="form-control"
// //               onChange={(e) => setPrice(e.target.value)}
// //             />
// //           </div>

// //           {/* QUANTITY */}
// //           <div className="mb-3">
// //             <input
// //               type="number"
// //               value={quantity}
// //               placeholder="Enter Quantity"
// //               className="form-control"
// //               onChange={(e) => setQuantity(e.target.value)}
// //             />
// //           </div>

// //           {/* SHIPPING */}
// //           <div className="mb-3">
// //             <select
// //               className="form-select"
// //               value={shipping}
// //               onChange={(e) => setShipping(e.target.value)}
// //             >
// //               <option value="">Select Shipping</option>
// //               <option value="0">No</option>
// //               <option value="1">Yes</option>
// //             </select>
// //           </div>

// //           {/* CREATE BUTTON */}
// //           <div className="mb-3">
// //             <button className="btn btn-primary" onClick={handleCreate}>
// //               CREATE PRODUCT
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     </Layout>
// //   );
// // };

// // export default CreateProduct;


// import React, { useState, useEffect } from "react";
// import Layout from "../../Components/Layout/Layout";
// import AdminMenu from "../../Components/Layout/AdminMenu";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { useNavigate } from "react-router-dom";

// const CreateProduct = () => {
//   const navigate = useNavigate();
//   const [categories, setCategories] = useState([]);
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [price, setPrice] = useState("");
//   const [category, setCategory] = useState("");
//   const [quantity, setQuantity] = useState("");
//   const [shipping, setShipping] = useState("");
//   const [photo, setPhoto] = useState("");

//   const getAllCategory = async () => {
//     try {
//       const { data } = await axios.get(
//         "http://localhost:5000/api/v1/category/get-category"
//       );
//       if (data?.success) {
//         setCategories(data.categories);
//       }
//     } catch (error) {
//       toast.error("Error loading categories");
//     }
//   };

//   useEffect(() => {
//     getAllCategory();
//   }, []);

//   const handleCreate = async (e) => {
//     e.preventDefault();
//     try {
//       const stored = localStorage.getItem("auth");
//       const auth = stored ? JSON.parse(stored) : null;

//       const productData = new FormData();
//       productData.append("name", name);
//       productData.append("description", description);
//       productData.append("price", price);
//       productData.append("quantity", quantity);
//       productData.append("shipping", shipping);
//       productData.append("category", category);
//       productData.append("photo", photo);

//       const { data } = await axios.post(
//         "http://localhost:5000/api/v1/product/create-product",
//         productData,
//         {
//           headers: {
//             Authorization: `Bearer ${auth?.token}`,
//           },
//         }
//       );

//       if (data?.success) {
//         toast.success("Product Created Successfully");
//         navigate("/dashboard/admin/products");
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error("Something went wrong");
//     }
//   };

//   return (
//     <Layout title={"Dashboard - Create Product"}>
//       <div className="row p-4">
//         <div className="col-md-3">
//           <AdminMenu />
//         </div>

//         <div className="col-md-9">
//           <h1>Update Product</h1>

//           <div className="mb-3">
//             <select
//               className="form-select"
//               value={category}
//               onChange={(e) => setCategory(e.target.value)}
//             >
//               <option value="">Select Category</option>
//               {categories?.map((c) => (
//                 <option key={c._id} value={c._id}>
//                   {c.name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="mb-3">
//             <label className="btn btn-outline-secondary col-md-12">
//               {photo ? photo.name : "Upload Photo"}
//               <input
//                 type="file"
//                 name="photo"
//                 accept="image/*"
//                 onChange={(e) => setPhoto(e.target.files[0])}
//                 hidden
//               />
//             </label>
//           </div>

//           {photo && (
//             <div className="mb-3 text-center">
//               <img
//                 src={URL.createObjectURL(photo)}
//                 alt="product_photo"
//                 height="200px"
//               />
//             </div>
//           )}

//           <div className="mb-3">
//             <input
//               type="text"
//               value={name}
//               placeholder="Enter Product Name"
//               className="form-control"
//               onChange={(e) => setName(e.target.value)}
//             />
//           </div>

//           <div className="mb-3">
//             <textarea
//               value={description}
//               placeholder="Enter Product Description"
//               className="form-control"
//               onChange={(e) => setDescription(e.target.value)}
//             />
//           </div>

//           <div className="mb-3">
//             <input
//               type="number"
//               value={price}
//               placeholder="Enter Price"
//               className="form-control"
//               onChange={(e) => setPrice(e.target.value)}
//             />
//           </div>

//           <div className="mb-3">
//             <input
//               type="number"
//               value={quantity}
//               placeholder="Enter Quantity"
//               className="form-control"
//               onChange={(e) => setQuantity(e.target.value)}
//             />
//           </div>

//           <div className="mb-3">
//             <select
//               className="form-select"
//               value={shipping}
//               onChange={(e) => setShipping(e.target.value)}
//             >
//               <option value="">Select Shipping</option>
//               <option value="0">No</option>
//               <option value="1">Yes</option>
//             </select>
//           </div>

//           <div className="mb-3">
//             <button className="btn btn-primary" onClick={handleCreate}>
//               Update PRODUCT
//             </button>
//           </div>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default CreateProduct;
import React, { useState, useEffect } from "react";
import Layout from "../../Components/Layout/Layout";
import AdminMenu from "../../Components/Layout/AdminMenu";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

// Note: You might want to move these styles to a separate CSS file (e.g., 'AdminStyles.css')
// for a real application, but for demonstration, we include a minimal style here.
const customStyles = `
  .product-card {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    border: none;
    border-radius: 12px;
    transition: transform 0.3s ease-in-out;
  }
  .product-card:hover {
    transform: translateY(-3px);
  }
  .upload-photo-btn {
    transition: background-color 0.3s, color 0.3s, border-color 0.3s;
  }
  .upload-photo-btn:hover {
    background-color: #f8f9fa;
    border-color: #adb5bd;
    color: #495057;
  }
  .image-preview {
    max-height: 200px;
    width: auto;
    border: 3px solid #ced4da;
    border-radius: 8px;
    object-fit: contain;
    padding: 5px;
  }
  .btn-create-product {
    background-color: #28a745; /* Green color for 'Create' */
    border-color: #28a745;
    transition: background-color 0.3s ease;
  }
  .btn-create-product:hover {
    background-color: #1e7e34;
    border-color: #1e7e34;
  }
`;

const CreateProduct = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [shipping, setShipping] = useState("");
  const [photo, setPhoto] = useState("");

  // Function to fetch all categories (omitted for brevity, assume it's correct)
  const getAllCategory = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/category/get-category"
      );
      if (data?.success) {
        // Sort categories alphabetically for better UX
        const sortedCategories = data.categories.sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        setCategories(sortedCategories);
      }
    } catch (error) {
      toast.error("Error loading categories");
    }
  };

  useEffect(() => {
    getAllCategory();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      // Logic for token retrieval and FormData creation (omitted for brevity, assume it's correct)
      const stored = localStorage.getItem("auth");
      const auth = stored ? JSON.parse(stored) : null;

      const productData = new FormData();
      productData.append("name", name);
      productData.append("description", description);
      productData.append("price", price);
      productData.append("quantity", quantity);
      productData.append("shipping", shipping === "1" ? true : false); // Ensure boolean for shipping if API expects it
      productData.append("category", category);
      if (photo) {
        productData.append("photo", photo);
      }

      const { data } = await axios.post(
        "http://localhost:5000/api/v1/product/create-product",
        productData,
        {
          headers: {
            Authorization: `Bearer ${auth?.token}`,
          },
        }
      );

      if (data?.success) {
        toast.success("Product Created Successfully");
        navigate("/dashboard/admin/products");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Something went wrong during product creation.");
    }
  };

  return (
    <Layout title={"Dashboard - Create Product"}>
      {/* Injecting minimal custom styles */}
      <style>{customStyles}</style>

      <div className="container-fluid p-3">
        <div className="row">
          {/* Admin Menu - Takes 100% width on small screens, 3 columns on medium/large */}
          <div className="col-12 col-md-3 mb-4">
            <AdminMenu />
          </div>

          {/* Create Product Form - Takes 100% width on small screens, 9 columns on medium/large */}
          <div className="col-12 col-md-9">
            <div className="card product-card p-4">
              <h2 className="card-title text-center mb-4 text-success">
                ➕ Create New Product
              </h2>

              <form onSubmit={handleCreate}>
                {/* 1. Category and Shipping - Use a row for side-by-side on large screens */}
                <div className="row mb-4">
                  <div className="col-12 col-lg-6 mb-3 mb-lg-0">
                    <div className="form-floating">
                      <select
                        className="form-select"
                        id="selectCategory"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        required
                      >
                        <option value="">Select a Category</option>
                        {categories?.map((c) => (
                          <option key={c._id} value={c._id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                      <label htmlFor="selectCategory">Product Category</label>
                    </div>
                  </div>

                  <div className="col-12 col-lg-6">
                    <div className="form-floating">
                      <select
                        className="form-select"
                        id="selectShipping"
                        value={shipping}
                        onChange={(e) => setShipping(e.target.value)}
                        required
                      >
                        <option value="">Select Shipping Option</option>
                        <option value="0">No Shipping</option>
                        <option value="1">Yes, Shipping Available</option>
                      </select>
                      <label htmlFor="selectShipping">
                        Shipping Availability
                      </label>
                    </div>
                  </div>
                </div>

                {/* 2. Photo Upload and Preview */}
                <div className="row mb-4 align-items-center">
                  <div className="col-12 col-lg-8 mb-3 mb-lg-0">
                    <label className="btn btn-outline-secondary upload-photo-btn w-100 p-3 shadow-sm">
                      <i className="bi bi-cloud-upload me-2"></i>
                      {photo
                        ? photo.name
                        : "Click to Upload Product Photo (Max 1MB)"}
                      <input
                        type="file"
                        name="photo"
                        accept="image/*"
                        onChange={(e) => setPhoto(e.target.files[0])}
                        hidden
                      />
                    </label>
                  </div>

                  <div className="col-12 col-lg-4 text-center">
                    {photo ? (
                      <div className="border p-2 rounded-3 bg-light">
                        <img
                          src={URL.createObjectURL(photo)}
                          alt="product_photo_preview"
                          className="img-fluid image-preview"
                        />
                        <small className="d-block text-muted mt-1">
                          Image Preview
                        </small>
                      </div>
                    ) : (
                      <div className="text-muted p-3 border rounded-3 bg-light">
                        No photo selected
                      </div>
                    )}
                  </div>
                </div>

                {/* 3. Name, Price, Quantity - Use a row for better flow */}
                <div className="row mb-4">
                  <div className="col-12 col-lg-4 mb-3 mb-lg-0">
                    <div className="form-floating">
                      <input
                        type="text"
                        className="form-control"
                        id="productName"
                        placeholder="Product Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                      <label htmlFor="productName">Product Name</label>
                    </div>
                  </div>

                  <div className="col-12 col-lg-4 mb-3 mb-lg-0">
                    <div className="form-floating">
                      <input
                        type="number"
                        className="form-control"
                        id="productPrice"
                        placeholder="Price"
                        min="0.01"
                        step="0.01"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                      />
                      <label htmlFor="productPrice">Price ($)</label>
                    </div>
                  </div>

                  <div className="col-12 col-lg-4">
                    <div className="form-floating">
                      <input
                        type="number"
                        className="form-control"
                        id="productQuantity"
                        placeholder="Quantity"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        required
                      />
                      <label htmlFor="productQuantity">Quantity in Stock</label>
                    </div>
                  </div>
                </div>

                {/* 4. Description */}
                <div className="mb-4">
                  <div className="form-floating">
                    <textarea
                      className="form-control"
                      id="productDescription"
                      placeholder="Product Description"
                      rows="4"
                      style={{ height: "100px" }}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      required
                    ></textarea>
                    <label htmlFor="productDescription">
                      Product Description
                    </label>
                  </div>
                </div>

                {/* 5. Submit Button */}
                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-create-product btn-lg shadow-sm"
                  >
                    <i className="bi bi-plus-circle me-2"></i> CREATE PRODUCT
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CreateProduct;