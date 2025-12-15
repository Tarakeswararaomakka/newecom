// import React from "react";
// import Layout from "../Components/Layout/Layout";
// import { useSearch } from "../context/Search";
// const Search = () => {
//   const [values, setValues] = useSearch();
//   return (
//     <Layout title={"Search results"}>
//       <div className="container">
//         <div className="text-center">
//           <h1>Search Resuts</h1>
//           <h6>
//             {values?.results.length < 1
//               ? "No Products Found"
//               : `Found ${values?.results.length}`}
//           </h6>
//           <div className="d-flex flex-wrap mt-4">
//             {values?.results.map((p) => (
//               <div className="card m-2" style={{ width: "18rem" }}>
//                 <img
//                   src={`/api/v1/product/product-photo/${p._id}`}
//                   className="card-img-top"
//                   alt={p.name}
//                 />
//                 <div className="card-body">
//                   <h5 className="card-title">{p.name}</h5>
//                   <p className="card-text">
//                     {p.description.substring(0, 30)}...
//                   </p>
//                   <p className="card-text"> $ {p.price}</p>
//                   <button class="btn btn-primary ms-1">More Details</button>
//                   <button class="btn btn-secondary ms-1">ADD TO CART</button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default Search;

// import React from "react";
// import Layout from "../Components/Layout/Layout";
// import { useSearch } from "../context/Search";
// import { useNavigate } from "react-router-dom";

// const Search = () => {
//   const [values] = useSearch();
//   const navigate = useNavigate();

//   return (
//     <Layout title="Search Results">
//       <div className="container mt-4">
//         <h3>
//           Search Results for: <strong>{values.keyword}</strong>
//         </h3>

//         {values.results.length === 0 ? (
//           <h4 className="mt-4">No products found</h4>
//         ) : (
//           <div className="d-flex flex-wrap mt-4">
//             {values.results.map((p) => (
//               <div className="card m-2" style={{ width: "18rem" }} key={p._id}>
//                 <img
//                   src={`/api/v1/product/product-photo/${p._id}`}
//                   className="card-img-top"
//                   alt={p.name}
//                   style={{ height: "200px", objectFit: "cover" }}
//                 />
//                 <div className="card-body">
//                   <h5>{p.name}</h5>
//                   <p>{p.description.slice(0, 60)}...</p>
//                   <p className="fw-bold">₹{p.price}</p>

//                   <button
//                     className="btn btn-primary"
//                     onClick={() => navigate(`/product/${p.slug}`)}
//                   >
//                     View Details
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </Layout>
//   );
// };

// export default Search;
import React, { useState, useEffect, useRef } from "react";
import Layout from "../Components/Layout/Layout";
import { useSearch } from "../context/Search";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/Cart"; // Assuming you want to add cart functionality
import toast from "react-hot-toast";

// Simple utility hook for Staggered Fade-In on Mount
const useStaggeredFadeIn = (count) => {
  const [visibleItems, setVisibleItems] = useState(0);

  useEffect(() => {
    if (count > 0) {
      let timer = setTimeout(() => {
        setVisibleItems(count);
      }, 50); // Small initial delay

      // Clean up previous timers and set new staggered timers
      const timers = [];
      for (let i = 0; i < count; i++) {
        const t = setTimeout(() => {
          setVisibleItems((prev) => Math.max(prev, i + 1));
        }, 50 * (i + 1)); // Staggered delay
        timers.push(t);
      }

      return () => {
        clearTimeout(timer);
        timers.forEach(clearTimeout);
      };
    } else {
      setVisibleItems(0);
    }
  }, [count]);

  return visibleItems;
};

const Search = () => {
  const [values] = useSearch();
  const navigate = useNavigate();
  const [cart, setCart] = useCart(); // Initialize cart context
  const resultsCount = values.results.length;

  // Use the staggered effect for professional animation
  const visibleItems = useStaggeredFadeIn(resultsCount);

  // Helper for price formatting
  const formatPrice = (price) => {
    return (
      price?.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
      }) || "₹0.00"
    );
  };

  // Add to Cart Handler (for better UX)
  const handleAddToCart = (p) => {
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

  return (
    <Layout title={`Search Results for ${values.keyword}`}>
      <style>{`
        /* --- General Search Page Styling --- */
        .search-page-container {
            padding: 40px 20px;
            background-color: #f8f9fa;
            min-height: 70vh;
        }
        .search-header {
            font-weight: 700;
            color: #343a40;
            margin-bottom: 30px;
            border-bottom: 2px solid #007bff;
            padding-bottom: 10px;
            animation: slideIn 0.5s ease-out;
        }
        @keyframes slideIn {
            from { transform: translateY(-10px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }

        /* --- Product Card Styling --- */
        .product-card {
            border: none;
            border-radius: 12px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
            transition: all 0.3s ease;
            overflow: hidden;
            height: 100%; /* Ensure uniform height in the grid */
        }
        .product-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
        }
        .card-img-top {
            height: 220px;
            object-fit: cover;
            transition: transform 0.3s ease;
        }
        .product-card:hover .card-img-top {
            transform: scale(1.05);
        }
        .card-body {
            padding: 20px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }
        .card-title {
            font-size: 1.15rem;
            font-weight: 600;
            margin-bottom: 8px;
        }
        .card-text {
            color: #6c757d;
            font-size: 0.9rem;
            margin-bottom: 15px;
        }
        .card-price {
            font-size: 1.3rem;
            font-weight: 700;
            color: #d9534f;
            margin-bottom: 15px;
        }

        /* --- Staggered Fade-In Animation --- */
        .animated-card {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.5s ease-out, transform 0.5s ease-out;
        }
        .animated-card.is-visible {
            opacity: 1;
            transform: translateY(0);
        }
      `}</style>

      <div className="container search-page-container">
        <h2 className="search-header">
          <i className="bi bi-search me-2 text-primary"></i>
          Search Results: **{values.keyword}**
        </h2>

        <h4 className="mb-4 text-muted">
          {resultsCount === 0
            ? "No matching products found. Try a different term."
            : `Found ${resultsCount} Results`}
        </h4>

        {resultsCount > 0 && (
          <div className="row g-4">
            {values.results.map((p, index) => (
              <div
                className={`col-lg-3 col-md-4 col-sm-6 animated-card ${
                  index < visibleItems ? "is-visible" : ""
                }`}
                key={p._id}
              >
                <div className="card product-card h-100">
                  <img
                    src={`/api/v1/product/product-photo/${p._id}`}
                    className="card-img-top"
                    alt={p.name}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://via.placeholder.com/400x220?text=Product+Image";
                    }}
                  />
                  <div className="card-body">
                    <div>
                      <h5 className="card-title text-truncate">{p.name}</h5>
                      <p className="card-text">
                        {p.description.slice(0, 50)}...
                      </p>
                      <p className="card-price">{formatPrice(p.price)}</p>
                    </div>

                    <div className="d-flex gap-2 mt-auto">
                      <button
                        className="btn btn-primary btn-sm flex-grow-1"
                        onClick={() => navigate(`/product/${p.slug}`)}
                      >
                        <i className="bi bi-eye me-1"></i> View Details
                      </button>
                      <button
                        className="btn btn-outline-success btn-sm"
                        onClick={() => handleAddToCart(p)}
                        title="Add to Cart"
                      >
                        <i className="bi bi-cart-plus"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Search;