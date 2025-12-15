// // import React, { useState, useEffect } from "react";
// // import Layout from "../Components/Layout/Layout";
// // import axios from "axios";
// // import { useParams, useNavigate } from "react-router-dom";


// // const ProductDetails = () => {
// //   const params = useParams();
// //   const navigate = useNavigate();
// //   const [product, setProduct] = useState({});
// //   const [relatedProducts, setRelatedProducts] = useState([]);

// //   //initalp details
// //   useEffect(() => {
// //     if (params?.slug) getProduct();
// //   }, [params?.slug]);
// //   //getProduct
// //   const getProduct = async () => {
// //     try {
// //       const { data } = await axios.get(
// //         `/api/v1/product/get-product/${params.slug}`
// //       );
// //       setProduct(data?.product);

// //       // Only call related products if category exists
// //       if (data?.product?.category?._id) {
// //         getSimilarProduct(data?.product._id, data?.product.category._id);
// //       }
// //     } catch (error) {
// //       console.log(error);
// //     }
// //   };

// // //   const getProduct = async () => {
// // //     try {
// // //       const { data } = await axios.get(
// // //         `/api/v1/product/get-product/${params.slug}`
// // //       );
// // //       setProduct(data?.product);
// // //       getSimilarProduct(data?.product._id, data?.product.category._id);
// // //     } catch (error) {
// // //       console.log(error);
// // //     }
// // //   };
// //   //get similar product
// //   const getSimilarProduct = async (pid, cid) => {
// //     try {
// //       const { data } = await axios.get(
// //         `/api/v1/product/related-product/${pid}/${cid}`
// //       );
// //       setRelatedProducts(data?.products);
// //     } catch (error) {
// //       console.log(error);
// //     }
// //   };
// //   return (
// //     <Layout>
// //       <div className="row container product-details">
// //         <div className="col-md-6">
// //           <img
// //             src={`/api/v1/product/product-photo/${product._id}`}
// //             className="card-img-top"
// //             alt={product.name}
// //             height="300"
// //             width={"350px"}
// //           />
// //         </div>
// //         <div className="col-md-6 product-details-info">
// //           <h1 className="text-center">Product Details</h1>
// //           <hr />
// //           <h6>Name : {product.name}</h6>
// //           <h6>Description : {product.description}</h6>
// //           <h6>
// //             Price :
// //             {product?.price?.toLocaleString("en-IN", {
// //               style: "currency",
// //               currency: "INR",
// //             })}
// //           </h6>
// //           <h6>Category: {product?.category?.name || "not assigned"} </h6>

// //           <button class="btn btn-secondary ms-1">ADD TO CART</button>
// //         </div>
// //       </div>
// //       <hr />
// //       <div className="row container similar-products">
// //         <h4>Similar Products ➡️</h4>
// //         {relatedProducts.length < 1 && (
// //           <p className="text-center">No Similar Products found</p>
// //         )}
// //         <div className="d-flex flex-wrap">
// //           {relatedProducts?.map((p) => (
// //             <div className="card m-2" key={p._id}>
// //               <img
// //                 src={`/api/v1/product/product-photo/${p._id}`}
// //                 className="card-img-top"
// //                 alt={p.name}
// //               />
// //               <div className="card-body">
// //                 <div className="card-name-price">
// //                   <h5 className="card-title">{p.name}</h5>
// //                   <h5 className="card-title card-price">
// //                     {p.price.toLocaleString("en-US", {
// //                       style: "currency",
// //                       currency: "USD",
// //                     })}
// //                   </h5>
// //                 </div>
// //                 <p className="card-text ">
// //                   {p.description.substring(0, 60)}...
// //                 </p>
// //                 <div className="card-name-price">
// //                   <button
// //                     className="btn btn-info ms-1"
// //                     onClick={() => navigate(`/product/${p.slug}`)}
// //                   >
// //                     More Details
// //                   </button>
// //                   - <button class="btn btn-secondary ms-1">ADD TO CART</button>+{" "}
// //                   <button className="btn btn-secondary ms-1">
// //                     ADD TO CART
// //                   </button>
// //                   {/* <button
// //                   className="btn btn-dark ms-1"
// //                   onClick={() => {
// //                     setCart([...cart, p]);
// //                     localStorage.setItem(
// //                       "cart",
// //                       JSON.stringify([...cart, p])
// //                     );
// //                     toast.success("Item Added to cart");
// //                   }}
// //                 >
// //                   ADD TO CART
// //                 </button> */}
// //                 </div>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </Layout>
// //   );
// // };

// // export default ProductDetails;
// import React, { useState, useEffect } from "react";
// import Layout from "../Components/Layout/Layout";
// import axios from "axios";
// import { useParams, useNavigate } from "react-router-dom";

// const ProductDetails = () => {
//   const params = useParams();
//   const navigate = useNavigate();
//   const [product, setProduct] = useState({});
//   const [relatedProducts, setRelatedProducts] = useState([]);

//   // Fetch product details
//   useEffect(() => {
//     if (params?.slug) getProduct();
//   }, [params?.slug]);

//   const getProduct = async () => {
//     try {
//       const { data } = await axios.get(
//         `/api/v1/product/get-product/${params.slug}`
//       );
//       setProduct(data?.product);

//       // Only fetch related products if category exists
//       if (data?.product?.category?._id) {
//         getSimilarProduct(data.product._id, data.product.category._id);
//       }
//     } catch (error) {
//       console.log("Error fetching product:", error);
//     }
//   };

//   // Fetch related products
//   const getSimilarProduct = async (pid, cid) => {
//     try {
//       const { data } = await axios.get(
//         `/api/v1/product/related-product/${pid}/${cid}`
//       );
//       setRelatedProducts(data?.products);
//     } catch (error) {
//       console.log("Error fetching related products:", error);
//     }
//   };

//   return (
//     <Layout>
//       <div className="row container product-details">
//         <div className="col-md-6">
//           {product?._id && (
//             <img
//               src={`/api/v1/product/product-photo/${product._id}`}
//               className="card-img-top"
//               alt={product.name}
//               height="300"
//               width="350"
//             />
//           )}
//         </div>

//         <div className="col-md-6 product-details-info">
//           <h1 className="text-center">Product Details</h1>
//           <hr />
//           <h6>Name: {product?.name}</h6>
//           <h6>Description: {product?.description}</h6>
//           <h6>
//             Price:{" "}
//             {product?.price?.toLocaleString("en-IN", {
//               style: "currency",
//               currency: "INR",
//             })}
//           </h6>
//           <h6>Category: {product?.category?.name || "Not assigned"}</h6>

//           <button className="btn btn-secondary ms-1">ADD TO CART</button>
//         </div>
//       </div>

//       <hr />

//       <div className="row container similar-products">
//         <h4>Similar Products ➡️</h4>
//         {relatedProducts.length < 1 && (
//           <p className="text-center">No Similar Products found</p>
//         )}
//         <div className="d-flex flex-wrap">
//           {relatedProducts?.map((p) => (
//             <div className="card m-2" key={p._id} style={{ width: "18rem" }}>
//               <img
//                 src={`/api/v1/product/product-photo/${p._id}`}
//                 className="card-img-top"
//                 alt={p.name}
//               />
//               <div className="card-body">
//                 <div className="card-name-price d-flex justify-content-between">
//                   <h5 className="card-title">{p.name}</h5>
//                   <h5 className="card-title card-price">
//                     {p.price.toLocaleString("en-US", {
//                       style: "currency",
//                       currency: "USD",
//                     })}
//                   </h5>
//                 </div>
//                 <p className="card-text">{p.description.substring(0, 60)}...</p>
//                 <div className="card-name-price">
//                   <button
//                     className="btn btn-info ms-1"
//                     onClick={() => navigate(`/product/${p.slug}`)}
//                   >
//                     More Details
//                   </button>
//                   <button className="btn btn-secondary ms-1">
//                     ADD TO CART
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default ProductDetails;

import React, { useState, useEffect, useRef } from "react";
import Layout from "../Components/Layout/Layout";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/Cart";
import toast from "react-hot-toast";

// Utility component for simulating reveal-on-scroll (simple visibility)
const useIntersectionObserver = (ref, options) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target); // Stop observing once visible
      }
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [ref, options]);

  return isVisible;
};

// --- Product Details Component ---

const ProductDetails = () => {
  const params = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [cart, setCart] = useCart();

  const imageRef = useRef(null);
  const relatedSectionRef = useRef(null);

  // Trigger the Reveal on Scroll effect for the Related Products section
  const relatedVisible = useIntersectionObserver(relatedSectionRef, {
    threshold: 0.1,
  });

  // --- Image Tilt Effect Logic ---
  const handleMouseMove = (e) => {
    if (!imageRef.current || window.innerWidth < 768) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } =
      imageRef.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const tiltX = (clientY - centerY) / height;
    const tiltY = (clientX - centerX) / width;
    const maxDeg = 6;
    const finalTiltX = tiltX * maxDeg * -1;
    const finalTiltY = tiltY * maxDeg;
    imageRef.current.style.transform = `perspective(1000px) rotateX(${finalTiltX}deg) rotateY(${finalTiltY}deg) scale(1.01)`;
  };

  const handleMouseLeave = () => {
    if (imageRef.current) {
      imageRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
    }
  };

  // --- Data Fetching (Same Logic) ---
  useEffect(() => {
    if (params?.slug) {
      getProduct();
    } else {
      setLoading(false);
    }
  }, [params?.slug]);

  const getProduct = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        `/api/v1/product/get-product/${params.slug}`
      );
      setProduct(data?.product);
      setLoading(false);

      if (data?.product?.category?._id) {
        getSimilarProduct(data.product._id, data.product.category._id);
      } else {
        setRelatedProducts([]);
      }
    } catch (error) {
      console.log("Error fetching product:", error);
      setLoading(false);
      setProduct(null);
    }
  };

  const getSimilarProduct = async (pid, cid) => {
    try {
      const { data } = await axios.get(
        `/api/v1/product/related-product/${pid}/${cid}`
      );
      const filteredProducts = (data?.products || []).filter(
        (p) => p._id !== pid
      );
      setRelatedProducts(filteredProducts);
    } catch (error) {
      console.log("Error fetching related products:", error);
      setRelatedProducts([]);
    }
  };

  // --- Cart Handlers ---
  const handleAddToCart = () => {
    if (!product || quantity < 1) return;

    const existingItemIndex = cart.findIndex(
      (item) => item._id === product._id
    );
    let updatedCart = [...cart];

    if (existingItemIndex > -1) {
      const updatedQuantity = updatedCart[existingItemIndex].cartQuantity
        ? updatedCart[existingItemIndex].cartQuantity + quantity
        : quantity;
      updatedCart[existingItemIndex] = {
        ...updatedCart[existingItemIndex],
        cartQuantity: updatedQuantity,
      };
      toast.success(`${product.name} quantity updated to ${updatedQuantity}!`);
    } else {
      updatedCart.push({ ...product, cartQuantity: quantity });
      toast.success(`${product.name} added to cart (x${quantity})!`);
    }

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const handleRelatedAddToCart = (p) => {
    const isItemInCart = cart.some((item) => item._id === p._id);
    if (!isItemInCart) {
      const updatedCart = [...cart, { ...p, cartQuantity: 1 }];
      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      toast.success(`${p.name} added to cart!`);
    } else {
      toast.error(`${p.name} is already in the cart.`);
    }
  };

  // --- Helper for formatting price ---
  const formatPrice = (price) => {
    return (
      price?.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
      }) || "₹0.00"
    );
  };

  // --- Quantity Handlers with Transition effect ---
  const handleQuantityChange = (type) => {
    if (type === "increment") {
      setQuantity((q) => q + 1);
    } else if (type === "decrement" && quantity > 1) {
      setQuantity((q) => q - 1);
    }
  };

  // --- Loading/Error States ---
  if (loading) {
    return (
      <Layout title="Loading...">
        <div
          className="d-flex justify-content-center align-items-center py-5"
          style={{ height: "50vh" }}
        >
          <div className="spinner-grow text-primary me-2" role="status"></div>
          <div className="spinner-grow text-secondary" role="status"></div>
          <span className="ms-3">Loading product details...</span>
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout title="Product Not Found">
        <div className="text-center py-5">
          <h2 className="text-danger">404 - Product Not Found</h2>
          <button
            className="btn btn-primary mt-3"
            onClick={() => navigate("/")}
          >
            Go to Homepage
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title={product.name || "Product Details"}>
      <style>{`
        /* --- General/Structure --- */
        .product-page-container { padding: 40px 0; background-color: #f8f9fa; }
        .details-card { background: white; border-radius: 16px; box-shadow: 0 10px 40px rgba(0,0,0,0.08); padding: 40px; }
        
        /* --- Image/Tilt Effect --- */
        .product-image-wrapper { perspective: 1000px; padding-top: 100%; position: relative; }
        .product-image-box { 
            position: absolute; top: 0; left: 0; width: 100%; height: 100%; overflow: hidden; 
            border-radius: 12px; border: 1px solid #e9ecef; transition: transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1);
        }
        .product-image-box img { width: 100%; height: 100%; object-fit: contain; padding: 15px; }
        
        /* --- Info Styling --- */
        .product-details-info h1 { font-weight: 800; color: #1a1a1a; letter-spacing: -1.5px; }
        .product-price { 
            font-size: 3rem; font-weight: 900; color: #d9534f; margin-top: 15px; margin-bottom: 20px; 
            display: inline-block; transition: all 0.3s ease-out; /* Price transition */
        }
        .price-wrapper { background-color: #ffeaea; padding: 10px 20px; border-radius: 12px; }

        /* Quantity Selector */
        .quantity-control {
            display: inline-flex;
            border: 1px solid #ced4da;
            border-radius: 8px;
            overflow: hidden;
            width: 160px;
        }
        .quantity-control button {
            background: #f1f1f1;
            border: none;
            padding: 10px 15px;
            font-size: 1.2rem;
            transition: background-color 0.2s;
        }
        .quantity-control button:hover { background: #e2e6ea; }
        .quantity-control span {
            padding: 10px 15px;
            font-size: 1.1rem;
            font-weight: 700;
            line-height: 1.5;
            flex-grow: 1;
            text-align: center;
            transition: transform 0.2s ease-out; /* Quantity value transition */
        }
        /* Style for Quantity total calculation */
        .total-price-hint {
            font-weight: 600;
            color: #007bff;
            opacity: 0.9;
            transition: opacity 0.3s ease;
        }
        .total-price-hint:hover { opacity: 1; }

        /* Tabbed Content (Using subtle fade) */
        .tab-pane-content {
            opacity: 0;
            transform: translateY(10px);
            animation: fadeInSlide 0.4s ease-out forwards;
        }
        @keyframes fadeInSlide {
            to { opacity: 1; transform: translateY(0); }
        }
        
        /* --- Reveal on Scroll Animation --- */
        .reveal-section {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .reveal-section.is-visible {
            opacity: 1;
            transform: translateY(0);
        }

        /* --- Floating CTA Bar (Always visible below the main header) --- */
        .floating-cta-bar {
            position: sticky;
            top: 0;
            z-index: 900;
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(5px);
            border-bottom: 1px solid #dee2e6;
            padding: 10px 0;
            margin-bottom: 30px;
            transform: translateY(-20px); /* Initial state off-screen */
            animation: slideDown 0.5s ease-out 0.2s forwards;
        }

        @keyframes slideDown {
            to { transform: translateY(0); }
        }

        /* --- Sticky Buy Bar (Mobile/Small Screen Only) --- */
        .sticky-buy-bar { 
            position: fixed; bottom: 0; left: 0; width: 100%; background: white; 
            box-shadow: 0 -4px 15px rgba(0,0,0,0.1); padding: 15px; z-index: 1000; 
            display: none; justify-content: space-between; align-items: center; 
        }
        @media (max-width: 768px) {
            .sticky-buy-bar { display: flex; }
            .main-actions, .quantity-actions, .floating-cta-bar { display: none !important; }
            .product-page-container { padding-bottom: 90px; }
        }
      `}</style>

      <div className="product-page-container">
        <div className="container">
          {/* --- MAIN PRODUCT DETAILS SECTION --- */}
          <div className="row g-5 details-card mb-5">
            <div className="col-md-5">
              <div
                className="product-image-wrapper"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <div ref={imageRef} className="product-image-box shadow-sm">
                  <img
                    src={`/api/v1/product/product-photo/${product._id}`}
                    alt={product.name}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://via.placeholder.com/600x600?text=Product+Image";
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="col-md-7 product-details-info">
              <span className="badge bg-secondary mb-2 fw-normal fs-6">
                Category: {product?.category?.name || "N/A"}
              </span>
              <h1 className="mb-3">{product?.name}</h1>

              <div className="d-flex align-items-baseline mb-4 price-wrapper">
                <h3 className="product-price me-3">
                  {formatPrice(product?.price)}
                </h3>
                <span
                  className={`badge fs-6 ${
                    product.quantity > 0 ? "bg-success" : "bg-danger"
                  }`}
                >
                  {product.quantity > 0 ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              <p className="lead text-muted mb-4">
                {product?.description?.substring(0, 150)}...
              </p>

              {/* FLOATING CTA BAR (REPLACED MAIN ACTIONS) */}
              {/* This bar stays stuck to the top of the viewport when scrolling */}
            </div>
          </div>
          {/* --- END MAIN PRODUCT DETAILS SECTION --- */}

          {/* --- FLOATING CTA BAR --- */}
          <div className="floating-cta-bar">
            <div className="container d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center">
                <span className="fw-bold me-3 fs-5">{product?.name}</span>
                <span className="text-danger fs-4 me-4">
                  {formatPrice(product?.price)}
                </span>
              </div>

              {/* Quantity Selector and Actions */}
              <div className="d-flex align-items-center gap-3 quantity-actions">
                <div className="quantity-control">
                  <button onClick={() => handleQuantityChange("decrement")}>
                    –
                  </button>
                  <span key={quantity}>{quantity}</span>{" "}
                  {/* Key change forces element re-render/transition */}
                  <button onClick={() => handleQuantityChange("increment")}>
                    +
                  </button>
                </div>

                <button
                  className="btn btn-primary btn-lg"
                  onClick={handleAddToCart}
                  disabled={product.quantity === 0}
                >
                  <i className="bi bi-bag-check-fill me-2"></i> Add to Cart
                </button>
                <span className="total-price-hint ms-2">
                  {formatPrice(product?.price * quantity)} Total
                </span>
              </div>
            </div>
          </div>
          {/* --- END FLOATING CTA BAR --- */}

          {/* --- TABBED CONTENT SECTION --- */}
          <div className="row mb-5">
            <div className="col-12">
              <ul className="nav nav-tabs" role="tablist">
                <li className="nav-item" role="presentation">
                  <button
                    className={`nav-link ${
                      activeTab === "description" ? "active" : ""
                    }`}
                    onClick={() => setActiveTab("description")}
                  >
                    Product Description
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className={`nav-link ${
                      activeTab === "specs" ? "active" : ""
                    }`}
                    onClick={() => setActiveTab("specs")}
                  >
                    Specifications
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className={`nav-link ${
                      activeTab === "reviews" ? "active" : ""
                    }`}
                    onClick={() => setActiveTab("reviews")}
                  >
                    Reviews (0)
                  </button>
                </li>
              </ul>

              <div className="tab-content border-start border-end border-bottom p-4 bg-white rounded-bottom">
                {activeTab === "description" && (
                  <div className="tab-pane-content">
                    <h4 className="text-primary mb-3">Full Details</h4>
                    <p style={{ whiteSpace: "pre-wrap" }}>
                      {product?.description ||
                        "No detailed description has been provided for this product."}
                    </p>
                  </div>
                )}

                {activeTab === "specs" && (
                  <div className="tab-pane-content">
                    <table className="table spec-table table-borderless">
                      <tbody>
                        <tr>
                          <th>Product Name</th>
                          <td>{product?.name}</td>
                        </tr>
                        <tr>
                          <th>Category</th>
                          <td>{product?.category?.name || "N/A"}</td>
                        </tr>
                        <tr>
                          <th>Price (INR)</th>
                          <td>{formatPrice(product?.price)}</td>
                        </tr>
                        <tr>
                          <th>Stock Quantity</th>
                          <td>{product?.quantity} units</td>
                        </tr>
                        <tr>
                          <th>Availability</th>
                          <td>
                            {product.quantity > 0
                              ? "Ready to Ship"
                              : "Pre-order Only"}
                          </td>
                        </tr>
                        <tr>
                          <th>Shipping</th>
                          <td>Free Standard Shipping</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}

                {activeTab === "reviews" && (
                  <div className="text-center py-4 tab-pane-content">
                    <p className="text-muted">
                      No customer reviews yet. Be the first!
                    </p>
                    <button className="btn btn-outline-primary btn-sm">
                      Write a Review
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
          {/* --- END TABBED CONTENT SECTION --- */}

          {/* --- SIMILAR PRODUCTS SECTION (Reveal on Scroll) --- */}
          <div
            ref={relatedSectionRef}
            className={`reveal-section ${relatedVisible ? "is-visible" : ""}`}
          >
            <h2 className="display-6 similar-products-header">
              <i className="bi bi-stars me-2 text-warning"></i>
              Related Products
            </h2>

            {relatedProducts.length === 0 ? (
              <div className="alert alert-info text-center">
                <i className="bi bi-info-circle me-2"></i> No similar products
                found in the category **{product?.category?.name || "N/A"}**.
              </div>
            ) : (
              <div className="related-card-strip">
                {relatedProducts.map((p) => (
                  <div className="card related-card shadow-sm" key={p._id}>
                    <img
                      src={`/api/v1/product/product-photo/${p._id}`}
                      className="card-img-top p-3"
                      alt={p.name}
                      style={{ height: "200px", objectFit: "contain" }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                          "https://via.placeholder.com/280?text=Related";
                      }}
                    />
                    <div className="card-body d-flex flex-column">
                      <h6 className="card-title text-truncate mb-1">
                        {p.name}
                      </h6>
                      <p className="text-muted small mb-2">
                        {p.description.substring(0, 40)}...
                      </p>
                      <span className="fw-bold text-danger mb-3 mt-auto">
                        {formatPrice(p.price)}
                      </span>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-outline-primary btn-sm flex-grow-1"
                          onClick={() => navigate(`/product/${p.slug}`)}
                        >
                          Details
                        </button>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => handleRelatedAddToCart(p)}
                        >
                          <i className="bi bi-cart-plus"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* --- STICKY BUY BAR (Mobile/Small Screen Only) --- */}
      <div className="sticky-buy-bar">
        <div>
          <div className="text-muted small">Total Price</div>
          <div className="fw-bold fs-5 text-danger">
            {formatPrice(product?.price * quantity)}
          </div>
        </div>
        <button
          className="btn btn-primary btn-lg"
          onClick={handleAddToCart}
          disabled={product.quantity === 0}
        >
          <i className="bi bi-bag-fill me-2"></i> Add to Cart
        </button>
      </div>
    </Layout>
  );
};

export default ProductDetails;