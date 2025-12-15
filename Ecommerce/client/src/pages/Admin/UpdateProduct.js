

// import React, { useState, useEffect } from "react";
// import Layout from "../../Components/Layout/Layout";
// import AdminMenu from "../../Components/Layout/AdminMenu";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { useNavigate, useParams } from "react-router-dom";

// const UpdateProduct = () => {
//   const navigate = useNavigate();
//   const params = useParams();

//   const [categories, setCategories] = useState([]);
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [price, setPrice] = useState("");
//   const [category, setCategory] = useState("");
//   const [quantity, setQuantity] = useState("");
//   const [shipping, setShipping] = useState("");
//   const [photo, setPhoto] = useState(null);
//   const [id, setId] = useState("");

//   // Get auth token from localStorage
//   const token = localStorage.getItem("auth")
//     ? JSON.parse(localStorage.getItem("auth")).token
//     : "";

//   // ===== GET SINGLE PRODUCT =====
//   const getSingleProduct = async () => {
//     try {
//       const { data } = await axios.get(
//         `/api/v1/product/get-product/${params.slug}`
//       );
//       const p = data.product;
//       setName(p.name);
//       setId(p._id);
//       setDescription(p.description);
//       setPrice(p.price);
//       setQuantity(p.quantity);
//       setShipping(p.shipping ? "1" : "0");
//       setCategory(p.category._id);
//     } catch (error) {
//       console.log(error);
//       toast.error("Failed to load product data");
//     }
//   };

//   // ===== GET ALL CATEGORIES =====
//   const getAllCategories = async () => {
//     try {
//       const { data } = await axios.get("/api/v1/category/get-category");
//       if (data?.success) {
//         setCategories(data?.categories);
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error("Failed to load categories");
//     }
//   };

//   useEffect(() => {
//     getSingleProduct();
//     getAllCategories();
//     // eslint-disable-next-line
//   }, []);

//   // ===== UPDATE PRODUCT =====
//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     try {
//       const productData = new FormData();
//       productData.append("name", name);
//       productData.append("description", description);
//       productData.append("price", price);
//       productData.append("quantity", quantity);
//       productData.append("category", category);
//       productData.append("shipping", shipping);
//       if (photo) productData.append("photo", photo);

//       const { data } = await axios.put(
//         `/api/v1/product/update-product/${id}`, // or params.pid if route uses :pid
//         productData,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );


//       if (data?.success) {
//         toast.success("Product Updated Successfully");
//         navigate("/dashboard/admin/products");
//       } else {
//         toast.error(data.message || "Failed to update product");
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error("Something went wrong while updating");
//     }
//   };

//   // ===== DELETE PRODUCT =====
// const handleDelete = async () => {
//   try {
//     if (!window.confirm("Are you sure you want to delete?")) return;

//     await axios.delete(`/api/v1/product/delete-product/${id}`, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });

//     toast.success("Product Deleted Successfully");
//     navigate("/dashboard/admin/products");
//   } catch (error) {
//     console.log(error);
//     toast.error("Error while deleting product");
//   }
// };




//   return (
//     <Layout title="Dashboard - Update Product">
//       <div className="container-fluid p-3">
//         <div className="row">
//           <div className="col-md-3">
//             <AdminMenu />
//           </div>
//           <div className="col-md-9">
//             <h1>Update Product</h1>

//             <div className="mb-3 w-75">
//               {/* CATEGORY DROPDOWN */}
//               <select
//                 className="form-select mb-3"
//                 value={category}
//                 onChange={(e) => setCategory(e.target.value)}
//               >
//                 <option value="">Select Category</option>
//                 {categories?.map((c) => (
//                   <option key={c._id} value={c._id}>
//                     {c.name}
//                   </option>
//                 ))}
//               </select>

//               {/* PHOTO UPLOAD */}
//               <label className="btn btn-outline-secondary col-md-12 mb-3">
//                 {photo ? photo.name : "Upload Photo"}
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={(e) => setPhoto(e.target.files[0])}
//                   hidden
//                 />
//               </label>

//               {/* PHOTO PREVIEW */}
//               <div className="text-center mb-3">
//                 {photo ? (
//                   <img
//                     src={URL.createObjectURL(photo)}
//                     alt="product_photo"
//                     height="200"
//                   />
//                 ) : (
//                   id && (
//                     <img
//                       src={`/api/v1/product/product-photo/${id}`}
//                       alt="product_photo"
//                       height="200"
//                     />
//                   )
//                 )}
//               </div>

//               {/* NAME */}
//               <input
//                 type="text"
//                 value={name}
//                 placeholder="Enter Product Name"
//                 className="form-control mb-3"
//                 onChange={(e) => setName(e.target.value)}
//               />

//               {/* DESCRIPTION */}
//               <textarea
//                 value={description}
//                 placeholder="Enter Product Description"
//                 className="form-control mb-3"
//                 onChange={(e) => setDescription(e.target.value)}
//               />

//               {/* PRICE */}
//               <input
//                 type="number"
//                 value={price}
//                 placeholder="Enter Price"
//                 className="form-control mb-3"
//                 onChange={(e) => setPrice(e.target.value)}
//               />

//               {/* QUANTITY */}
//               <input
//                 type="number"
//                 value={quantity}
//                 placeholder="Enter Quantity"
//                 className="form-control mb-3"
//                 onChange={(e) => setQuantity(e.target.value)}
//               />

//               {/* SHIPPING */}
//               <select
//                 className="form-select mb-3"
//                 value={shipping}
//                 onChange={(e) => setShipping(e.target.value)}
//               >
//                 <option value="">Select Shipping</option>
//                 <option value="0">No</option>
//                 <option value="1">Yes</option>
//               </select>

//               {/* BUTTONS */}
//               <div className="mb-3">
//                 <button className="btn btn-primary me-2" onClick={handleUpdate}>
//                   UPDATE PRODUCT
//                 </button>
//                 <button className="btn btn-danger" onClick={handleDelete}>
//                   DELETE PRODUCT
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default UpdateProduct;

import React, { useState, useEffect } from "react";
import Layout from "../../Components/Layout/Layout";
import AdminMenu from "../../Components/Layout/AdminMenu";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

const UpdateProduct = () => {
  const navigate = useNavigate();
  const params = useParams();

  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [shipping, setShipping] = useState("");
  const [photo, setPhoto] = useState(null);
  const [id, setId] = useState("");

  // Get auth token from localStorage
  const token = localStorage.getItem("auth")
    ? JSON.parse(localStorage.getItem("auth")).token
    : "";

  // ===== GET SINGLE PRODUCT =====
  const getSingleProduct = async () => {
    try {
      const { data } = await axios.get(
        `/api/v1/product/get-product/${params.slug}`
      );
      const p = data.product;
      setName(p.name);
      setId(p._id);
      setDescription(p.description);
      setPrice(p.price);
      setQuantity(p.quantity);
      setShipping(p.shipping ? "1" : "0");
      setCategory(p.category?._id || ""); // ✅ ensure category exists
    } catch (error) {
      console.log(error);
      toast.error("Failed to load product data");
    }
  };

  // ===== GET ALL CATEGORIES =====
  const getAllCategories = async () => {
    try {
      const { data } = await axios.get("/api/v1/category/get-category");
      if (data?.success) {
        setCategories(data?.categories);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to load categories");
    }
  };

  useEffect(() => {
    getSingleProduct();
    getAllCategories();
    // eslint-disable-next-line
  }, []);

  // ===== UPDATE PRODUCT =====
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const productData = new FormData();
      productData.append("name", name);
      productData.append("description", description);
      productData.append("price", price);
      productData.append("quantity", quantity);
      productData.append("category", category);
      productData.append("shipping", shipping);
      if (photo) productData.append("photo", photo);

      const { data } = await axios.put(
        `/api/v1/product/update-product/${id}`,
        productData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data?.success) {
        toast.success("Product Updated Successfully");
        navigate("/dashboard/admin/products");
      } else {
        toast.error(data.message || "Failed to update product");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong while updating");
    }
  };

  // ===== DELETE PRODUCT =====
  const handleDelete = async () => {
    try {
      if (!window.confirm("Are you sure you want to delete?")) return;

      await axios.delete(`/api/v1/product/delete-product/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Product Deleted Successfully");
      navigate("/dashboard/admin/products");
    } catch (error) {
      console.log(error);
      toast.error("Error while deleting product");
    }
  };

  return (
    <Layout title="Dashboard - Update Product">
      <div className="container-fluid p-3">
        <div className="row">
          <div className="col-md-3">
            <AdminMenu />
          </div>
          <div className="col-md-9">
            <h1>Update Product</h1>

            <div className="mb-3 w-75">
              {/* CATEGORY DROPDOWN */}
              <select
                className="form-select mb-3"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Select Category</option>
                {categories?.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>

              {/* PHOTO UPLOAD */}
              <label className="btn btn-outline-secondary col-md-12 mb-3">
                {photo ? photo.name : "Upload Photo"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setPhoto(e.target.files[0])}
                  hidden
                />
              </label>

              {/* PHOTO PREVIEW */}
              <div className="text-center mb-3">
                {photo ? (
                  <img
                    src={URL.createObjectURL(photo)}
                    alt="product_photo"
                    height="200"
                  />
                ) : (
                  id && (
                    <img
                      src={`/api/v1/product/product-photo/${id}`}
                      alt="product_photo"
                      height="200"
                    />
                  )
                )}
              </div>

              {/* NAME */}
              <input
                type="text"
                value={name}
                placeholder="Enter Product Name"
                className="form-control mb-3"
                onChange={(e) => setName(e.target.value)}
              />

              {/* DESCRIPTION */}
              <textarea
                value={description}
                placeholder="Enter Product Description"
                className="form-control mb-3"
                onChange={(e) => setDescription(e.target.value)}
              />

              {/* PRICE */}
              <input
                type="number"
                value={price}
                placeholder="Enter Price"
                className="form-control mb-3"
                onChange={(e) => setPrice(e.target.value)}
              />

              {/* QUANTITY */}
              <input
                type="number"
                value={quantity}
                placeholder="Enter Quantity"
                className="form-control mb-3"
                onChange={(e) => setQuantity(e.target.value)}
              />

              {/* SHIPPING */}
              <select
                className="form-select mb-3"
                value={shipping}
                onChange={(e) => setShipping(e.target.value)}
              >
                <option value="">Select Shipping</option>
                <option value="0">No</option>
                <option value="1">Yes</option>
              </select>

              {/* BUTTONS */}
              <div className="mb-3">
                <button className="btn btn-primary me-2" onClick={handleUpdate}>
                  UPDATE PRODUCT
                </button>
                <button className="btn btn-danger" onClick={handleDelete}>
                  DELETE PRODUCT
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default UpdateProduct;
