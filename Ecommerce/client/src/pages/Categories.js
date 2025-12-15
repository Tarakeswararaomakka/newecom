// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import useCategory from "../hooks/useCategory";
// import Layout from "../Components/Layout/Layout";
// const Categories = () => {
//   const categories = useCategory();
//   return (
//     <Layout title={"All Categories"}>
//       <h2 className="col-red">All Categories</h2>

//       <div className="container" style={{ marginTop: "100px" }}>
//         <div className="row container">
//           {categories.map((c) => (
//             <div className="col-md-4 mt-5 mb-3 gx-3 gy-3" key={c._id}>
//               <div className="card">
//                 <Link to={`/category/${c.slug}`} className="btn cat-btn">
//                   {c.name}
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default Categories;
import React from "react";
import { Link } from "react-router-dom";
import useCategory from "../hooks/useCategory";
import Layout from "../Components/Layout/Layout";

// --- Helper Data for Consistent Colors and Images ---
const categoryVisuals = [
  {
    name: "Electronics",
    color: "#007bff",
    img: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=250&fit=crop&q=80",
  },
  {
    name: "Fashion MEN",
    color: "#e91e63",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi67JR8RI-OV74pigVgx6-ZevruVxceQ2IBhZAIQCRTg&s",
  },
  {
    name: "Fashion Women",
    color: "#ff9800",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCePIq3PDJqWjXPaCr3yIEpWxMKx6cLmv09g&s",
  },
  {
    name: "Electronics and gadgets",
    color: "#353e35ff",
    img: "https://img.freepik.com/premium-photo/high-angle-view-digital-camera-table_1048944-23315823.jpg?semt=ais_hybrid&w=740&q=80",
  },
  {
    name: "Home & Kitchen",
    color: "#17a2b8",
    img: "https://media.istockphoto.com/id/1282540041/photo/eco-shopping-paper-bag-with-fresh-vegetables-and-baguette-on-table-in-kitchen.jpg?s=612x612&w=0&k=20&c=0LiQuMfZfobl4gnWnK5oFSPw9UqZGnC7fEPV9KZNFH8=",
  },
  {
    name: "Beauty & Personal Care",
    color: "#6610f2",
    img: "https://5.imimg.com/data5/SELLER/Default/2022/8/XN/NF/SB/157564005/beauty-personal-care.jpg",
  },
  {
    name: "Groceries",
    color: "#dc3545",
    img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=250&fit=crop&q=80",
  },
  {
    name: "Automotive",
    color: "#343a40",
    img: "https://images.unsplash.com/photo-1583121274602-3c224e754273?w=400&h=250&fit=crop&q=80",
  },
];

const Categories = () => {
  const categories = useCategory();

  const getVisuals = (index) => {
    // Fallback or cycle through visuals if the categories array is longer than the visuals array
    return categoryVisuals[index % categoryVisuals.length];
  };

  return (
    <Layout title={"All Categories - Image & Effect UI"}>
      {/* Custom CSS for Image Card and Hover Effect */}
      <style>{`
                .image-effect-section {
                    padding: 60px 0;
                    background-color: #f7f9fc; 
                }
                .image-effect-title {
                    color: #343a40; 
                    font-weight: 700;
                    margin-bottom: 4rem;
                }
                .category-card-image {
                    height: 100%;
                    border: none;
                    border-radius: 12px;
                    overflow: hidden;
                    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
                    transition: box-shadow 0.3s ease;
                    background: #fff;
                    position: relative;
                }
                .category-card-image:hover {
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
                }
                .image-container {
                    padding-top: 66.66%; /* 3:2 Aspect Ratio (2/3 * 100) */
                    position: relative;
                    overflow: hidden;
                }
                .category-image-visual {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 0.4s ease; /* Zoom-in Effect */
                }
                .category-card-image:hover .category-image-visual {
                    transform: scale(1.08); 
                }
                
                /* Link/Text Overlay Styling */
                .category-link-image {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    padding: 20px 15px;
                    text-align: center;
                    font-size: 1.25rem;
                    font-weight: 700;
                    color: white;
                    text-decoration: none;
                    background-color: var(--card-color); /* Initial Color */
                    transition: transform 0.4s ease-out, background-color 0.3s ease;
                    transform: translateY(100%); /* Start hidden below the card */
                    z-index: 10;
                }
                .category-card-image:hover .category-link-image {
                    transform: translateY(0); /* Swoop up on hover */
                }

                /* Dark Overlay for Readability */
                .image-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: linear-gradient(to top, rgba(0,0,0,0.4), rgba(0,0,0,0));
                    transition: background 0.4s ease;
                }
            `}</style>

      <div className="image-effect-section">
        <div className="container">
          <div className="text-center">
            <h2 className="image-effect-title">
              🖼️ Discover Categories by Image
            </h2>
            <p className="text-muted mb-5">
              Click to explore curated products in each collection.
            </p>
          </div>

          <div className="row g-4 justify-content-center">
            {categories.map((c, index) => {
              const visuals = getVisuals(index);

              return (
                <div className="col-lg-3 col-md-4 col-sm-6" key={c._id}>
                  <div
                    className="category-card-image"
                    // Set a custom CSS variable for dynamic background color
                    style={{ "--card-color": visuals.color }}
                  >
                    <div className="image-container">
                      {/* Category Image */}
                      <img
                        src={visuals.img}
                        alt={c.name}
                        className="category-image-visual"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src =
                            "https://via.placeholder.com/400x266?text=Category";
                        }} // Fallback
                      />
                      {/* Subtle Dark Overlay */}
                      <div className="image-overlay"></div>
                    </div>

                    {/* Link/Button Swoop-Up Effect */}
                    <Link
                      to={`/category/${c.slug}`}
                      className="category-link-image"
                    >
                      {c.name}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {categories.length === 0 && (
            <div className="text-center py-5">
              <h4 className="text-muted">No categories available yet.</h4>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Categories;