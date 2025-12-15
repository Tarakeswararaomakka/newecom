// // import React, { useState, useEffect } from "react";
// // import AdminMenu from "../../Components/Layout/AdminMenu";
// // import Layout from "../../Components/Layout/Layout";
// // import axios from "axios";
// // import toast from "react-hot-toast";
// // import { Link } from "react-router-dom";
// // const Products = () => {
// //   const [products, setProducts] = useState([]);

// //   //getall products
// //   const getAllProducts = async () => {
// //     try {
// //       const { data } = await axios.get("/api/v1/product/get-product");
// //       setProducts(data.products);
// //     } catch (error) {
// //       console.log(error);
// //       toast.error("Someething Went Wrong");
// //     }
// //   };

// //   //lifecycle method
// //   useEffect(() => {
// //     getAllProducts();
// //   }, []);
// //   return (
// //     <Layout>
// //       <div className="row dashboard">
// //         <div className="col-md-3">
// //           <AdminMenu />
// //         </div>
// //         <div className="col-md-9 ">
// //           <h1 className="text-center">All Products List</h1>
// //           <div className="d-flex flex-wrap">
// //             {products?.map((p) => (
// //               <Link
// //                 key={p._id}
// //                 to={`/dashboard/admin/product/${p.slug}`}
// //                 className="product-link"
// //               >
// //                 <div className="card m-2" style={{ width: "18rem" }}>
// //                   <img
// //                     src={`/api/v1/product/product-photo/${p._id}`}
// //                     className="card-img-top"
// //                     alt={p.name}
// //                   />
// //                   <div className="card-body">
// //                     <h5 className="card-title">{p.name}</h5>
// //                     <p className="card-text">{p.description}</p>
// //                   </div>
// //                 </div>
// //               </Link>
// //             ))}
// //           </div>
// //         </div>
// //       </div>
// //     </Layout>
// //   );
// // };

// // export default Products;


// import React, { useState, useEffect } from "react";
// import AdminMenu from "../../Components/Layout/AdminMenu";
// import Layout from "../../Components/Layout/Layout";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { Link } from "react-router-dom";

// const Products = () => {
//   const [products, setProducts] = useState([]);

//   // GET all products
//   const getAllProducts = async () => {
//     try {
//       const { data } = await axios.get(
//         "http://localhost:5000/api/v1/product/get-product"
//       );
//       setProducts(data.products);
//     } catch (error) {
//       console.log(error);
//       toast.error(error.response?.data?.message || "Something Went Wrong");
//     }
//   };

//   // lifecycle method
//   useEffect(() => {
//     getAllProducts();
//   }, []);

//   return (
//     <Layout title="Dashboard - All Products">
//       <div className="row dashboard">
//         <div className="col-md-3">
//           <AdminMenu />
//         </div>
//         <div className="col-md-9">
//           <h1 className="text-center">All Products List</h1>
//           <div className="d-flex flex-wrap">
//             {products?.map((p) => (
//               <Link
//                 key={p._id}
//                 to={`/dashboard/admin/product/${p.slug}`}
//                 className="product-link"
//               >
//                 <div className="card m-2 shadow-sm" style={{ width: "18rem" }}>
//                   <img
//                     src={`http://localhost:5000/api/v1/product/product-photo/${p._id}`}
//                     className="card-img-top"
//                     alt={p.name}
//                   />
//                   <div className="card-body">
//                     <h5 className="card-title">{p.name}</h5>
//                     <p className="card-text">
//                       {p.description.substring(0, 60)}...
//                     </p>
//                   </div>
//                 </div>
//               </Link>
//             ))}
//           </div>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default Products;

import React, { useState, useEffect } from "react";
import AdminMenu from "../../Components/Layout/AdminMenu";
import Layout from "../../Components/Layout/Layout";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

// --- Custom Styles for Effects and Responsiveness ---
const customStyles = `
  /* Product Link Styling */
  .product-link {
    text-decoration: none;
    color: inherit;
    width: 100%; /* Default to full width on mobile */
  }

  /* Responsive Grid Columns (Mobile First) */
  .products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); /* Auto adjust columns */
    gap: 20px;
    padding: 10px;
  }

  /* Card Styling and Effects */
  .product-card {
    border: 1px solid #e0e0e0;
    border-radius: 10px;
    overflow: hidden;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    cursor: pointer;
    height: 100%; /* Ensure uniform card height */
    display: flex;
    flex-direction: column;
  }

  /* Hover Effect: Lift and Deep Shadow */
  .product-card:hover {
    transform: translateY(-5px); /* Lift effect */
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15); /* Deeper shadow */
  }

  .card-img-container {
    height: 200px; /* Fixed height for image area */
    overflow: hidden;
    background-color: #f8f9fa;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .card-img-top {
    width: 100%;
    height: 100%;
    object-fit: contain; /* Ensures product is visible without cropping */
    transition: transform 0.5s ease;
  }

  /* Image Zoom Effect on Hover */
  .product-card:hover .card-img-top {
    transform: scale(1.05);
  }

  .card-body-custom {
    padding: 15px;
    flex-grow: 1; /* Allow body to fill remaining space */
  }

  .card-title-custom {
    font-size: 1.25rem;
    font-weight: 600;
    color: #343a40;
    margin-bottom: 8px;
  }

  .card-text-custom {
    font-size: 0.9rem;
    color: #6c757d;
  }
`;
// --- End of Custom Styles ---

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // GET all products
  const getAllProducts = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/product/get-product"
      );
      setProducts(data.products);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load products.");
      // Optional: Set products to an empty array on error
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // lifecycle method
  useEffect(() => {
    getAllProducts();
  }, []);

  return (
    <Layout title="Dashboard - All Products">
      {/* Injecting custom styles */}
      <style>{customStyles}</style>

      <div className="container-fluid p-3">
        <div className="row">
          {/* Admin Menu - Mobile responsive positioning */}
          <div className="col-12 col-md-3 mb-4">
            <AdminMenu />
          </div>

          {/* Product Listing Area */}
          <div className="col-12 col-md-9">
            <h1 className="text-center mb-4 text-primary">
              📦 All Products List
            </h1>
            <hr />

            {loading && (
              <div className="text-center p-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Loading Products...</p>
              </div>
            )}

            {!loading && products.length === 0 && (
              <div className="alert alert-warning text-center p-4">
                No products found. Time to create some!
              </div>
            )}

            {!loading && products.length > 0 && (
              <div className="products-grid">
                {products.map((p) => (
                  <Link
                    key={p._id}
                    to={`/dashboard/admin/product/${p.slug}`}
                    className="product-link"
                  >
                    <div className="card product-card">
                      {/* Image Container for fixed height and object-fit */}
                      <div className="card-img-container">
                        <img
                          src={`http://localhost:5000/api/v1/product/product-photo/${p._id}`}
                          className="card-img-top"
                          alt={p.name}
                          loading="lazy"
                        />
                      </div>

                      {/* Card Body */}
                      <div className="card-body-custom">
                        <h5 className="card-title-custom">{p.name}</h5>
                        <p className="card-text-custom">
                          {p.description.substring(0, 75)}...
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Products;