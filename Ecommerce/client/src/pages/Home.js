

// // // // // // // import React, { useEffect, useState } from "react";
// // // // // // // import Layout from "../Components/Layout/Layout";
// // // // // // // import axios from "axios";
// // // // // // // import { useNavigate } from "react-router-dom";
// // // // // // // import { Prices } from "../Components/Layout/Prices";

// // // // // // // const Home = () => {
// // // // // // //   const navigate = useNavigate();

// // // // // // //   const [products, setProducts] = useState([]);
// // // // // // //   const [categories, setCategories] = useState([]);
// // // // // // //   const [checked, setChecked] = useState([]);
// // // // // // //   const [radio, setRadio] = useState([]);
// // // // // // //   const [loading, setLoading] = useState(false);

// // // // // // //   // Fetch Categories
// // // // // // //   const getAllCategories = async () => {
// // // // // // //     try {
// // // // // // //       const { data } = await axios.get("/api/v1/category/get-category");
// // // // // // //       if (data?.success) setCategories(data.categories);
// // // // // // //     } catch (error) {
// // // // // // //       console.log("Category Error:", error);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   // Fetch all Products
// // // // // // //   const getAllProducts = async () => {
// // // // // // //     try {
// // // // // // //       setLoading(true);
// // // // // // //       const { data } = await axios.get("/api/v1/product/get-product");
// // // // // // //       setProducts(data.products || []);
// // // // // // //       setLoading(false);
// // // // // // //     } catch (error) {
// // // // // // //       console.log("Product Error:", error);
// // // // // // //       setLoading(false);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   // Handle category filter
// // // // // // //   const handleFilter = (checkedValue, id) => {
// // // // // // //     let updated = [...checked];
// // // // // // //     if (checkedValue) updated.push(id);
// // // // // // //     else updated = updated.filter((c) => c !== id);
// // // // // // //     setChecked(updated);
// // // // // // //   };

// // // // // // //   // Fetch Filtered Products
// // // // // // //   const filterProducts = async () => {
// // // // // // //     try {
// // // // // // //       setLoading(true);
// // // // // // //       const { data } = await axios.post("/api/v1/product/product-filters", {
// // // // // // //         checked,
// // // // // // //         radio,
// // // // // // //       });
// // // // // // //       setProducts(data.products || []);
// // // // // // //       setLoading(false);
// // // // // // //     } catch (error) {
// // // // // // //       console.log("Filter Error:", error);
// // // // // // //       setLoading(false);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   // Watch filter changes
// // // // // // //   useEffect(() => {
// // // // // // //     if (checked.length === 0 && radio.length === 0) {
// // // // // // //       getAllProducts();
// // // // // // //     } else {
// // // // // // //       filterProducts();
// // // // // // //     }
// // // // // // //   }, [checked, radio]);

// // // // // // //   // Initial Load
// // // // // // //   useEffect(() => {
// // // // // // //     getAllCategories();
// // // // // // //     getAllProducts();
// // // // // // //   }, []);

// // // // // // //   return (
// // // // // // //     <Layout title="All Products - Best Offers">
// // // // // // //       <div className="container mt-4">
// // // // // // //         <div className="row">
// // // // // // //           {/* FILTER PANEL */}
// // // // // // //           <div className="col-md-3">
// // // // // // //             <h4 className="text-center mb-3">Filter by Category</h4>
// // // // // // //             {categories.map((c) => (
// // // // // // //               <div key={c._id} className="form-check mb-2">
// // // // // // //                 <input
// // // // // // //                   type="checkbox"
// // // // // // //                   className="form-check-input"
// // // // // // //                   onChange={(e) => handleFilter(e.target.checked, c._id)}
// // // // // // //                 />
// // // // // // //                 <label className="form-check-label">{c.name}</label>
// // // // // // //               </div>
// // // // // // //             ))}

// // // // // // //             <h4 className="text-center mt-4 mb-3">Filter by Price</h4>
// // // // // // //             {Prices.map((p) => (
// // // // // // //               <div key={p._id} className="form-check mb-2">
// // // // // // //                 <input
// // // // // // //                   type="radio"
// // // // // // //                   name="price"
// // // // // // //                   className="form-check-input"
// // // // // // //                   onChange={() => setRadio(p.array)}
// // // // // // //                 />
// // // // // // //                 <label className="form-check-label">{p.name}</label>
// // // // // // //               </div>
// // // // // // //             ))}
// // // // // // //           </div>

// // // // // // //           {/* PRODUCTS GRID */}
// // // // // // //           <div className="col-md-9">
// // // // // // //             <h1 className="text-center mb-4">All Products</h1>

// // // // // // //             {loading ? (
// // // // // // //               <h3 className="text-center">Loading products...</h3>
// // // // // // //             ) : (
// // // // // // //               <div className="d-flex flex-wrap">
// // // // // // //                 {products.map((p) => (
// // // // // // //                   <div
// // // // // // //                     className="card m-2"
// // // // // // //                     style={{ width: "18rem" }}
// // // // // // //                     key={p._id}
// // // // // // //                   >
// // // // // // //                     <img
// // // // // // //                       src={`/api/v1/product/product-photo/${p._id}`}
// // // // // // //                       className="card-img-top"
// // // // // // //                       alt={p.name}
// // // // // // //                       style={{ height: "200px", objectFit: "cover" }}
// // // // // // //                     />

// // // // // // //                     <div className="card-body">
// // // // // // //                       <h5 className="card-title">{p.name}</h5>
// // // // // // //                       <p className="card-text">
// // // // // // //                         {p.description?.substring(0, 60)}...
// // // // // // //                       </p>
// // // // // // //                       <p className="fw-bold">
// // // // // // //                         ₹{p.price.toLocaleString("en-IN")}
// // // // // // //                       </p>

// // // // // // //                       <button
// // // // // // //                         className="btn btn-primary me-2"
// // // // // // //                         onClick={() => navigate(`/product/${p.slug}`)}
// // // // // // //                       >
// // // // // // //                         More Details
// // // // // // //                       </button>
// // // // // // //                     </div>
// // // // // // //                   </div>
// // // // // // //                 ))}
// // // // // // //               </div>
// // // // // // //             )}

// // // // // // //             {products.length === 0 && !loading && (
// // // // // // //               <h4 className="text-center mt-4">No Products Found</h4>
// // // // // // //             )}
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     </Layout>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default Home;

// // // // // // import React, { useEffect, useState } from "react";
// // // // // // import Layout from "../Components/Layout/Layout";
// // // // // // import axios from "axios";
// // // // // // import { useNavigate } from "react-router-dom";
// // // // // // import { Prices } from "../Components/Layout/Prices";
// // // // // // import { useCart } from "../context/Cart";
// // // // // // import toast from "react-hot-toast";

// // // // // // const Home = () => {
// // // // // //   const navigate = useNavigate();

// // // // // //   const [products, setProducts] = useState([]);
// // // // // //   const [categories, setCategories] = useState([]);
// // // // // //   const [cart,setCart] = useCart()
// // // // // //   const [checked, setChecked] = useState([]);
// // // // // //   const [radio, setRadio] = useState([]);
// // // // // //   const [loading, setLoading] = useState(false);

// // // // // //   // Fetch Categories
// // // // // //   const getAllCategories = async () => {
// // // // // //     try {
// // // // // //     const { data } = await axios.get("/api/v1/category/get-category");
// // // // // //     if (data?.success) setCategories(data.categories); 
// // // // // //     } catch (error) {
// // // // // //       console.log("Category Error:", error);
// // // // // //     }
// // // // // //   };

// // // // // //   // Fetch all Products
// // // // // //   const getAllProducts = async () => {
// // // // // //     try {
// // // // // //       setLoading(true);
// // // // // //       const { data } = await axios.get("/api/v1/product/get-product");
// // // // // //       setProducts(data.products);
// // // // // //       setLoading(false);
// // // // // //     } catch (error) {
// // // // // //       console.log("Product Error:", error);
// // // // // //       setLoading(false);
// // // // // //     }
// // // // // //   };

// // // // // //   // Handle checkbox filter
// // // // // //   const handleFilter = (checkedValue, id) => {
// // // // // //     let all = [...checked];
// // // // // //     if (checkedValue) all.push(id);
// // // // // //     else all = all.filter((c) => c !== id);
// // // // // //     setChecked(all);
// // // // // //   };

// // // // // //   // Fetch Filtered Products
// // // // // //   const filterProducts = async () => {
// // // // // //     try {
// // // // // //       setLoading(true);
// // // // // //       const { data } = await axios.post("/api/v1/product/product-filters", {
// // // // // //         checked,
// // // // // //         radio,
// // // // // //       });
// // // // // //       setProducts(data?.products);
// // // // // //       setLoading(false);
// // // // // //     } catch (error) {
// // // // // //       console.log("Filter Error:", error);
// // // // // //       setLoading(false);
// // // // // //     }
// // // // // //   };

// // // // // //   // Reset Filters
// // // // // //   const resetFilters = () => {
// // // // // //     setChecked([]);
// // // // // //     setRadio([]);
// // // // // //     getAllProducts();
// // // // // //   };

// // // // // //   // Watch Filter Change
// // // // // //   useEffect(() => {
// // // // // //     if (!checked.length && !radio.length) {
// // // // // //       getAllProducts();
// // // // // //     } else {
// // // // // //       filterProducts();
// // // // // //     }
// // // // // //   }, [checked, radio]);

// // // // // //   useEffect(() => {
// // // // // //     getAllCategories();
// // // // // //     getAllProducts();
// // // // // //   }, []);

// // // // // //   return (
// // // // // //     <Layout title="All Products - Best Offers">
// // // // // //       <div className="container mt-4">
// // // // // //         <div className="row">
// // // // // //           {/* FILTER PANEL */}
// // // // // //           <div className="col-md-3">
// // // // // //             <h4 className="text-center mb-3">Filter by Category</h4>

// // // // // //             {categories.map((c) => (
// // // // // //               <div key={c._id} className="form-check mb-2">
// // // // // //                 <input
// // // // // //                   type="checkbox"
// // // // // //                   className="form-check-input"
// // // // // //                   checked={checked.includes(c._id)}
// // // // // //                   onChange={(e) => handleFilter(e.target.checked, c._id)}
// // // // // //                 />
// // // // // //                 <label className="form-check-label">{c.name}</label>
// // // // // //               </div>
// // // // // //             ))}

// // // // // //             <h4 className="text-center mt-4 mb-3">Filter by Price</h4>
// // // // // //             {Prices.map((p) => (
// // // // // //               <div key={p._id} className="form-check mb-2">
// // // // // //                 <input
// // // // // //                   type="radio"
// // // // // //                   name="price"
// // // // // //                   className="form-check-input"
// // // // // //                   checked={radio[0] === p.array[0] && radio[1] === p.array[1]}
// // // // // //                   onChange={() => setRadio(p.array)}
// // // // // //                 />
// // // // // //                 <label className="form-check-label">{p.name}</label>
// // // // // //               </div>
// // // // // //             ))}

// // // // // //             {/* RESET FILTER BUTTON */}
// // // // // //             <button
// // // // // //               className="btn btn-warning btn-sm mt-3 w-100"
// // // // // //               onClick={resetFilters}
// // // // // //             >
// // // // // //               Reset Filters
// // // // // //             </button>
// // // // // //           </div>

// // // // // //           {/* PRODUCTS GRID */}
// // // // // //           <div className="col-md-9">
// // // // // //             <h1 className="text-center mb-4">All Products</h1>

// // // // // //             {loading ? (
// // // // // //               <h3 className="text-center">Loading products...</h3>
// // // // // //             ) : (
// // // // // //               <div className="d-flex flex-wrap">
// // // // // //                 {products.map((p) => (
// // // // // //                   <div
// // // // // //                     className="card m-2"
// // // // // //                     style={{ width: "18rem" }}
// // // // // //                     key={p._id}
// // // // // //                   >
// // // // // //                     <img
// // // // // //                       src={`/api/v1/product/product-photo/${p._id}`}
// // // // // //                       className="card-img-top"
// // // // // //                       alt={p.name}
// // // // // //                       style={{ height: "200px", objectFit: "cover" }}
// // // // // //                     />

// // // // // //                     <div className="card-body">
// // // // // //                       <h5 className="card-title">{p.name}</h5>
// // // // // //                       <p className="card-text">
// // // // // //                         {p.description?.substring(0, 60)}...
// // // // // //                       </p>
// // // // // //                       <p className="fw-bold">
// // // // // //                         ₹{p.price.toLocaleString("en-IN")}
// // // // // //                       </p>

// // // // // //                       <button
// // // // // //                         className="btn btn-primary ms-1" 
// // // // // //                         onClick={() => navigate(`/product/${p.slug}`)}
// // // // // //                       >
// // // // // //                         More Details
// // // // // //                       </button>
// // // // // //                       <button
// // // // // //                         className="btn btn-secondary ms-1"
// // // // // //                         onClick={() =>{
// // // // // //                           setCart([...cart,p]);
// // // // // //                           localStorage.setItem('cart',JSON.stringify([...cart,p]))
// // // // // //                           toast.success("Item Added to cart");
// // // // // //                           //  navigate(`/product/${p.slug}`)
// // // // // //                           }}
// // // // // //                       >
// // // // // //                       Add CART
// // // // // //                       </button>
// // // // // //                     </div>
// // // // // //                   </div>
// // // // // //                 ))}
// // // // // //               </div>
// // // // // //             )}

// // // // // //             {!loading && products.length === 0 && (
// // // // // //               <h4 className="text-center mt-4">No Products Found</h4>
// // // // // //             )}
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </Layout>
// // // // // //   );
// // // // // // };

// // // // // // export default Home;


// // // // // client/src/pages/Home.jsx (Enhanced & Fully Responsive)
// // // // import React, { useEffect, useState } from "react";
// // // // import Layout from "../Components/Layout/Layout";
// // // // import axios from "axios";
// // // // import { useNavigate } from "react-router-dom";
// // // // import { Prices } from "../Components/Layout/Prices";
// // // // import { useCart } from "../context/Cart";
// // // // import toast from "react-hot-toast";

// // // // // 1. ENHANCED HERO CAROUSEL COMPONENT
// // // // const HeroCarousel = () => {
// // // //     const [currentSlide, setCurrentSlide] = useState(0);

// // // //     const slides = [
// // // //         {
// // // //             img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=500&fit=crop",
// // // //             title: "Summer Sale",
// // // //             subtitle: "Up to 50% Off",
// // // //             cta: "Shop Now"
// // // //         },
// // // //         {
// // // //             img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=500&fit:crop",
// // // //             title: "New Arrivals",
// // // //             subtitle: "Trending Products",
// // // //             cta: "Explore"
// // // //         },
// // // //         {
// // // //             img: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=1200&h=500&fit:crop",
// // // //             title: "Electronics",
// // // //             subtitle: "Latest Technology",
// // // //             cta: "Discover"
// // // //         }
// // // //     ];

// // // //     useEffect(() => {
// // // //         const timer = setInterval(() => {
// // // //             setCurrentSlide((prev) => (prev + 1) % slides.length);
// // // //         }, 5000);
// // // //         return () => clearInterval(timer);
// // // //     }, []);

// // // //     return (
// // // //         <div className="hero-carousel position-relative" style={{ height: "clamp(300px, 50vh, 500px)", overflow: "hidden" }}>
// // // //             {slides.map((slide, idx) => (
// // // //                 <div
// // // //                     key={idx}
// // // //                     className="position-absolute w-100 h-100 transition-all"
// // // //                     style={{
// // // //                         opacity: currentSlide === idx ? 1 : 0,
// // // //                         transition: "opacity 0.8s ease-in-out",
// // // //                         pointerEvents: currentSlide === idx ? "auto" : "none"
// // // //                     }}
// // // //                 >
// // // //                     <img
// // // //                         src={slide.img}
// // // //                         alt={slide.title}
// // // //                         className="w-100 h-100"
// // // //                         style={{ objectFit: "cover", filter: "brightness(0.7)" }}
// // // //                     />
// // // //                     <div className="position-absolute top-50 start-50 translate-middle text-center text-white px-3" style={{ zIndex: 2 }}>
// // // //                         <h1 className="display-3 display-md-2 fw-bold mb-3 animate-fade-in">{slide.title}</h1>
// // // //                         <p className="fs-4 fs-md-3 mb-4">{slide.subtitle}</p>
// // // //                         <button className="btn btn-light btn-lg px-5 py-3 shadow-lg">{slide.cta}</button>
// // // //                     </div>
// // // //                 </div>
// // // //             ))}

// // // //             {/* Navigation Dots */}
// // // //             <div className="position-absolute bottom-0 start-50 translate-middle-x mb-3 d-flex gap-2" style={{ zIndex: 3 }}>
// // // //                 {slides.map((_, idx) => (
// // // //                     <button
// // // //                         key={idx}
// // // //                         onClick={() => setCurrentSlide(idx)}
// // // //                         className="rounded-circle border-0"
// // // //                         style={{
// // // //                             width: 12,
// // // //                             height: 12,
// // // //                             backgroundColor: currentSlide === idx ? "white" : "rgba(255,255,255,0.5)",
// // // //                             cursor: "pointer",
// // // //                             transition: "all 0.3s"
// // // //                         }}
// // // //                         aria-label={`Go to slide ${idx + 1}`}
// // // //                     />
// // // //                 ))}
// // // //             </div>
// // // //         </div>
// // // //     );
// // // // };

// // // // // 2. ENHANCED CATEGORY STRIP COMPONENT
// // // // const CategoryStrip = ({ categories, onCategoryClick, currentCheckedCategories }) => {
// // // //     const navigate = useNavigate();
    
// // // //     // Fallback/Styling data for categories
// // // //     const dummyCategories = [
// // // //         { _id: "dummy1", name: "Mobiles", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=100&h=100&fit:crop", color: "#4A90E2" },
// // // //         { _id: "dummy2", name: "Fashion", img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=100&h=100&fit:crop", color: "#E91E63" },
// // // //         { _id: "dummy3", name: "Electronics", img: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=100&h=100&fit:crop", color: "#9C27B0" },
// // // //         { _id: "dummy4", name: "Home", img: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=100&h=100&fit:crop", color: "#FF9800" },
// // // //         { _id: "dummy5", name: "Beauty", img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=100&h=100&fit:crop", color: "#E91E63" },
// // // //         { _id: "dummy6", name: "Grocery", img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=100&h=100&fit:crop", color: "#4CAF50" },
// // // //         { _id: "dummy7", name: "Toys", img: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=100&h=100&fit:crop", color: "#FF5722" },
// // // //         { _id: "dummy8", name: "Sports", img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=100&h=100&fit:crop", color: "#00BCD4" }
// // // //     ];

// // // //     // Merge actual categories with dummy data for images/colors (if needed)
// // // //     // The main logic uses the actual categories if available
// // // //     const items = categories && categories.length > 0
// // // //         ? categories.map((c, i) => ({
// // // //             ...c,
// // // //             img: c.image || dummyCategories[i % dummyCategories.length].img, // Use dummy image if category lacks one
// // // //             color: c.color || dummyCategories[i % dummyCategories.length].color, // Use dummy color if category lacks one
// // // //           }))
// // // //         : dummyCategories; // Fallback to dummy data if no categories loaded

// // // //     const handleItemClick = (categoryId) => {
// // // //         // Toggle the filter state when an item is clicked
// // // //         onCategoryClick(categoryId);
// // // //         toast.success("Filter Updated");
// // // //     };


// // // //     return (
// // // //         <div className="category-strip-section py-4">
// // // //             <div className="d-flex justify-content-between align-items-center mb-4 px-2">
// // // //                 <h3 className="fw-bold mb-0">Shop by Category</h3>
// // // //                 <button className="btn btn-sm btn-outline-primary d-none d-md-inline-block" onClick={() => navigate('/categories')}>View All</button>
// // // //             </div>

// // // //             <div className="category-scroll-container pb-3" style={{
// // // //                 display: "flex",
// // // //                 overflowX: "auto",
// // // //                 gap: "1.5rem", // Increased gap for better spacing
// // // //                 scrollSnapType: "x mandatory",
// // // //                 WebkitOverflowScrolling: "touch",
// // // //                 scrollbarWidth: "none",
// // // //                 msOverflowStyle: "none",
// // // //                 paddingLeft: "1rem", // Add some padding for the first/last item view
// // // //                 paddingRight: "1rem"
// // // //             }}>
// // // //                 <style>{`
// // // //                     .category-scroll-container::-webkit-scrollbar { display: none; }
// // // //                 `}</style>
                
// // // //                 {items.map((item, i) => {
// // // //                     // Check if this category is currently active/checked
// // // //                     const isActive = currentCheckedCategories.includes(item._id);
                    
// // // //                     return (
// // // //                         <div
// // // //                             key={`${item._id}-${i}`}
// // // //                             className="category-item text-center flex-shrink-0"
// // // //                             style={{
// // // //                                 minWidth: "clamp(80px, 20vw, 110px)",
// // // //                                 scrollSnapAlign: "center", // Changed to center for better scroll behavior
// // // //                                 cursor: "pointer",
// // // //                                 transition: "all 0.3s",
// // // //                                 transform: isActive ? "scale(1.05)" : "none", // Scale up active item
// // // //                                 opacity: isActive ? 1 : 0.8 // Dim inactive items slightly
// // // //                             }}
// // // //                             onClick={() => handleItemClick(item._id)}
// // // //                             onMouseEnter={(e) => e.currentTarget.style.transform = isActive ? "scale(1.1)" : "translateY(-5px)"}
// // // //                             onMouseLeave={(e) => e.currentTarget.style.transform = isActive ? "scale(1.05)" : "translateY(0)"}
// // // //                         >
// // // //                             <div
// // // //                                 className="rounded-circle overflow-hidden shadow-lg mx-auto mb-2"
// // // //                                 style={{
// // // //                                     width: "clamp(70px, 18vw, 90px)",
// // // //                                     height: "clamp(70px, 18vw, 90px)",
// // // //                                     border: isActive ? `4px solid ${item.color}` : `3px solid rgba(0,0,0,0.1)`, // Highlight active border
// // // //                                     padding: 4,
// // // //                                     boxShadow: isActive ? `0 0 10px ${item.color}` : 'none',
// // // //                                     transition: "all 0.3s"
// // // //                                 }}
// // // //                             >
// // // //                                 <img
// // // //                                     src={item.img}
// // // //                                     alt={item.name}
// // // //                                     className="rounded-circle"
// // // //                                     style={{ width: "100%", height: "100%", objectFit: "cover" }}
// // // //                                 />
// // // //                             </div>
// // // //                             <div className="small fw-semibold text-truncate px-1" style={{ color: isActive ? item.color : 'inherit', fontWeight: isActive ? 'bold' : 'normal' }}>
// // // //                                 {item.name}
// // // //                             </div>
// // // //                         </div>
// // // //                     );
// // // //                 })}
// // // //             </div>
// // // //         </div>
// // // //     );
// // // // };


// // // // // 3. PRODUCT GRID COMPONENT
// // // // // (ProductGrid component remains the same)
// // // // const ProductGrid = ({ products, cart, setCart }) => {
// // // //     const navigate = useNavigate();

// // // //     return (
// // // //         <div className="row g-3 g-md-4">
// // // //             {products?.map((p) => (
// // // //                 <div key={p._id} className="col-6 col-md-4 col-lg-3">
// // // //                     <div className="card h-100 border-0 shadow-sm product-card" style={{ transition: "all 0.3s" }}>
// // // //                         <div className="position-relative overflow-hidden" style={{ paddingTop: "100%" }}>
// // // //                             <img
// // // //                                 src={`/api/v1/product/product-photo/${p._id}`}
// // // //                                 className="position-absolute top-0 start-0 w-100 h-100"
// // // //                                 style={{ objectFit: "cover", transition: "transform 0.3s" }}
// // // //                                 alt={p.name}
// // // //                                 onError={(e) => e.target.src = "https://via.placeholder.com/300x300?text=Product"}
// // // //                             />
// // // //                             {p.quantity < 5 && (
// // // //                                 <span className="position-absolute top-0 end-0 badge bg-danger m-2">Low Stock</span>
// // // //                             )}
// // // //                         </div>
// // // //                         <div className="card-body p-3">
// // // //                             <h6 className="card-title text-truncate mb-2 fw-semibold">{p.name}</h6>
// // // //                             <p className="card-text text-muted small mb-2" style={{
// // // //                                 display: "-webkit-box",
// // // //                                 WebkitLineClamp: 2,
// // // //                                 WebkitBoxOrient: "vertical",
// // // //                                 overflow: "hidden"
// // // //                             }}>
// // // //                                 {p.description}
// // // //                             </p>
// // // //                             <div className="d-flex justify-content-between align-items-center mb-3">
// // // //                                 <span className="h5 mb-0 text-primary fw-bold">₹{p.price.toLocaleString("en-IN")}</span>
// // // //                                 <span className="badge bg-light text-dark">{p.category?.name}</span>
// // // //                             </div>
// // // //                             <div className="d-grid gap-2">
// // // //                                 <button
// // // //                                     className="btn btn-outline-primary btn-sm"
// // // //                                     onClick={() => navigate(`/product/${p.slug}`)}
// // // //                                 >
// // // //                                     View Details
// // // //                                 </button>
// // // //                                 <button
// // // //                                     className="btn btn-primary btn-sm"
// // // //                                     onClick={() => {
// // // //                                         setCart([...cart, p]);
// // // //                                         localStorage.setItem("cart", JSON.stringify([...cart, p]));
// // // //                                         toast.success("Added to cart!");
// // // //                                     }}
// // // //                                 >
// // // //                                     Add to Cart
// // // //                                 </button>
// // // //                             </div>
// // // //                         </div>
// // // //                     </div>
// // // //                 </div>
// // // //             ))}
// // // //         </div>
// // // //     );
// // // // };

// // // // // 4. ABOUT & VIDEO SECTION
// // // // // (AboutVideo component remains the same)
// // // // const AboutVideo = () => {
// // // //     return (
// // // //         <div className="row align-items-center py-5 my-4 about-section" style={{
// // // //             background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
// // // //             borderRadius: 20
// // // //         }}>
// // // //             <div className="col-lg-6 mb-4 mb-lg-0 px-4 px-lg-5">
// // // //                 <span className="badge bg-primary mb-3 px-3 py-2">Why Choose Us</span>
// // // //                 <h2 className="display-5 fw-bold mb-4">Commitment to Quality</h2>
// // // //                 <p className="lead text-muted mb-4">
// // // //                     We bring you a seamless shopping experience with hand-vetted products for quality and value.
// // // //                 </p>
// // // //                 <div className="d-flex flex-column gap-3 mb-4">
// // // //                     <div className="d-flex align-items-start gap-3">
// // // //                         <div className="bg-success rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ minWidth: 40, height: 40 }}>
// // // //                             <i className="bi bi-truck text-white"></i>
// // // //                         </div>
// // // //                         <div>
// // // //                             <h6 className="mb-1 fw-semibold">Free Delivery</h6>
// // // //                             <p className="text-muted small mb-0">On orders above ₹499</p>
// // // //                         </div>
// // // //                     </div>
// // // //                     <div className="d-flex align-items-start gap-3">
// // // //                         <div className="bg-primary rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ minWidth: 40, height: 40 }}>
// // // //                             <i className="bi bi-headset text-white"></i>
// // // //                         </div>
// // // //                         <div>
// // // //                             <h6 className="mb-1 fw-semibold">24/7 Support</h6>
// // // //                             <p className="text-muted small mb-0">Premium customer service</p>
// // // //                         </div>
// // // //                     </div>
// // // //                     <div className="d-flex align-items-start gap-3">
// // // //                         <div className="bg-warning rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ minWidth: 40, height: 40 }}>
// // // //                             <i className="bi bi-shield-check text-white"></i>
// // // //                         </div>
// // // //                         <div>
// // // //                             <h6 className="mb-1 fw-semibold">Secure & Easy</h6>
// // // //                             <p className="text-muted small mb-0">Safe checkout and returns</p>
// // // //                         </div>
// // // //                     </div>
// // // //                 </div>
// // // //                 <button className="btn btn-primary btn-lg px-4 shadow">Explore More</button>
// // // //             </div>

// // // //             <div className="col-lg-6 px-4 px-lg-5">
// // // //                 <div className="ratio ratio-16x9 rounded-4 overflow-hidden shadow-lg">
// // // //                     <iframe
// // // //                         src="https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0&autoplay=0&mute=1"
// // // //                         title="Promotional Video"
// // // //                         allowFullScreen
// // // //                         className="w-100 h-100"
// // // //                         style={{ border: "none" }}
// // // //                     ></iframe>
// // // //                 </div>
// // // //             </div>
// // // //         </div>
// // // //     );
// // // // };

// // // // // MAIN HOME COMPONENT
// // // // const Home = () => {
// // // //     const navigate = useNavigate();
// // // //     const [cart, setCart] = useCart();
// // // //     const [products, setProducts] = useState([]);
// // // //     const [categories, setCategories] = useState([]);
// // // //     const [checked, setChecked] = useState([]); // Array of category IDs for filtering
// // // //     const [radio, setRadio] = useState([]);
// // // //     const [total, setTotal] = useState(0);
// // // //     const [page, setPage] = useState(1);
// // // //     const [loading, setLoading] = useState(false);

// // // //     // Get all categories
// // // //     const getAllCategory = async () => {
// // // //         try {
// // // //             const { data } = await axios.get("/api/v1/category/get-category");
// // // //             if (data?.success) {
// // // //                 setCategories(data?.category);
// // // //             }
// // // //         } catch (error) {
// // // //             console.log(error);
// // // //         }
// // // //     };

// // // //     useEffect(() => {
// // // //         getAllCategory();
// // // //         getTotal();
// // // //     }, []);

// // // //     // Get all products (or first page)
// // // //     const getAllProducts = async () => {
// // // //         try {
// // // //             setLoading(true);
// // // //             // Assuming product-list/1 loads the first batch
// // // //             const { data } = await axios.get(`/api/v1/product/product-list/1`);
// // // //             setLoading(false);
// // // //             setProducts(data.products);
// // // //         } catch (error) {
// // // //             setLoading(false);
// // // //             console.log(error);
// // // //         }
// // // //     };

// // // //     // Get total count
// // // //     const getTotal = async () => {
// // // //         try {
// // // //             const { data } = await axios.get("/api/v1/product/product-count");
// // // //             setTotal(data?.total);
// // // //         } catch (error) {
// // // //             console.log(error);
// // // //         }
// // // //     };

// // // //     // Handler to toggle category filter from the checkbox/sidebar
// // // //     const handleCategoryFilter = (checkedValue, categoryId) => {
// // // //         let all = [...checked];
// // // //         if (checkedValue) {
// // // //             all.push(categoryId);
// // // //         } else {
// // // //             all = all.filter(id => id !== categoryId);
// // // //         }
// // // //         setChecked(all);
// // // //     };

// // // //     /**
// // // //      * NEW: Handler to toggle category filter from the CategoryStrip component
// // // //      * This function mimics the checkbox logic for a single ID.
// // // //      */
// // // //     const handleCategoryStripClick = (categoryId) => {
// // // //         let all = [...checked];
// // // //         const index = all.indexOf(categoryId);

// // // //         if (index > -1) {
// // // //             // If already in filter, remove it (toggle off)
// // // //             all.splice(index, 1);
// // // //         } else {
// // // //             // If not in filter, add it (toggle on). 
// // // //             // Optional: You might want to clear other filters here for a simpler UI interaction:
// // // //             // all = [categoryId]; 
// // // //             all.push(categoryId); 
// // // //         }

// // // //         setChecked(all);
// // // //     };


// // // //     // Load all products initially if no filters are set
// // // //     useEffect(() => {
// // // //         if (!checked.length && !radio.length) getAllProducts();
// // // //     }, [checked.length, radio.length]);

// // // //     // Re-fetch products when filters change
// // // //     useEffect(() => {
// // // //         if (checked.length || radio.length) filterProduct();
// // // //     }, [checked, radio]);

// // // //     // Get filtered products
// // // //     const filterProduct = async () => {
// // // //         try {
// // // //             setLoading(true);
// // // //             const { data } = await axios.post("/api/v1/product/product-filters", {
// // // //                 checked,
// // // //                 radio,
// // // //             });
// // // //             setLoading(false);
// // // //             setProducts(data?.products);
// // // //         } catch (error) {
// // // //             setLoading(false);
// // // //             console.log(error);
// // // //         }
// // // //     };

// // // //     return (
// // // //         <Layout title="Home - Best Shopping Experience">
// // // //             <style>{`
// // // //                 /* ... (existing styles) ... */
// // // //                 .product-card:hover {
// // // //                     transform: translateY(-5px);
// // // //                     box-shadow: 0 10px 25px rgba(0,0,0,0.15) !important;
// // // //                 }
// // // //                 .product-card:hover img {
// // // //                     transform: scale(1.1);
// // // //                 }
// // // //                 @media (max-width: 768px) {
// // // //                     .display-3 { font-size: 2.5rem !important; }
// // // //                     .display-5 { font-size: 2rem !important; }
// // // //                 }
// // // //                 /* New: Ensure category strip items are side by side and fully scrollable */
// // // //                 .category-item {
// // // //                      /* ensures they stay inline and wrap is prevented */
// // // //                      flex-shrink: 0; 
// // // //                 }
// // // //             `}</style>

// // // //             <div className="container-fluid px-0">
// // // //                 <HeroCarousel />
// // // //             </div>

// // // //             <div className="container mt-4 px-3 px-md-4">
// // // //                 {/* UPDATED: Pass the new click handler and current checked state to CategoryStrip
// // // //                 */}
// // // //                 <CategoryStrip 
// // // //                     categories={categories} 
// // // //                     onCategoryClick={handleCategoryStripClick}
// // // //                     currentCheckedCategories={checked}
// // // //                 />

// // // //                 {/* Filter Section */}
// // // //                 <div className="row mt-5">
// // // //                     <div className="col-lg-3 mb-4">
// // // //                         <div className="card border-0 shadow-sm sticky-top" style={{ top: 20 }}>
// // // //                             <div className="card-header bg-primary text-white">
// // // //                                 <h5 className="mb-0">Filters</h5>
// // // //                             </div>
// // // //                             <div className="card-body">
// // // //                                 <h6 className="fw-semibold mb-3">By Category</h6>
// // // //                                 <div className="d-flex flex-column gap-2 mb-4">
// // // //                                     {categories?.map((c) => (
// // // //                                         <div key={c._id} className="form-check">
// // // //                                             <input
// // // //                                                 className="form-check-input"
// // // //                                                 type="checkbox"
// // // //                                                 checked={checked.includes(c._id)} // Controlled component based on state
// // // //                                                 onChange={(e) => handleCategoryFilter(e.target.checked, c._id)}
// // // //                                                 id={`cat-${c._id}`}
// // // //                                             />
// // // //                                             <label className="form-check-label" htmlFor={`cat-${c._id}`}>
// // // //                                                 {c.name}
// // // //                                             </label>
// // // //                                         </div>
// // // //                                     ))}
// // // //                                 </div>

// // // //                                 <h6 className="fw-semibold mb-3">By Price</h6>
// // // //                                 <div className="d-flex flex-column gap-2">
// // // //                                     {Prices?.map((p) => (
// // // //                                         <div key={p._id} className="form-check">
// // // //                                             <input
// // // //                                                 className="form-check-input"
// // // //                                                 type="radio"
// // // //                                                 name="price"
// // // //                                                 onChange={() => setRadio(p.array)}
// // // //                                                 id={`price-${p._id}`}
// // // //                                             />
// // // //                                             <label className="form-check-label" htmlFor={`price-${p._id}`}>
// // // //                                                 {p.name}
// // // //                                             </label>
// // // //                                         </div>
// // // //                                     ))}
// // // //                                 </div>

// // // //                                 <button
// // // //                                     className="btn btn-outline-danger btn-sm w-100 mt-4"
// // // //                                     onClick={() => window.location.reload()} // Simplified reset: reload the page
// // // //                                 >
// // // //                                     Reset Filters
// // // //                                 </button>
// // // //                             </div>
// // // //                         </div>
// // // //                     </div>

// // // //                     <div className="col-lg-9">
// // // //                         <h3 className="fw-bold mb-4">
// // // //                             {checked.length || radio.length ? "Filtered Products" : `All Products (${total})`}
// // // //                         </h3>
// // // //                         {loading ? (
// // // //                             <div className="text-center py-5">
// // // //                                 <div className="spinner-border text-primary" role="status">
// // // //                                     <span className="visually-hidden">Loading...</span>
// // // //                                 </div>
// // // //                             </div>
// // // //                         ) : (
// // // //                             <ProductGrid products={products} cart={cart} setCart={setCart} />
// // // //                         )}

// // // //                         {/* Pagination/Load More Logic (omitted, assuming you handle this separately) */}
// // // //                         {/* {products && products.length < total && (
// // // //                             <div className="text-center my-4">
// // // //                                 <button
// // // //                                     className="btn btn-warning"
// // // //                                     onClick={(e) => {
// // // //                                         e.preventDefault();
// // // //                                         setPage(page + 1);
// // // //                                     }}
// // // //                                 >
// // // //                                     {loading ? "Loading..." : "Load More"}
// // // //                                 </button>
// // // //                             </div>
// // // //                         )} */}
                        
// // // //                          {products.length === 0 && !loading && (
// // // //                             <div className="text-center py-5">
// // // //                                 <h4 className="text-muted">No products found for your current filters.</h4>
// // // //                             </div>
// // // //                          )}
// // // //                     </div>
// // // //                 </div>

// // // //                 <AboutVideo />
// // // //             </div>
// // // //         </Layout>
// // // //     );
// // // // };

// // // // export default Home;

// // // // client/src/pages/Home.jsx (Enhanced & Fully Responsive)
// // // import React, { useEffect, useState } from "react";
// // // import Layout from "../Components/Layout/Layout";
// // // import axios from "axios";
// // // import { useNavigate } from "react-router-dom";
// // // import { Prices } from "../Components/Layout/Prices";
// // // import { useCart } from "../context/Cart";
// // // import toast from "react-hot-toast";

// // // // Helper function to get a consistent color and image source for categories
// // // const getCategoryAppearance = (index, category) => {
// // //     // Consistent color palette
// // //     const colors = ["#4A90E2", "#E91E63", "#9C27B0", "#FF9800", "#4CAF50", "#00BCD4", "#FF5722", "#607D8B"];
    
// // //     // Consistent dummy images (or use category.image if available)
// // //     const dummyImages = [
// // //         "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=100&h=100&fit=crop", // Mobile
// // //         "https://images.unsplash.com/photo-1445205170230-053b83016050?w=100&h=100&fit=crop", // Fashion
// // //         "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=100&h=100&fit=crop", // Electronics
// // //         "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=100&h=100&fit=crop", // Home
// // //         "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=100&h=100&fit=crop", // Beauty
// // //         "https://images.unsplash.com/photo-1542838132-92c53300491e?w=100&h=100&fit=crop", // Grocery
// // //         "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=100&h=100&fit=crop", // Toys
// // //         "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=100&h=100&fit=crop", // Sports
// // //     ];
    
// // //     const indexWrapped = index % colors.length;

// // //     return {
// // //         color: category.color || colors[indexWrapped],
// // //         img: category.image || dummyImages[indexWrapped],
// // //     };
// // // };


// // // // 1. ENHANCED HERO CAROUSEL COMPONENT
// // // const HeroCarousel = () => {
// // //     const [currentSlide, setCurrentSlide] = useState(0);

// // //     const slides = [
// // //         {
// // //             img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=500&fit=crop",
// // //             title: "Summer Sale",
// // //             subtitle: "Up to 50% Off",
// // //             cta: "Shop Now"
// // //         },
// // //         {
// // //             img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=500&fit=crop",
// // //             title: "New Arrivals",
// // //             subtitle: "Trending Products",
// // //             cta: "Explore"
// // //         },
// // //         {
// // //             img: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=1200&h=500&fit:crop",
// // //             title: "Electronics",
// // //             subtitle: "Latest Technology",
// // //             cta: "Discover"
// // //         }
// // //     ];

// // //     useEffect(() => {
// // //         const timer = setInterval(() => {
// // //             setCurrentSlide((prev) => (prev + 1) % slides.length);
// // //         }, 5000);
// // //         return () => clearInterval(timer);
// // //     }, []);

// // //     return (
// // //         <div className="hero-carousel position-relative" style={{ height: "clamp(300px, 50vh, 500px)", overflow: "hidden" }}>
// // //             {slides.map((slide, idx) => (
// // //                 <div
// // //                     key={idx}
// // //                     className="position-absolute w-100 h-100 transition-all"
// // //                     style={{
// // //                         opacity: currentSlide === idx ? 1 : 0,
// // //                         transition: "opacity 0.8s ease-in-out",
// // //                         pointerEvents: currentSlide === idx ? "auto" : "none"
// // //                     }}
// // //                 >
// // //                     <img
// // //                         src={slide.img}
// // //                         alt={slide.title}
// // //                         className="w-100 h-100"
// // //                         style={{ objectFit: "cover", filter: "brightness(0.7)" }}
// // //                     />
// // //                     <div className="position-absolute top-50 start-50 translate-middle text-center text-white px-3" style={{ zIndex: 2 }}>
// // //                         <h1 className="display-3 display-md-2 fw-bold mb-3 animate-fade-in">{slide.title}</h1>
// // //                         <p className="fs-4 fs-md-3 mb-4">{slide.subtitle}</p>
// // //                         <button className="btn btn-light btn-lg px-5 py-3 shadow-lg hover-button-effect">{slide.cta}</button>
// // //                     </div>
// // //                 </div>
// // //             ))}

// // //             {/* Navigation Dots */}
// // //             <div className="position-absolute bottom-0 start-50 translate-middle-x mb-3 d-flex gap-2" style={{ zIndex: 3 }}>
// // //                 {slides.map((_, idx) => (
// // //                     <button
// // //                         key={idx}
// // //                         onClick={() => setCurrentSlide(idx)}
// // //                         className="rounded-circle border-0"
// // //                         style={{
// // //                             width: 12,
// // //                             height: 12,
// // //                             backgroundColor: currentSlide === idx ? "white" : "rgba(255,255,255,0.5)",
// // //                             cursor: "pointer",
// // //                             transition: "all 0.3s"
// // //                         }}
// // //                         aria-label={`Go to slide ${idx + 1}`}
// // //                     />
// // //                 ))}
// // //             </div>
// // //         </div>
// // //     );
// // // };

// // // // 2. ENHANCED CATEGORY STRIP COMPONENT
// // // const CategoryStrip = ({ categories, onCategoryClick, currentCheckedCategories }) => {
// // //     const navigate = useNavigate();
    
// // //     // Fallback/Styling data for categories
// // //     const dummyCategories = [
// // //         { _id: "dummy1", name: "Mobiles", },
// // //         { _id: "dummy2", name: "Fashion", },
// // //         { _id: "dummy3", name: "Electronics", },
// // //         { _id: "dummy4", name: "Home", },
// // //         { _id: "dummy5", name: "Beauty", },
// // //         { _id: "dummy6", name: "Grocery", },
// // //         { _id: "dummy7", name: "Toys", },
// // //         { _id: "dummy8", name: "Sports", }
// // //     ];

// // //     // Map categories with consistent appearance
// // //     const items = categories && categories.length > 0
// // //         ? categories.map((c, i) => ({
// // //             ...c,
// // //             ...getCategoryAppearance(i, c)
// // //           }))
// // //         : dummyCategories.map((c, i) => ({
// // //             ...c,
// // //             ...getCategoryAppearance(i, c)
// // //           }));


// // //     const handleItemClick = (categoryId) => {
// // //         onCategoryClick(categoryId);
// // //         toast.success(`Filter for ${items.find(i => i._id === categoryId)?.name || 'category'} updated!`);
// // //     };


// // //     return (
// // //         <div className="category-strip-section py-4 border-bottom">
// // //             <div className="d-flex justify-content-between align-items-center mb-4 px-2">
// // //                 <h3 className="fw-bold mb-0">Shop by Category</h3>
// // //                 <button 
// // //                     className="btn btn-sm btn-outline-primary d-none d-md-inline-block hover-button-effect" 
// // //                     onClick={() => navigate('/categories')}
// // //                 >
// // //                     View All
// // //                 </button>
// // //             </div>

// // //             <div className="category-scroll-container pb-3" style={{
// // //                 display: "flex",
// // //                 overflowX: "scroll", // Changed to scroll for better mobile visibility
// // //                 gap: "1.5rem",
// // //                 scrollSnapType: "x mandatory",
// // //                 WebkitOverflowScrolling: "touch",
// // //                 scrollbarWidth: "none",
// // //                 msOverflowStyle: "none",
// // //                 paddingLeft: "1rem",
// // //                 paddingRight: "1rem",
// // //             }}>
// // //                 <style>{`
// // //                     .category-scroll-container::-webkit-scrollbar { display: none; }
// // //                 `}</style>
                
// // //                 {items.map((item, i) => {
// // //                     const isActive = currentCheckedCategories.includes(item._id);
                    
// // //                     return (
// // //                         <div
// // //                             key={`${item._id}-${i}`}
// // //                             className="category-item text-center flex-shrink-0"
// // //                             style={{
// // //                                 minWidth: "clamp(80px, 20vw, 110px)",
// // //                                 scrollSnapAlign: "center",
// // //                                 cursor: "pointer",
// // //                                 transition: "all 0.3s",
// // //                                 transform: isActive ? "scale(1.05)" : "none",
// // //                                 opacity: isActive ? 1 : 0.8
// // //                             }}
// // //                             onClick={() => handleItemClick(item._id)}
// // //                             onMouseEnter={(e) => e.currentTarget.style.transform = isActive ? "scale(1.1)" : "translateY(-5px)"}
// // //                             onMouseLeave={(e) => e.currentTarget.style.transform = isActive ? "scale(1.05)" : "translateY(0)"}
// // //                         >
// // //                             <div
// // //                                 className="rounded-circle overflow-hidden shadow-lg mx-auto mb-2"
// // //                                 style={{
// // //                                     width: "clamp(70px, 18vw, 90px)",
// // //                                     height: "clamp(70px, 18vw, 90px)",
// // //                                     border: isActive ? `4px solid ${item.color}` : `3px solid rgba(0,0,0,0.1)`,
// // //                                     padding: 4,
// // //                                     boxShadow: isActive ? `0 0 15px ${item.color}30, 0 5px 15px rgba(0,0,0,0.1)` : '0 2px 5px rgba(0,0,0,0.1)',
// // //                                     transition: "all 0.3s",
// // //                                     background: item.color + "1A" // Subtle background color match
// // //                                 }}
// // //                             >
// // //                                 <img
// // //                                     src={item.img}
// // //                                     alt={item.name}
// // //                                     className="rounded-circle"
// // //                                     style={{ width: "100%", height: "100%", objectFit: "cover" }}
// // //                                 />
// // //                             </div>
// // //                             <div className="small fw-bold text-truncate px-1 mt-1" style={{ color: isActive ? item.color : '#333' }}>
// // //                                 {item.name}
// // //                             </div>
// // //                         </div>
// // //                     );
// // //                 })}
// // //             </div>
// // //         </div>
// // //     );
// // // };


// // // // 3. PRODUCT GRID COMPONENT
// // // const ProductGrid = ({ products, cart, setCart }) => {
// // //     const navigate = useNavigate();

// // //     return (
// // //         <div className="row g-3 g-md-4">
// // //             {products?.map((p) => (
// // //                 <div key={p._id} className="col-6 col-md-4 col-lg-3">
// // //                     <div className="card h-100 border-0 shadow-sm product-card">
// // //                         <div className="position-relative overflow-hidden" style={{ paddingTop: "100%" }}>
// // //                             <img
// // //                                 src={`/api/v1/product/product-photo/${p._id}`}
// // //                                 className="position-absolute top-0 start-0 w-100 h-100"
// // //                                 style={{ objectFit: "cover", transition: "transform 0.3s" }}
// // //                                 alt={p.name}
// // //                                 onError={(e) => e.target.src = "https://via.placeholder.com/300x300?text=Product"}
// // //                             />
// // //                             {p.quantity < 5 && (
// // //                                 <span className="position-absolute top-0 end-0 badge bg-danger m-2">Low Stock</span>
// // //                             )}
// // //                         </div>
// // //                         <div className="card-body p-3">
// // //                             <h6 className="card-title text-truncate mb-2 fw-semibold">{p.name}</h6>
// // //                             <p className="card-text text-muted small mb-2" style={{
// // //                                 display: "-webkit-box",
// // //                                 WebkitLineClamp: 2,
// // //                                 WebkitBoxOrient: "vertical",
// // //                                 overflow: "hidden"
// // //                             }}>
// // //                                 {p.description}
// // //                             </p>
// // //                             <div className="d-flex justify-content-between align-items-center mb-3">
// // //                                 <span className="h5 mb-0 text-primary fw-bold">₹{p.price.toLocaleString("en-IN")}</span>
// // //                                 <span className="badge bg-light text-dark">{p.category?.name}</span>
// // //                             </div>
// // //                             <div className="d-grid gap-2">
// // //                                 <button
// // //                                     className="btn btn-outline-primary btn-sm hover-button-effect"
// // //                                     onClick={() => navigate(`/product/${p.slug}`)}
// // //                                 >
// // //                                     View Details
// // //                                 </button>
// // //                                 <button
// // //                                     className="btn btn-primary btn-sm hover-button-effect"
// // //                                     onClick={() => {
// // //                                         setCart([...cart, p]);
// // //                                         localStorage.setItem("cart", JSON.stringify([...cart, p]));
// // //                                         toast.success(`${p.name} Added to cart!`);
// // //                                     }}
// // //                                 >
// // //                                     Add to Cart
// // //                                 </button>
// // //                             </div>
// // //                         </div>
// // //                     </div>
// // //                 </div>
// // //             ))}
// // //         </div>
// // //     );
// // // };

// // // // 4. ABOUT & VIDEO SECTION
// // // const AboutVideo = () => {
// // //     return (
// // //       <div
// // //         className="row align-items-center py-5 my-4 about-section"
// // //         style={{
// // //           background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
// // //           borderRadius: 20,
// // //         }}
// // //       >
// // //         <div className="col-lg-6 mb-4 mb-lg-0 px-4 px-lg-5">
// // //           <span className="badge bg-primary mb-3 px-3 py-2">Why Choose Us</span>
// // //           <h2 className="display-5 fw-bold mb-4">Commitment to Quality</h2>
// // //           <p className="lead text-muted mb-4">
// // //             We bring you a seamless shopping experience with hand-vetted
// // //             products for quality and value.
// // //           </p>
// // //           <div className="d-flex flex-column gap-3 mb-4">
// // //             <div className="d-flex align-items-start gap-3">
// // //               <div
// // //                 className="bg-success rounded-circle p-2 d-flex align-items-center justify-content-center"
// // //                 style={{ minWidth: 40, height: 40 }}
// // //               >
// // //                 <i className="bi bi-truck text-white"></i>
// // //               </div>
// // //               <div>
// // //                 <h6 className="mb-1 fw-semibold">Free Delivery</h6>
// // //                 <p className="text-muted small mb-0">On orders above ₹499</p>
// // //               </div>
// // //             </div>
// // //             <div className="d-flex align-items-start gap-3">
// // //               <div
// // //                 className="bg-primary rounded-circle p-2 d-flex align-items-center justify-content-center"
// // //                 style={{ minWidth: 40, height: 40 }}
// // //               >
// // //                 <i className="bi bi-headset text-white"></i>
// // //               </div>
// // //               <div>
// // //                 <h6 className="mb-1 fw-semibold">24/7 Support</h6>
// // //                 <p className="text-muted small mb-0">
// // //                   Premium customer service
// // //                 </p>
// // //               </div>
// // //             </div>
// // //             <div className="d-flex align-items-start gap-3">
// // //               <div
// // //                 className="bg-warning rounded-circle p-2 d-flex align-items-center justify-content-center"
// // //                 style={{ minWidth: 40, height: 40 }}
// // //               >
// // //                 <i className="bi bi-shield-check text-white"></i>
// // //               </div>
// // //               <div>
// // //                 <h6 className="mb-1 fw-semibold">Secure & Easy</h6>
// // //                 <p className="text-muted small mb-0">
// // //                   Safe checkout and returns
// // //                 </p>
// // //               </div>
// // //             </div>
// // //           </div>
// // //           <button className="btn btn-primary btn-lg px-4 shadow hover-button-effect">
// // //             Explore More
// // //           </button>
// // //         </div>

// // //         <div className="col-lg-6 px-4 px-lg-5">
// // //           <div className="ratio ratio-16x9 rounded-4 overflow-hidden shadow-lg">
// // //             <iframe
// // //               width="560"
// // //               height="315"
// // //               src="https://www.youtube.com/embed/wf4F2-9UXUo"
// // //               title="Ecommerce Promotions - Motion Graphic Animation"
// // //               frameborder="0"
// // //               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
// // //               referrerpolicy="strict-origin-when-cross-origin"
// // //               allowfullscreen
// // //             ></iframe>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     );
// // // };

// // // // MAIN HOME COMPONENT
// // // const Home = () => {
// // //     const navigate = useNavigate();
// // //     const [cart, setCart] = useCart();
// // //     const [products, setProducts] = useState([]);
// // //     const [categories, setCategories] = useState([]);
// // //     const [checked, setChecked] = useState([]); // Array of category IDs for filtering
// // //     const [radio, setRadio] = useState([]);
// // //     const [total, setTotal] = useState(0);
// // //     const [page, setPage] = useState(1);
// // //     const [loading, setLoading] = useState(false);

// // //     // Get all categories
// // //     const getAllCategory = async () => {
// // //         try {
// // //             const { data } = await axios.get("/api/v1/category/get-category");
// // //             if (data?.success) {
// // //                 setCategories(data?.category);
// // //             }
// // //         } catch (error) {
// // //             console.log(error);
// // //         }
// // //     };

// // //     useEffect(() => {
// // //         getAllCategory();
// // //         getTotal();
// // //     }, []);

// // //     // Get all products (or first page)
// // //     const getAllProducts = async () => {
// // //         try {
// // //             setLoading(true);
// // //             const { data } = await axios.get(`/api/v1/product/product-list/1`);
// // //             setLoading(false);
// // //             setProducts(data.products);
// // //         } catch (error) {
// // //             setLoading(false);
// // //             console.log(error);
// // //         }
// // //     };

// // //     // Get total count
// // //     const getTotal = async () => {
// // //         try {
// // //             const { data } = await axios.get("/api/v1/product/product-count");
// // //             setTotal(data?.total);
// // //         } catch (error) {
// // //             console.log(error);
// // //         }
// // //     };

// // //     // Handler to toggle category filter from the checkbox/sidebar
// // //     const handleCategoryFilter = (checkedValue, categoryId) => {
// // //         let all = [...checked];
// // //         if (checkedValue) {
// // //             all.push(categoryId);
// // //         } else {
// // //             all = all.filter(id => id !== categoryId);
// // //         }
// // //         setChecked(all);
// // //     };

// // //     // Handler to toggle category filter from the CategoryStrip component
// // //     const handleCategoryStripClick = (categoryId) => {
// // //         let all = [...checked];
// // //         const index = all.indexOf(categoryId);

// // //         if (index > -1) {
// // //             // If already in filter, remove it (toggle off)
// // //             all.splice(index, 1);
// // //         } else {
// // //             // If not in filter, add it (toggle on)
// // //             all.push(categoryId); 
// // //         }

// // //         setChecked(all);
// // //     };


// // //     // Load all products initially if no filters are set
// // //     useEffect(() => {
// // //         if (!checked.length && !radio.length) getAllProducts();
// // //     }, [checked.length, radio.length]);

// // //     // Re-fetch products when filters change
// // //     useEffect(() => {
// // //         if (checked.length || radio.length) filterProduct();
// // //     }, [checked, radio]);

// // //     // Get filtered products
// // //     const filterProduct = async () => {
// // //         try {
// // //             setLoading(true);
// // //             const { data } = await axios.post("/api/v1/product/product-filters", {
// // //                 checked,
// // //                 radio,
// // //             });
// // //             setLoading(false);
// // //             setProducts(data?.products);
// // //         } catch (error) {
// // //             setLoading(false);
// // //             console.log(error);
// // //         }
// // //     };

// // //     return (
// // //         <Layout title="Home - Best Shopping Experience">
// // //             <style>{`
// // //                 /* --- General Button Effects (NEW) --- */
// // //                 .hover-button-effect {
// // //                     transition: transform 0.2s ease, box-shadow 0.2s ease;
// // //                 }
// // //                 .hover-button-effect:hover {
// // //                     transform: translateY(-2px);
// // //                     box-shadow: 0 4px 8px rgba(0,0,0,0.2) !important;
// // //                 }
// // //                 .hover-button-effect:active {
// // //                     transform: translateY(1px);
// // //                     box-shadow: none !important;
// // //                 }
                
// // //                 /* --- Product Card Effects --- */
// // //                 .product-card {
// // //                     transition: all 0.3s;
// // //                 }
// // //                 .product-card:hover {
// // //                     transform: translateY(-5px);
// // //                     box-shadow: 0 10px 25px rgba(0,0,0,0.15) !important;
// // //                 }
// // //                 .product-card:hover img {
// // //                     transform: scale(1.1);
// // //                 }
                
// // //                 /* --- Responsive Adjustments --- */
// // //                 @media (max-width: 768px) {
// // //                     .display-3 { font-size: 2.5rem !important; }
// // //                     .display-5 { font-size: 2rem !important; }
// // //                 }
// // //                 /* Category Strip Scrollbar Hide */
// // //                 .category-scroll-container::-webkit-scrollbar { display: none; }
// // //                 .category-scroll-container {
// // //                      -ms-overflow-style: none;  /* IE and Edge */
// // //                      scrollbar-width: none;  /* Firefox */
// // //                 }
// // //             `}</style>

// // //             <div className="container-fluid px-0">
// // //                 <HeroCarousel />
// // //             </div>

// // //             <div className="container mt-4 px-3 px-md-4">
// // //                 {/* CATEGORY STRIP */}
// // //                 <CategoryStrip 
// // //                     categories={categories} 
// // //                     onCategoryClick={handleCategoryStripClick}
// // //                     currentCheckedCategories={checked}
// // //                 />

// // //                 {/* Filter Section */}
// // //                 <div className="row mt-5">
// // //                     <div className="col-lg-3 mb-4">
// // //                         <div className="card border-0 shadow-sm sticky-top" style={{ top: 20 }}>
// // //                             <div className="card-header bg-primary text-white">
// // //                                 <h5 className="mb-0">Filters</h5>
// // //                             </div>
// // //                             <div className="card-body">
// // //                                 <h6 className="fw-semibold mb-3">By Category</h6>
// // //                                 <div className="d-flex flex-column gap-2 mb-4">
// // //                                     {categories?.map((c) => (
// // //                                         <div key={c._id} className="form-check">
// // //                                             <input
// // //                                                 className="form-check-input"
// // //                                                 type="checkbox"
// // //                                                 checked={checked.includes(c._id)}
// // //                                                 onChange={(e) => handleCategoryFilter(e.target.checked, c._id)}
// // //                                                 id={`cat-filter-${c._id}`}
// // //                                             />
// // //                                             <label className="form-check-label" htmlFor={`cat-filter-${c._id}`}>
// // //                                                 {c.name}
// // //                                             </label>
// // //                                         </div>
// // //                                     ))}
// // //                                 </div>

// // //                                 <h6 className="fw-semibold mb-3">By Price</h6>
// // //                                 <div className="d-flex flex-column gap-2">
// // //                                     {Prices?.map((p) => (
// // //                                         <div key={p._id} className="form-check">
// // //                                             <input
// // //                                                 className="form-check-input"
// // //                                                 type="radio"
// // //                                                 name="price"
// // //                                                 onChange={() => setRadio(p.array)}
// // //                                                 id={`price-${p._id}`}
// // //                                             />
// // //                                             <label className="form-check-label" htmlFor={`price-${p._id}`}>
// // //                                                 {p.name}
// // //                                             </label>
// // //                                         </div>
// // //                                     ))}
// // //                                 </div>

// // //                                 <button
// // //                                     className="btn btn-outline-danger btn-sm w-100 mt-4 hover-button-effect"
// // //                                     onClick={() => window.location.reload()}
// // //                                 >
// // //                                     Reset Filters
// // //                                 </button>
// // //                             </div>
// // //                         </div>
// // //                     </div>

// // //                     <div className="col-lg-9">
// // //                         <h3 className="fw-bold mb-4">
// // //                             {checked.length || radio.length ? "Filtered Products" : `All Products (${total})`}
// // //                         </h3>
// // //                         {loading ? (
// // //                             <div className="text-center py-5">
// // //                                 <div className="spinner-border text-primary" role="status">
// // //                                     <span className="visually-hidden">Loading...</span>
// // //                                 </div>
// // //                             </div>
// // //                         ) : (
// // //                             <ProductGrid products={products} cart={cart} setCart={setCart} />
// // //                         )}

// // //                          {products.length === 0 && !loading && (
// // //                             <div className="text-center py-5">
// // //                                 <h4 className="text-muted">No products found for your current filters.</h4>
// // //                             </div>
// // //                          )}
// // //                     </div>
// // //                 </div>

// // //                 <AboutVideo />
// // //             </div>
// // //         </Layout>
// // //     );
// // // };

// // // export default Home;

// // import React, { useEffect, useState, useRef } from "react";
// // import Layout from "../Components/Layout/Layout";
// // import axios from "axios";
// // import { useNavigate } from "react-router-dom";
// // import { Prices } from "../Components/Layout/Prices";
// // import { useCart } from "../context/Cart";
// // import toast from "react-hot-toast";

// // /* --- HELPER: Consistent Category Styling --- */
// // const getCategoryAppearance = (index, category) => {
// //     const colors = ["#4A90E2", "#E91E63", "#9C27B0", "#FF9800", "#4CAF50", "#00BCD4", "#FF5722", "#607D8B"];
// //     const dummyImages = [
// //         "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=150&q=80",
// //         "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=150&q=80",
// //         "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=150&q=80",
// //         "https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=150&q=80",
// //         "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=150&q=80",
// //         "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=150&q=80",
// //         "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=150&q=80",
// //         "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=150&q=80",
// //     ];
    
// //     const indexWrapped = index % colors.length;
// //     return {
// //         color: category.color || colors[indexWrapped],
// //         img: category.image || dummyImages[indexWrapped],
// //     };
// // };

// // /* --- 1. HERO CAROUSEL --- */
// // const HeroCarousel = () => {
// //     const [currentSlide, setCurrentSlide] = useState(0);

// //     const slides = [
// //         { img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=500&fit=crop", title: "Summer Sale", subtitle: "Up to 50% Off", cta: "Shop Now" },
// //         { img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=500&fit=crop", title: "New Arrivals", subtitle: "Trending Products", cta: "Explore" },
// //     ];

// //     useEffect(() => {
// //         const timer = setInterval(() => {
// //             setCurrentSlide((prev) => (prev + 1) % slides.length);
// //         }, 5000);
// //         return () => clearInterval(timer);
// //     }, [slides.length]);

// //     return (
// //         <div className="hero-carousel position-relative" style={{ height: "clamp(300px, 50vh, 500px)", overflow: "hidden" }}>
// //             {slides.map((slide, idx) => (
// //                 <div
// //                     key={idx}
// //                     className="position-absolute w-100 h-100 transition-all"
// //                     style={{
// //                         opacity: currentSlide === idx ? 1 : 0,
// //                         transition: "opacity 0.8s ease-in-out",
// //                         pointerEvents: currentSlide === idx ? "auto" : "none",
// //                         zIndex: currentSlide === idx ? 1 : 0
// //                     }}
// //                 >
// //                     <img src={slide.img} alt={slide.title} className="w-100 h-100" style={{ objectFit: "cover", filter: "brightness(0.7)" }} />
// //                     <div className="position-absolute top-50 start-50 translate-middle text-center text-white px-3" style={{ zIndex: 2 }}>
// //                         <h1 className="display-4 fw-bold mb-3">{slide.title}</h1>
// //                         <p className="fs-4 mb-4">{slide.subtitle}</p>
// //                         <button className="btn btn-light btn-lg px-5 py-3 shadow-lg hover-button-effect">{slide.cta}</button>
// //                     </div>
// //                 </div>
// //             ))}
// //         </div>
// //     );
// // };

// // /* --- 2. CATEGORY STRIP (Handles Category Scroll: ONE ITEM AT A TIME) --- */
// // const CategoryStrip = ({ categories, onCategoryClick, currentCheckedCategories }) => {
// //     const navigate = useNavigate();
// //     const scrollRef = useRef(null);

// //     const dummyCategories = [{ _id: "d1", name: "Mobiles" }, { _id: "d2", name: "Fashion" }];
// //     const displayCategories = (categories && categories.length > 0 ? categories : dummyCategories)
// //         .map((c, i) => ({ ...c, ...getCategoryAppearance(i, c) }));

// //     // Function to scroll the container by exactly one item
// //     const scroll = (direction) => {
// //         if(scrollRef.current) {
// //             // Category item width: 80px (image) + padding/margin (approx 20px) = 100px (min-width)
// //             // Gap (from flexbox): 1.5rem (approx 24px)
// //             // Total distance to move one item plus the gap = 124px
// //             const itemScrollDistance = 124; 
// //             const scrollAmount = direction === 'left' ? -itemScrollDistance : itemScrollDistance;
            
// //             scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' }); // 'smooth' controls the speed/animation
// //         }
// //     };

// //     return (
// //         <div className="category-strip-section py-4 border-bottom position-relative">
// //             <div className="d-flex justify-content-between align-items-center mb-4 px-2">
// //                 <h3 className="fw-bold mb-0">Shop by Category</h3>
// //                 <button className="btn btn-sm btn-outline-primary" onClick={() => navigate('/categories')}>View All</button>
// //             </div>
            
// //             {/* Scroll Buttons */}
// //             <button className="btn btn-light rounded-circle shadow position-absolute start-0 top-50 translate-middle-y d-none d-md-block z-3 ms-2" onClick={() => scroll('left')} style={{ width: 40, height: 40 }}><i className="bi bi-chevron-left"></i></button>
// //             <button className="btn btn-light rounded-circle shadow position-absolute end-0 top-50 translate-middle-y d-none d-md-block z-3 me-2" onClick={() => scroll('right')} style={{ width: 40, height: 40 }}><i className="bi bi-chevron-right"></i></button>

// //             {/* Scrollable Container */}
// //             <div 
// //                 ref={scrollRef}
// //                 className="category-scroll-container pb-3" 
// //                 style={{
// //                     display: "flex", 
// //                     overflowX: "auto", 
// //                     gap: "1.5rem", 
// //                     scrollSnapType: "x mandatory", // Helps snap to items if user scrolls manually
// //                     paddingLeft: "1rem", paddingRight: "1rem", 
// //                     scrollbarWidth: "none", msOverflowStyle: "none",
// //                 }}
// //             >
// //                 {/* Custom CSS to hide the scrollbar for Webkit browsers */}
// //                 <style>{`.category-scroll-container::-webkit-scrollbar { display: none; }`}</style>
                
// //                 {displayCategories.map((item, i) => {
// //                     const isActive = currentCheckedCategories.includes(item._id);
// //                     return (
// //                         <div
// //                             key={i}
// //                             className="category-item text-center flex-shrink-0"
// //                             style={{
// //                                 minWidth: "100px", scrollSnapAlign: "start", cursor: "pointer", 
// //                                 transform: isActive ? "scale(1.05)" : "none", transition: "transform 0.2s"
// //                             }}
// //                             onClick={() => { onCategoryClick(item._id); toast.success(`Filter: ${item.name}`); }}
// //                         >
// //                             <div
// //                                 className="rounded-circle overflow-hidden shadow-sm mx-auto mb-2 d-flex align-items-center justify-content-center"
// //                                 style={{ width: "80px", height: "80px", border: isActive ? `3px solid ${item.color}` : "3px solid transparent", background: "#f8f9fa" }}
// //                             >
// //                                 <img src={item.img} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
// //                             </div>
// //                             <small className="fw-bold" style={{ color: isActive ? item.color : '#333' }}>{item.name}</small>
// //                         </div>
// //                     );
// //                 })}
// //             </div>
// //         </div>
// //     );
// // };


// // /* --- 3. PRODUCT GRID (Static display for Filtered/All Products) --- */
// // const ProductGrid = ({ products, cart, setCart }) => {
// //     const navigate = useNavigate();
// //     return (
// //         <div className="row g-3">
// //             {products?.map((p) => (
// //                 <div key={p._id} className="col-6 col-md-4 col-lg-4">
// //                     <div className="card h-100 border-0 shadow-sm product-card">
// //                         <div className="position-relative overflow-hidden" style={{ paddingTop: "100%" }}>
// //                             <img
// //                                 src={`/api/v1/product/product-photo/${p._id}`}
// //                                 className="position-absolute top-0 start-0 w-100 h-100"
// //                                 style={{ objectFit: "cover" }}
// //                                 alt={p.name}
// //                                 onError={(e) => e.target.src = "https://via.placeholder.com/300?text=Product"}
// //                             />
// //                         </div>
// //                         <div className="card-body p-3">
// //                             <h6 className="text-truncate mb-1">{p.name}</h6>
// //                             <p className="text-muted small text-truncate mb-2">{p.category?.name}</p>
// //                             <div className="d-flex justify-content-between align-items-center mb-2">
// //                                 <span className="fw-bold text-primary">₹{p.price}</span>
// //                             </div>
// //                             <div className="d-flex gap-2">
// //                                 <button className="btn btn-outline-primary btn-sm flex-grow-1" onClick={() => navigate(`/product/${p.slug}`)}>View Details</button>
// //                                 <button
// //                                     className="btn btn-primary btn-sm"
// //                                     onClick={() => {
// //                                         setCart([...cart, p]);
// //                                         localStorage.setItem("cart", JSON.stringify([...cart, p]));
// //                                         toast.success("Added to cart");
// //                                     }}
// //                                 >
// //                                     <i className="bi bi-cart-plus"></i>
// //                                 </button>
// //                             </div>
// //                         </div>
// //                     </div>
// //                 </div>
// //             ))}
// //         </div>
// //     );
// // };


// // /* --- 4. ABOUT & VIDEO (Cleaned up, plays on view) --- */
// // const AboutVideo = () => {
// //     const videoContainerRef = useRef(null);
// //     const [shouldPlay, setShouldPlay] = useState(false);

// //     useEffect(() => {
// //         const observer = new IntersectionObserver(
// //             ([entry]) => {
// //                 if (entry.isIntersecting) {
// //                     setShouldPlay(true);
// //                 } else {
// //                     setShouldPlay(false);
// //                 }
// //             },
// //             { threshold: 0.5 } 
// //         );

// //         if (videoContainerRef.current) {
// //             observer.observe(videoContainerRef.current);
// //         }

// //         return () => {
// //             if (videoContainerRef.current) observer.unobserve(videoContainerRef.current);
// //         };
// //     }, []);

// //     // NOTE: controls=0, modestbranding=1, rel=0, showinfo=0, loop=1, playlist required for looping
// //     // Autoplay=1 REQUIRES mute=1 to work in modern browsers.
// //     const baseVideoUrl = "https://www.youtube.com/embed/wf4F2-9UXUo";
// //     const params = `autoplay=${shouldPlay ? 1 : 0}&mute=1&controls=0&modestbranding=1&rel=0&showinfo=0&loop=1&playlist=wf4F2-9UXUo`;
// //     const videoSrc = `${baseVideoUrl}?${params}`;

// //     return (
// //         <div ref={videoContainerRef} className="row align-items-center py-5 my-4 rounded-4" style={{ background: "#f0f2f5" }}>
// //             <div className="col-lg-6 px-4 mb-4 mb-lg-0">
// //                 <span className="badge bg-primary mb-2">Why Choose Us</span>
// //                 <h2 className="fw-bold mb-3">Quality & Convenience</h2>
// //                 <p className="text-muted">Experience the best shopping with our premium selection and fast delivery services.</p>
// //                 <div className="d-flex gap-3 mt-4">
// //                     <div className="d-flex align-items-center gap-2">
// //                         <i className="bi bi-truck fs-4 text-success"></i> <span>Fast Delivery</span>
// //                     </div>
// //                     <div className="d-flex align-items-center gap-2">
// //                         <i className="bi bi-shield-check fs-4 text-primary"></i> <span>Secure Payment</span>
// //                     </div>
// //                 </div>
// //             </div>
// //             <div className="col-lg-6 px-4">
// //                 <div className="ratio ratio-16x9 rounded-4 overflow-hidden shadow-lg bg-black">
// //                     <iframe
// //                         src={videoSrc}
// //                         title="E-commerce Promotion Video"
// //                         frameBorder="0"
// //                         allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
// //                         allowFullScreen
// //                         style={{ pointerEvents: "none" }}
// //                     ></iframe>
// //                 </div>
// //             </div>
// //         </div>
// //     );
// // };

// // /* --- MAIN HOME COMPONENT --- */
// // const Home = () => {
// //     const [cart, setCart] = useCart();
// //     const [products, setProducts] = useState([]);
// //     const [categories, setCategories] = useState([]);
// //     const [checked, setChecked] = useState([]);
// //     const [radio, setRadio] = useState([]);
// //     const [total, setTotal] = useState(0);
// //     const [loading, setLoading] = useState(false);

// //     // Fetching Logic
// //     const getAllCategory = async () => {
// //         try {
// //             const { data } = await axios.get("/api/v1/category/get-category");
// //             if (data?.success) setCategories(data.category);
// //         } catch (error) { console.log(error); }
// //     };
// //     const getAllProducts = async () => {
// //         try {
// //             setLoading(true);
// //             const { data } = await axios.get(`/api/v1/product/product-list/1`);
// //             setLoading(false);
// //             setProducts(data.products);
// //         } catch (error) { setLoading(false); console.log(error); }
// //     };
// //     const getTotal = async () => {
// //         try {
// //             const { data } = await axios.get("/api/v1/product/product-count");
// //             setTotal(data?.total);
// //         } catch (error) { console.log(error); }
// //     };

// //     useEffect(() => {
// //         getAllCategory();
// //         getTotal();
// //     }, []);

// //     // Filtering Logic
// //     const handleFilter = (value, id) => {
// //         let all = [...checked];
// //         if (value) all.push(id);
// //         else all = all.filter((c) => c !== id);
// //         setChecked(all);
// //     };
// //     const handleCategoryStripClick = (id) => {
// //         let all = [...checked];
// //         const index = all.indexOf(id);
// //         if (index > -1) all.splice(index, 1);
// //         else all.push(id);
// //         setChecked(all);
// //     };
// //     useEffect(() => {
// //         if (!checked.length && !radio.length) getAllProducts();
// //     }, [checked.length, radio.length]);
// //     useEffect(() => {
// //         if (checked.length || radio.length) filterProduct();
// //     }, [checked, radio]);

// //     const filterProduct = async () => {
// //         try {
// //             setLoading(true);
// //             const { data } = await axios.post("/api/v1/product/product-filters", { checked, radio });
// //             setLoading(false);
// //             setProducts(data?.products);
// //         } catch (error) { setLoading(false); console.log(error); }
// //     };

// //     return (
// //         <Layout title="Home - Shop Now">
// //             <style>{`
// //                 .hover-button-effect:hover { transform: translateY(-2px); box-shadow: 0 4px 8px rgba(0,0,0,0.2) !important; }
// //                 .product-card { transition: all 0.3s; }
// //                 .product-card:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important; }
// //                 .product-card:hover img { transform: scale(1.05); transition: transform 0.3s; }
// //             `}</style>

// //             <HeroCarousel />

// //             <div className="container mt-4 mb-5">
// //                 {/* 1. Category Scroll Section (Moves one item per click) */}
// //                 <CategoryStrip 
// //                     categories={categories} 
// //                     onCategoryClick={handleCategoryStripClick}
// //                     currentCheckedCategories={checked}
// //                 />
                
// //                 <div className="row mt-5">
// //                     {/* Filters */}
// //                     <div className="col-lg-3 mb-4">
// //                         <div className="card border-0 shadow-sm p-3 sticky-top" style={{ top: 20 }}>
// //                             <h5 className="mb-3">Filter By Category</h5>
// //                             <div className="d-flex flex-column gap-2 mb-4">
// //                                 {categories?.map((c) => (
// //                                     <div key={c._id} className="form-check">
// //                                         <input className="form-check-input" type="checkbox" 
// //                                             checked={checked.includes(c._id)}
// //                                             onChange={(e) => handleFilter(e.target.checked, c._id)}
// //                                         />
// //                                         <label className="form-check-label">{c.name}</label>
// //                                     </div>
// //                                 ))}
// //                             </div>
// //                             <h5 className="mb-3">Filter By Price</h5>
// //                             <div className="d-flex flex-column gap-2">
// //                                 {Prices?.map((p) => (
// //                                     <div key={p._id} className="form-check">
// //                                         <input className="form-check-input" type="radio" name="price"
// //                                             onChange={() => setRadio(p.array)}
// //                                         />
// //                                         <label className="form-check-label">{p.name}</label>
// //                                     </div>
// //                                 ))}
// //                             </div>
// //                             <button className="btn btn-outline-danger btn-sm w-100 mt-3" onClick={() => { setChecked([]); setRadio([]); }}>Reset Filters</button>
// //                         </div>
// //                     </div>

// //                     {/* Filtered/All Products Display (Static Grid) */}
// //                     <div className="col-lg-9">
// //                         <h4 className="fw-bold mb-4">
// //                             {checked.length || radio.length ? `Filtered Results (${products.length})` : `All Products (${total})`}
// //                         </h4>
// //                         {loading ? (
// //                             <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
// //                         ) : (
// //                             products.length > 0 ? (
// //                                 <ProductGrid products={products} cart={cart} setCart={setCart} />
// //                             ) : (
// //                                 <div className="text-center py-5"><h4 className="text-muted">No products found for your filters.</h4></div>
// //                             )
// //                         )}
// //                     </div>
// //                 </div>

// //                 {/* 3. Video Section */}
// //                 <AboutVideo />
// //             </div>
// //         </Layout>
// //     );
// // };

// // export default Home;
// import React, { useEffect, useState, useRef } from "react";
// import Layout from "../Components/Layout/Layout";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { Prices } from "../Components/Layout/Prices";
// import { useCart } from "../context/Cart";
// import toast from "react-hot-toast";

// /* --- HELPER: Consistent Category Styling --- */
// const getCategoryAppearance = (index, category) => {
//   const colors = [
//     "#4A90E2",
//     "#E91E63",
//     "#9C27B0",
//     "#FF9800",
//     "#4CAF50",
//     "#00BCD4",
//     "#FF5722",
//     "#607D8B",
//   ];
//   const dummyImages = [
//     "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=150&q=80",
//     "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=150&q=80",
//     "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=150&q=80",
//     "https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=150&q=80",
//     "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=150&q=80",
//     "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=150&q=80",
//     "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=150&q=80",
//     "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=150&q=80",
//   ];

//   const indexWrapped = index % colors.length;
//   return {
//     color: category.color || colors[indexWrapped],
//     img: category.image || dummyImages[indexWrapped],
//   };
// };

// /* --- 1. ENHANCED HERO CAROUSEL --- */
// const HeroCarousel = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);

//   const slides = [
//     {
//       img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=500&fit=crop",
//       title: "Summer Collection",
//       subtitle: "Up to 50% Off on Selected Items",
//       cta: "Shop Now",
//       // gradient:
//       //   "linear-gradient(135deg, rgba(74, 144, 226, 0.9), rgba(156, 39, 176, 0.7))",
//     },
//     {
//       img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=500&fit=crop",
//       title: "New Arrivals",
//       subtitle: "Discover Trending Products",
//       cta: "Explore Now",
//       // gradient:
//       // "linear-gradient(135deg, rgba(30, 192, 233, 0.9), rgba(255, 152, 0, 0.7))",
//     },
//     {
//       img: "https://cdn.shopify.com/s/files/1/0619/1372/7172/files/3_965005bf-68fd-4752-bd68-b65dfc72738f_1024x1024.png?v=1665829746",
//       title: "Electronics",
//       subtitle: "Discover Trending Products",
//       cta: "Explore Now",
//       // gradient:
//       // "linear-gradient(135deg, rgba(30, 192, 233, 0.9), rgba(255, 152, 0, 0.7))",
//     },
//     {
//       img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=500&fit=crop",
//       title: "New Arrivals",
//       subtitle: "Discover Trending Products",
//       cta: "Explore Now",
//       // gradient:
//       // "linear-gradient(135deg, rgba(30, 192, 233, 0.9), rgba(255, 152, 0, 0.7))",
//     },
//   ];

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % slides.length);
//     }, 5000);
//     return () => clearInterval(timer);
//   }, [slides.length]);

//   return (
//     <div
//       className="hero-carousel position-relative"
//       style={{ height: "clamp(350px, 55vh, 550px)", overflow: "hidden" }}
//     >
//       {slides.map((slide, idx) => (
//         <div
//           key={idx}
//           className="position-absolute w-100 h-100"
//           style={{
//             opacity: currentSlide === idx ? 1 : 0,
//             transition: "opacity 1s ease-in-out",
//             pointerEvents: currentSlide === idx ? "auto" : "none",
//             zIndex: currentSlide === idx ? 1 : 0,
//           }}
//         >
//           <img
//             src={slide.img}
//             alt={slide.title}
//             className="w-100 h-100"
//             style={{ objectFit: "cover" }}
//           />
//           <div
//             className="position-absolute top-0 start-0 w-100 h-100"
//             style={{ background: slide.gradient }}
//           ></div>
//           <div
//             className="position-absolute top-50 start-50 translate-middle text-center text-white px-3"
//             style={{ zIndex: 2, maxWidth: "800px" }}
//           >
//             <h1 className="display-3 fw-bold mb-3 animate-slide-up">
//               {slide.title}
//             </h1>
//             <p
//               className="fs-4 mb-4 animate-slide-up"
//               style={{ animationDelay: "0.2s" }}
//             >
//               {slide.subtitle}
//             </p>
//             <button
//               className="btn btn-light btn-lg px-5 py-3 rounded-pill shadow-lg hover-lift animate-slide-up"
//               style={{ animationDelay: "0.4s" }}
//             >
//               {slide.cta} <i className="bi bi-arrow-right ms-2"></i>
//             </button>
//           </div>
//         </div>
//       ))}

//       {/* Slide Indicators */}
//       <div
//         className="position-absolute bottom-0 start-50 translate-middle-x mb-4 d-flex gap-2"
//         style={{ zIndex: 2 }}
//       >
//         {slides.map((_, idx) => (
//           <button
//             key={idx}
//             className="border-0 rounded-pill"
//             style={{
//               width: currentSlide === idx ? "30px" : "10px",
//               height: "10px",
//               background:
//                 currentSlide === idx ? "white" : "rgba(255,255,255,0.5)",
//               transition: "all 0.3s",
//               cursor: "pointer",
//             }}
//             onClick={() => setCurrentSlide(idx)}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// /* --- 2. AUTO-SCROLLING CATEGORY STRIP --- */
// const CategoryStrip = ({
//   categories,
//   onCategoryClick,
//   currentCheckedCategories,
// }) => {
//   const navigate = useNavigate();
//   const scrollRef = useRef(null);
//   const [isPaused, setIsPaused] = useState(false);

//   const dummyCategories = [
//     { _id: "d1", name: "Mobiles" },
//     { _id: "d2", name: "Fashion" },
//     { _id: "d3", name: "Electronics" },
//     { _id: "d4", name: "Home" },
//     { _id: "d5", name: "Beauty" },
//     { _id: "d6", name: "Sports" },
//   ];

//   const displayCategories = (
//     categories && categories.length > 0 ? categories : dummyCategories
//   ).map((c, i) => ({ ...c, ...getCategoryAppearance(i, c) }));

//   // Duplicate categories for seamless infinite scroll
//   const duplicatedCategories = [
//     ...displayCategories,
//     ...displayCategories,
//     ...displayCategories,
//   ];

//   // Auto-scroll effect
//   useEffect(() => {
//     const scrollContainer = scrollRef.current;
//     if (!scrollContainer) return;

//     let scrollInterval;

//     const startScrolling = () => {
//       scrollInterval = setInterval(() => {
//         if (!isPaused && scrollContainer) {
//           scrollContainer.scrollLeft += 1;

//           // Reset to beginning for infinite scroll
//           const maxScroll = scrollContainer.scrollWidth / 3;
//           if (scrollContainer.scrollLeft >= maxScroll) {
//             scrollContainer.scrollLeft = 0;
//           }
//         }
//       }, 20);
//     };

//     startScrolling();

//     return () => {
//       if (scrollInterval) clearInterval(scrollInterval);
//     };
//   }, [isPaused]);

//   const scroll = (direction) => {
//     if (scrollRef.current) {
//       const scrollAmount = direction === "left" ? -250 : 250;
//       scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
//     }
//   };

//   return (
//     <div className="category-strip-section py-4 position-relative">
//       <div className="d-flex justify-content-between align-items-center mb-4 px-2">
//         <div>
//           <h3 className="fw-bold mb-1">Shop by Category</h3>
//           <p className="text-muted small mb-0">
//             Explore our wide range of products
//           </p>
//         </div>
//         <button
//           className="btn btn-sm btn-outline-primary rounded-pill px-4"
//           onClick={() => navigate("/categories")}
//         >
//           View All <i className="bi bi-arrow-right ms-1"></i>
//         </button>
//       </div>

//       {/* Scroll Buttons */}
//       {/* <button
//         className="btn btn-light rounded-circle shadow-lg position-absolute start-0 top-50 translate-middle-y d-none d-md-flex align-items-center justify-content-center z-3 ms-2 hover-lift"
//         onClick={() => scroll("left")}
//         style={{ width: 45, height: 45, border: "2px solid #e0e0e0" }}
//       >
//         <i className="bi bi-chevron-left fs-5"></i>
//       </button> */}
//       {/* <button
//         className="btn btn-light rounded-circle shadow-lg position-absolute end-0 top-50 translate-middle-y d-none d-md-flex align-items-center justify-content-center z-3 me-2 hover-lift"
//         onClick={() => scroll("right")}
//         style={{ width: 45, height: 45, border: "2px solid #e0e0e0" }}
//       >
//         <i className="bi bi-chevron-right fs-5"></i>
//       </button> */}

//       {/* Scrollable Container */}
//       <div
//         ref={scrollRef}
//         className="category-scroll-container pb-3"
//         onMouseEnter={() => setIsPaused(true)}
//         onMouseLeave={() => setIsPaused(false)}
//         style={{
//           display: "flex",
//           overflowX: "auto",
//           gap: "1.5rem",
//           paddingLeft: "1rem",
//           paddingRight: "1rem",
//           scrollbarWidth: "none",
//           msOverflowStyle: "none",
//           cursor: "grab",
//         }}
//       >
//         <style>{`.category-scroll-container::-webkit-scrollbar { display: none; }`}</style>

//         {duplicatedCategories.map((item, i) => {
//           const isActive = currentCheckedCategories.includes(item._id);
//           return (
//             <div
//               key={`${item._id}-${i}`}
//               className="category-item text-center flex-shrink-0 hover-lift"
//               style={{
//                 minWidth: "110px",
//                 cursor: "pointer",
//                 transform: isActive ? "scale(1.08)" : "none",
//                 transition: "all 0.3s ease",
//               }}
//               onClick={() => {
//                 onCategoryClick(item._id);
//                 toast.success(
//                   `${isActive ? "Removed" : "Added"} ${item.name} filter`
//                 );
//               }}
//             >
//               <div
//                 className="rounded-circle overflow-hidden shadow mx-auto mb-2 d-flex align-items-center justify-content-center position-relative"
//                 style={{
//                   width: "90px",
//                   height: "90px",
//                   border: isActive
//                     ? `4px solid ${item.color}`
//                     : "4px solid #f0f0f0",
//                   background: "#fff",
//                   transition: "all 0.3s ease",
//                 }}
//               >
//                 <img
//                   src={item.img}
//                   alt={item.name}
//                   style={{
//                     width: "100%",
//                     height: "100%",
//                     objectFit: "cover",
//                     filter: isActive ? "none" : "grayscale(30%)",
//                   }}
//                 />
//                 {isActive && (
//                   <div
//                     className="position-absolute top-0 end-0 rounded-circle d-flex align-items-center justify-content-center"
//                     style={{
//                       width: "24px",
//                       height: "24px",
//                       background: item.color,
//                       marginTop: "-4px",
//                       marginRight: "-4px",
//                     }}
//                   >
//                     <i
//                       className="bi bi-check-lg text-white"
//                       style={{ fontSize: "14px" }}
//                     ></i>
//                   </div>
//                 )}
//               </div>
//               <small
//                 className="fw-bold d-block"
//                 style={{
//                   color: isActive ? item.color : "#555",
//                   fontSize: "13px",
//                 }}
//               >
//                 {item.name}
//               </small>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// /* --- 3. ENHANCED PRODUCT GRID --- */
// const ProductGrid = ({ products, cart, setCart }) => {
//   const navigate = useNavigate();

//   const isInCart = (productId) => {
//     return cart.some((item) => item._id === productId);
//   };

//   return (
//     <div className="row g-4">
//       {products?.map((p) => {
//         const inCart = isInCart(p._id);
//         return (
//           <div key={p._id} className="col-6 col-md-4 col-lg-4">
//             <div className="card h-100 border-0 shadow-sm product-card">
//               <div
//                 className="position-relative overflow-hidden"
//                 style={{ paddingTop: "100%" }}
//               >
//                 <img
//                   src={`/api/v1/product/product-photo/${p._id}`}
//                   className="position-absolute top-0 start-0 w-100 h-100"
//                   style={{
//                     objectFit: "cover",
//                     transition: "transform 0.4s ease",
//                   }}
//                   alt={p.name}
//                   onError={(e) =>
//                     (e.target.src =
//                       "https://via.placeholder.com/300?text=Product")
//                   }
//                 />
//                 <div className="position-absolute top-0 end-0 m-2">
//                   <span className="badge bg-danger rounded-pill px-3 py-2 shadow">
//                     <i className="bi bi-fire me-1"></i> Sale
//                   </span>
//                 </div>
//               </div>
//               <div className="card-body p-3 d-flex flex-column">
//                 <h6 className="text-truncate mb-1 fw-bold">{p.name}</h6>
//                 <div className="d-flex align-items-center gap-2 mb-2">
//                   <span className="badge bg-light text-dark small">
//                     {p.category?.name}
//                   </span>
//                   <div className="text-warning small">
//                     <i className="bi bi-star-fill"></i>
//                     <i className="bi bi-star-fill"></i>
//                     <i className="bi bi-star-fill"></i>
//                     <i className="bi bi-star-fill"></i>
//                     <i className="bi bi-star-half"></i>
//                   </div>
//                 </div>
//                 <div className="d-flex align-items-center gap-2 mb-3">
//                   <span className="fs-5 fw-bold text-primary">₹{p.price}</span>
//                   <span className="text-muted text-decoration-line-through small">
//                     ₹{Math.floor(p.price * 1.3)}
//                   </span>
//                 </div>
//                 <div className="d-flex gap-2 mt-auto">
//                   <button
//                     className="btn btn-outline-primary btn-sm flex-grow-1 rounded-pill"
//                     onClick={() => navigate(`/product/${p.slug}`)}
//                   >
//                     <i className="bi bi-eye me-1"></i> View
//                   </button>
//                   <button
//                     className={`btn ${
//                       inCart ? "btn-success" : "btn-primary"
//                     } btn-sm rounded-circle d-flex align-items-center justify-content-center`}
//                     style={{ width: "38px", height: "38px" }}
//                     onClick={() => {
//                       if (!inCart) {
//                         setCart([...cart, p]);
//                         localStorage.setItem(
//                           "cart",
//                           JSON.stringify([...cart, p])
//                         );
//                         toast.success("Added to cart!");
//                       } else {
//                         toast.info("Already in cart");
//                       }
//                     }}
//                   >
//                     <i
//                       className={`bi ${
//                         inCart ? "bi-cart-check-fill" : "bi-cart-plus"
//                       } fs-6`}
//                     ></i>
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// /* --- 4. ENHANCED ABOUT & VIDEO --- */
// const AboutVideo = () => {
//   const videoContainerRef = useRef(null);
//   const [shouldPlay, setShouldPlay] = useState(false);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         setShouldPlay(entry.isIntersecting);
//       },
//       { threshold: 0.5 }
//     );

//     if (videoContainerRef.current) {
//       observer.observe(videoContainerRef.current);
//     }

//     return () => {
//       if (videoContainerRef.current)
//         observer.unobserve(videoContainerRef.current);
//     };
//   }, []);

//   const baseVideoUrl = "https://www.youtube.com/embed/wf4F2-9UXUo";
//   const params = `autoplay=${
//     shouldPlay ? 1 : 0
//   }&mute=1&controls=0&modestbranding=1&rel=0&showinfo=0&loop=1&playlist=wf4F2-9UXUo`;
//   const videoSrc = `${baseVideoUrl}?${params}`;

//   return (
//     <div
//       ref={videoContainerRef}
//       className="row align-items-center py-5 my-5 rounded-4 shadow-lg"
//       style={{
//         background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
//       }}
//     >
//       <div className="col-lg-6 px-5 mb-4 mb-lg-0 text-white">
//         <span className="badge bg-white text-primary mb-3 px-3 py-2">
//           Why Choose Us
//         </span>
//         <h2 className="fw-bold mb-4 display-6">Quality Meets Convenience</h2>
//         <p className="mb-4 opacity-90">
//           Experience the best shopping with our premium selection,
//           lightning-fast delivery, and secure payment options.
//         </p>
//         <div className="row g-3">
//           <div className="col-6">
//             <div
//               className="d-flex align-items-start gap-3 p-3 rounded-3"
//               style={{ background: "rgba(255,255,255,0.1)" }}
//             >
//               <i className="bi bi-truck fs-3"></i>
//               <div>
//                 <h6 className="mb-1">Fast Delivery</h6>
//                 <small className="opacity-75">
//                   Free shipping on orders over ₹500
//                 </small>
//               </div>
//             </div>
//           </div>
//           <div className="col-6">
//             <div
//               className="d-flex align-items-start gap-3 p-3 rounded-3"
//               style={{ background: "rgba(255,255,255,0.1)" }}
//             >
//               <i className="bi bi-shield-check fs-3"></i>
//               <div>
//                 <h6 className="mb-1">Secure Payment</h6>
//                 <small className="opacity-75">100% secure transactions</small>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="col-lg-6 px-5">
//         <div className="ratio ratio-16x9 rounded-4 overflow-hidden shadow-lg">
//           <iframe
//             src={videoSrc}
//             title="E-commerce Promotion Video"
//             frameBorder="0"
//             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//             allowFullScreen
//             style={{ pointerEvents: "none" }}
//           ></iframe>
//         </div>
//       </div>
//     </div>
//   );
// };

// /* --- MAIN HOME COMPONENT --- */
// const Home = () => {
//   const [cart, setCart] = useCart();
//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [checked, setChecked] = useState([]);
//   const [radio, setRadio] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [loading, setLoading] = useState(false);

//   // Fetching Logic
//   const getAllCategory = async () => {
//     try {
//       const { data } = await axios.get("/api/v1/category/get-category");
//       if (data?.success) setCategories(data.category);
//     } catch (error) {
//       console.log(error);
//     }
//   };
//   const getAllProducts = async () => {
//     try {
//       setLoading(true);
//       const { data } = await axios.get(`/api/v1/product/product-list/1`);
//       setLoading(false);
//       setProducts(data.products);
//     } catch (error) {
//       setLoading(false);
//       console.log(error);
//     }
//   };
//   const getTotal = async () => {
//     try {
//       const { data } = await axios.get("/api/v1/product/product-count");
//       setTotal(data?.total);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     getAllCategory();
//     getTotal();
//   }, []);

//   // Filtering Logic
//   const handleFilter = (value, id) => {
//     let all = [...checked];
//     if (value) all.push(id);
//     else all = all.filter((c) => c !== id);
//     setChecked(all);
//   };
//   const handleCategoryStripClick = (id) => {
//     let all = [...checked];
//     const index = all.indexOf(id);
//     if (index > -1) all.splice(index, 1);
//     else all.push(id);
//     setChecked(all);
//   };
//   useEffect(() => {
//     if (!checked.length && !radio.length) getAllProducts();
//   }, [checked.length, radio.length]);
//   useEffect(() => {
//     if (checked.length || radio.length) filterProduct();
//   }, [checked, radio]);

//   const filterProduct = async () => {
//     try {
//       setLoading(true);
//       const { data } = await axios.post("/api/v1/product/product-filters", {
//         checked,
//         radio,
//       });
//       setLoading(false);
//       setProducts(data?.products);
//     } catch (error) {
//       setLoading(false);
//       console.log(error);
//     }
//   };

//   return (
//     <Layout title="Home - Shop Now">
//       <style>{`
//                 @keyframes slideUp {
//                     from { opacity: 0; transform: translateY(30px); }
//                     to { opacity: 1; transform: translateY(0); }
//                 }
//                 .animate-slide-up {
//                     animation: slideUp 0.8s ease-out forwards;
//                     opacity: 0;
//                 }
//                 .hover-lift {
//                     transition: all 0.3s ease;
//                 }
//                 .hover-lift:hover {
//                     transform: translateY(-4px);
//                     box-shadow: 0 8px 20px rgba(0,0,0,0.15) !important;
//                 }
//                 .product-card {
//                     transition: all 0.3s ease;
//                     border-radius: 16px !important;
//                     overflow: hidden;
//                 }
//                 .product-card:hover {
//                     transform: translateY(-8px);
//                     box-shadow: 0 12px 28px rgba(0,0,0,0.15) !important;
//                 }
//                 .product-card:hover img {
//                     transform: scale(1.1);
//                 }
//                 .category-item:hover {
//                     transform: translateY(-5px) !important;
//                 }
//                 .filter-sidebar {
//                     background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
//                     border-radius: 20px !important;
//                     padding: 1.5rem !important;
//                 }
//             `}</style>

//       <HeroCarousel />

//       <div className="container mt-5 mb-5">
//         {/* Category Auto-Scroll Section */}
//         <CategoryStrip
//           categories={categories}
//           onCategoryClick={handleCategoryStripClick}
//           currentCheckedCategories={checked}
//         />

//         <div className="row mt-5">
//           {/* Enhanced Filters */}
//           <div className="col-lg-3 mb-4">
//             <div
//               className="card border-0 shadow-lg filter-sidebar sticky-top"
//               style={{ top: 20 }}
//             >
//               <div className="d-flex align-items-center gap-2 mb-4">
//                 <i className="bi bi-funnel-fill text-primary fs-4"></i>
//                 <h5 className="fw-bold mb-0">Filters</h5>
//               </div>

//               <div className="mb-4">
//                 <h6 className="fw-bold mb-3">
//                   <i className="bi bi-tags me-2"></i>Categories
//                 </h6>
//                 <div className="d-flex flex-column gap-2">
//                   {categories?.map((c) => (
//                     <label
//                       key={c._id}
//                       className="d-flex align-items-center gap-2 p-2 rounded hover-lift"
//                       style={{
//                         cursor: "pointer",
//                         background: checked.includes(c._id)
//                           ? "#e3f2fd"
//                           : "transparent",
//                       }}
//                     >
//                       <input
//                         className="form-check-input m-0"
//                         type="checkbox"
//                         checked={checked.includes(c._id)}
//                         onChange={(e) => handleFilter(e.target.checked, c._id)}
//                       />
//                       <span
//                         className={checked.includes(c._id) ? "fw-bold" : ""}
//                       >
//                         {c.name}
//                       </span>
//                     </label>
//                   ))}
//                 </div>
//               </div>

//               <div className="mb-4">
//                 <h6 className="fw-bold mb-3">
//                   <i className="bi bi-currency-rupee me-2"></i>Price Range
//                 </h6>
//                 <div className="d-flex flex-column gap-2">
//                   {Prices?.map((p) => (
//                     <label
//                       key={p._id}
//                       className="d-flex align-items-center gap-2 p-2 rounded hover-lift"
//                       style={{ cursor: "pointer" }}
//                     >
//                       <input
//                         className="form-check-input m-0"
//                         type="radio"
//                         name="price"
//                         onChange={() => setRadio(p.array)}
//                       />
//                       <span>{p.name}</span>
//                     </label>
//                   ))}
//                 </div>
//               </div>

//               <button
//                 className="btn btn-danger w-100 rounded-pill py-2 shadow hover-lift"
//                 onClick={() => {
//                   setChecked([]);
//                   setRadio([]);
//                 }}
//               >
//                 <i className="bi bi-x-circle me-2"></i>Reset All
//               </button>
//             </div>
//           </div>

//           {/* Products Display */}
//           <div className="col-lg-9">
//             <div className="d-flex justify-content-between align-items-center mb-4">
//               <div>
//                 <h4 className="fw-bold mb-1">
//                   {checked.length || radio.length
//                     ? "Filtered Results"
//                     : "All Products"}
//                 </h4>
//                 <p className="text-muted mb-0">
//                   <i className="bi bi-box-seam me-2"></i>
//                   {products.length} products found
//                 </p>
//               </div>
//             </div>

//             {loading ? (
//               <div className="text-center py-5">
//                 <div
//                   className="spinner-border text-primary"
//                   style={{ width: "3rem", height: "3rem" }}
//                 ></div>
//                 <p className="mt-3 text-muted">Loading products...</p>
//               </div>
//             ) : products.length > 0 ? (
//               <ProductGrid products={products} cart={cart} setCart={setCart} />
//             ) : (
//               <div className="text-center py-5">
//                 <i className="bi bi-inbox fs-1 text-muted mb-3 d-block"></i>
//                 <h4 className="text-muted mb-2">No products found</h4>
//                 <p className="text-muted">Try adjusting your filters</p>
//                 <button
//                   className="btn btn-primary rounded-pill mt-3"
//                   onClick={() => {
//                     setChecked([]);
//                     setRadio([]);
//                   }}
//                 >
//                   Clear Filters
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Video Section */}
//         <AboutVideo />
//       </div>
//     </Layout>
//   );
// };

// export default Home;

import React, { useEffect, useState, useRef } from "react";
import Layout from "../Components/Layout/Layout";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Prices } from "../Components/Layout/Prices";
import { useCart } from "../context/Cart";
import toast from "react-hot-toast";

/* --- HELPER: Consistent Category Styling --- */
const getCategoryAppearance = (index, category) => {
  const colors = [
    "#4A90E2",
    "#E91E63",
    "#9C27B0",
    "#FF9800",
    "#4CAF50",
    "#00BCD4",
    "#FF5722",
    "#607D8B",
  ];
  const dummyImages = [
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=150&q=80",
    "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=150&q=80",
    "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=150&q=80",
    "https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=150&q=80",
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=150&q=80",
    "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=150&q=80",
    "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=150&q=80",
    "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=150&q=80",
  ];

  const indexWrapped = index % colors.length;
  return {
    color: category.color || colors[indexWrapped],
    img: category.image || dummyImages[indexWrapped],
  };
};

/* --- 1. ENHANCED HERO CAROUSEL --- */
const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=500&fit=crop",
      title: "Summer Collection",
      subtitle: "Up to 50% Off on Selected Items",
      cta: "Shop Now",
    },
    {
      img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=500&fit=crop",
      title: "New Arrivals",
      subtitle: "Discover Trending Products",
      cta: "Explore Now",
    },
    {
      img: "https://cdn.shopify.com/s/files/1/0619/1372/7172/files/3_965005bf-68fd-4752-bd68-b65dfc72738f_1024x1024.png?v=1665829746",
      title: "Electronics",
      subtitle: "Discover Trending Products",
      cta: "Explore Now",
    },
    {
      img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=500&fit=crop",
      title: "New Arrivals",
      subtitle: "Discover Trending Products",
      cta: "Explore Now",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div
      className="hero-carousel position-relative"
      style={{ height: "clamp(350px, 55vh, 550px)", overflow: "hidden" }}
    >
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className="position-absolute w-100 h-100"
          style={{
            opacity: currentSlide === idx ? 1 : 0,
            transition: "opacity 1s ease-in-out",
            pointerEvents: currentSlide === idx ? "auto" : "none",
            zIndex: currentSlide === idx ? 1 : 0,
          }}
        >
          <img
            src={slide.img}
            alt={slide.title}
            className="w-100 h-100"
            style={{ objectFit: "cover" }}
          />
          <div
            className="position-absolute top-0 start-0 w-100 h-100"
            style={{ background: slide.gradient }}
          ></div>
          <div
            className="position-absolute top-50 start-50 translate-middle text-center text-white px-3"
            style={{ zIndex: 2, maxWidth: "800px" }}
          >
            <h1 className="display-3 fw-bold mb-3 animate-slide-up">
              {slide.title}
            </h1>
            <p
              className="fs-4 mb-4 animate-slide-up"
              style={{ animationDelay: "0.2s" }}
            >
              {slide.subtitle}
            </p>
            <button
              className="btn btn-light btn-lg px-5 py-3 rounded-pill shadow-lg hover-lift animate-slide-up"
              style={{ animationDelay: "0.4s" }}
            >
              {slide.cta} <i className="bi bi-arrow-right ms-2"></i>
            </button>
          </div>
        </div>
      ))}

      {/* Slide Indicators */}
      <div
        className="position-absolute bottom-0 start-50 translate-middle-x mb-4 d-flex gap-2"
        style={{ zIndex: 2 }}
      >
        {slides.map((_, idx) => (
          <button
            key={idx}
            className="border-0 rounded-pill"
            style={{
              width: currentSlide === idx ? "30px" : "10px",
              height: "10px",
              background:
                currentSlide === idx ? "white" : "rgba(255,255,255,0.5)",
              transition: "all 0.3s",
              cursor: "pointer",
            }}
            onClick={() => setCurrentSlide(idx)}
          />
        ))}
      </div>
    </div>
  );
};

/* --- 2. AUTO-SCROLLING CATEGORY STRIP --- */
const CategoryStrip = ({
  categories,
  onCategoryClick,
  currentCheckedCategories,
}) => {
  const navigate = useNavigate();
  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  const dummyCategories = [
    { _id: "d1", name: "Mobiles" },
    { _id: "d2", name: "Fashion" },
    { _id: "d3", name: "Electronics" },
    { _id: "d4", name: "Home" },
    { _id: "d5", name: "Beauty" },
    { _id: "d6", name: "Sports" },
  ];

  const displayCategories = (
    categories && categories.length > 0 ? categories : dummyCategories
  ).map((c, i) => ({ ...c, ...getCategoryAppearance(i, c) }));

  // Duplicate categories for seamless infinite scroll
  const duplicatedCategories = [
    ...displayCategories,
    ...displayCategories,
    ...displayCategories,
  ];

  // Auto-scroll effect
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollInterval;

    const startScrolling = () => {
      scrollInterval = setInterval(() => {
        if (!isPaused && scrollContainer) {
          scrollContainer.scrollLeft += 1;

          // Reset to beginning for infinite scroll
          const maxScroll = scrollContainer.scrollWidth / 3;
          if (scrollContainer.scrollLeft >= maxScroll) {
            scrollContainer.scrollLeft = 0;
          }
        }
      }, 20);
    };

    startScrolling();

    return () => {
      if (scrollInterval) clearInterval(scrollInterval);
    };
  }, [isPaused]);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -250 : 250;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="category-strip-section py-4 position-relative">
      <div className="d-flex justify-content-between align-items-center mb-4 px-2">
        <div>
          <h3 className="fw-bold mb-1">Shop by Category</h3>
          <p className="text-muted small mb-0">
            Explore our wide range of products
          </p>
        </div>
        <button
          className="btn btn-sm btn-outline-primary rounded-pill px-4"
          onClick={() => navigate("/categories")}
        >
          View All <i className="bi bi-arrow-right ms-1"></i>
        </button>
      </div>

      {/* Scrollable Container */}
      <div
        ref={scrollRef}
        className="category-scroll-container pb-3"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        style={{
          display: "flex",
          overflowX: "auto",
          gap: "1.5rem",
          paddingLeft: "1rem",
          paddingRight: "1rem",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          cursor: "grab",
        }}
      >
        <style>{`.category-scroll-container::-webkit-scrollbar { display: none; }`}</style>

        {duplicatedCategories.map((item, i) => {
          const isActive = currentCheckedCategories.includes(item._id);
          return (
            <div
              key={`${item._id}-${i}`}
              className="category-item text-center flex-shrink-0 hover-lift"
              style={{
                minWidth: "110px",
                cursor: "pointer",
                transform: isActive ? "scale(1.08)" : "none",
                transition: "all 0.3s ease",
              }}
              onClick={() => {
                onCategoryClick(item._id);
                toast.success(
                  `${isActive ? "Removed" : "Added"} ${item.name} filter`
                );
              }}
            >
              <div
                className="rounded-circle overflow-hidden shadow mx-auto mb-2 d-flex align-items-center justify-content-center position-relative"
                style={{
                  width: "90px",
                  height: "90px",
                  border: isActive
                    ? `4px solid ${item.color}`
                    : "4px solid #f0f0f0",
                  background: "#fff",
                  transition: "all 0.3s ease",
                }}
              >
                <img
                  src={item.img}
                  alt={item.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    filter: isActive ? "none" : "grayscale(30%)",
                  }}
                />
                {isActive && (
                  <div
                    className="position-absolute top-0 end-0 rounded-circle d-flex align-items-center justify-content-center"
                    style={{
                      width: "24px",
                      height: "24px",
                      background: item.color,
                      marginTop: "-4px",
                      marginRight: "-4px",
                    }}
                  >
                    <i
                      className="bi bi-check-lg text-white"
                      style={{ fontSize: "14px" }}
                    ></i>
                  </div>
                )}
              </div>
              <small
                className="fw-bold d-block"
                style={{
                  color: isActive ? item.color : "#555",
                  fontSize: "13px",
                }}
              >
                {item.name}
              </small>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* --- 3. ENHANCED PRODUCT GRID --- */
const ProductGrid = ({ products }) => {
  const navigate = useNavigate();
  const [cart, setCart] = useCart();

  const isInCart = (productId) => {
    return cart?.some((item) => item._id === productId) || false;
  };

  const handleAddToCart = (product) => {
    if (isInCart(product._id)) {
      toast.error(`${product.name} is already in your cart!`);
      return;
    }

    try {
      const updatedCart = [...cart, product];
      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      toast.success(`${product.name} added to cart!`);
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("Failed to add item to cart");
    }
  };

  return (
    <div className="row g-4">
      {products?.map((p) => {
        const inCart = isInCart(p._id);
        return (
          <div key={p._id} className="col-6 col-md-4 col-lg-4">
            <div className="card h-100 border-0 shadow-sm product-card">
              <div
                className="position-relative overflow-hidden"
                style={{ paddingTop: "100%" }}
              >
                <img
                  src={`/api/v1/product/product-photo/${p._id}`}
                  className="position-absolute top-0 start-0 w-100 h-100"
                  style={{
                    objectFit: "cover",
                    transition: "transform 0.4s ease",
                  }}
                  alt={p.name}
                  onError={(e) =>
                    (e.target.src =
                      "https://via.placeholder.com/300?text=Product")
                  }
                />
                <div className="position-absolute top-0 end-0 m-2">
                  <span className="badge bg-danger rounded-pill px-3 py-2 shadow">
                    <i className="bi bi-fire me-1"></i> Sale
                  </span>
                </div>
              </div>
              <div className="card-body p-3 d-flex flex-column">
                <h6 className="text-truncate mb-1 fw-bold">{p.name}</h6>
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-light text-dark small">
                    {p.category?.name}
                  </span>
                  <div className="text-warning small">
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-half"></i>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-2 mb-3">
                  <span className="fs-5 fw-bold text-primary">₹{p.price}</span>
                  <span className="text-muted text-decoration-line-through small">
                    ₹{Math.floor(p.price * 1.3)}
                  </span>
                </div>
                <div className="d-flex gap-2 mt-auto">
                  <button
                    className="btn btn-outline-primary btn-sm flex-grow-1 rounded-pill"
                    onClick={() => navigate(`/product/${p.slug}`)}
                  >
                    <i className="bi bi-eye me-1"></i> View
                  </button>
                  <button
                    className={`btn ${
                      inCart ? "btn-success" : "btn-primary"
                    } btn-sm rounded-pill d-flex align-items-center justify-content-center flex-shrink-0 hover-lift`}
                    style={{
                      minWidth: "110px",
                      height: "38px",
                      position: "relative",
                      overflow: "hidden",
                    }}
                    onClick={() => handleAddToCart(p)}
                    disabled={inCart}
                  >
                    {inCart ? (
                      <>
                        <i className="bi bi-check-circle-fill me-2"></i>
                        In Cart
                      </>
                    ) : (
                      <>
                        <i className="bi bi-cart-plus me-2"></i>
                        Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* --- 4. ENHANCED ABOUT & VIDEO --- */
const AboutVideo = () => {
  const videoContainerRef = useRef(null);
  const [shouldPlay, setShouldPlay] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShouldPlay(entry.isIntersecting);
      },
      { threshold: 0.5 }
    );

    if (videoContainerRef.current) {
      observer.observe(videoContainerRef.current);
    }

    return () => {
      if (videoContainerRef.current)
        observer.unobserve(videoContainerRef.current);
    };
  }, []);

  const baseVideoUrl = "https://www.youtube.com/embed/wf4F2-9UXUo";
  const params = `autoplay=${
    shouldPlay ? 1 : 0
  }&mute=1&controls=0&modestbranding=1&rel=0&showinfo=0&loop=1&playlist=wf4F2-9UXUo`;
  const videoSrc = `${baseVideoUrl}?${params}`;

  return (
    <div
      ref={videoContainerRef}
      className="row align-items-center py-5 my-5 rounded-4 shadow-lg"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      <div className="col-lg-6 px-5 mb-4 mb-lg-0 text-white">
        <span className="badge bg-white text-primary mb-3 px-3 py-2">
          Why Choose Us
        </span>
        <h2 className="fw-bold mb-4 display-6">Quality Meets Convenience</h2>
        <p className="mb-4 opacity-90">
          Experience the best shopping with our premium selection,
          lightning-fast delivery, and secure payment options.
        </p>
        <div className="row g-3">
          <div className="col-6">
            <div
              className="d-flex align-items-start gap-3 p-3 rounded-3"
              style={{ background: "rgba(255,255,255,0.1)" }}
            >
              <i className="bi bi-truck fs-3"></i>
              <div>
                <h6 className="mb-1">Fast Delivery</h6>
                <small className="opacity-75">
                  Free shipping on orders over ₹500
                </small>
              </div>
            </div>
          </div>
          <div className="col-6">
            <div
              className="d-flex align-items-start gap-3 p-3 rounded-3"
              style={{ background: "rgba(255,255,255,0.1)" }}
            >
              <i className="bi bi-shield-check fs-3"></i>
              <div>
                <h6 className="mb-1">Secure Payment</h6>
                <small className="opacity-75">100% secure transactions</small>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-6 px-5">
        <div className="ratio ratio-16x9 rounded-4 overflow-hidden shadow-lg">
          <iframe
            src={videoSrc}
            title="E-commerce Promotion Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ pointerEvents: "none" }}
          ></iframe>
        </div>
      </div>
    </div>
  );
};

/* --- RESPONSIVE FILTER SIDEBAR --- */
const FilterSidebar = ({
  categories,
  checked,
  setChecked,
  radio,
  setRadio,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(window.innerWidth < 992);

  useEffect(() => {
    const handleResize = () => {
      setIsCollapsed(window.innerWidth < 992);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleFilter = (value, id) => {
    let all = [...checked];
    if (value) all.push(id);
    else all = all.filter((c) => c !== id);
    setChecked(all);
  };

  return (
    <div className="col-lg-3 mb-4">
      {/* Mobile Filter Toggle */}
      <button
        className="btn btn-primary w-100 d-lg-none mb-3 rounded-pill d-flex align-items-center justify-content-center"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        <i
          className={`bi bi-${isCollapsed ? "funnel" : "funnel-fill"} me-2`}
        ></i>
        {isCollapsed ? "Show Filters" : "Hide Filters"}
        <i className={`bi bi-chevron-${isCollapsed ? "down" : "up"} ms-2`}></i>
      </button>

      {/* Filter Content */}
      <div
        className={`card border-0 shadow-lg filter-sidebar sticky-lg-top ${
          isCollapsed ? "d-none d-lg-block" : ""
        }`}
        style={{
          top: 20,
          maxHeight: "calc(100vh - 100px)",
          overflowY: "auto",
        }}
      >
        <div className="d-flex align-items-center justify-content-between gap-2 mb-4">
          <div className="d-flex align-items-center gap-2">
            <i className="bi bi-funnel-fill text-primary fs-4"></i>
            <h5 className="fw-bold mb-0">Filters</h5>
          </div>
          <span className="badge bg-primary rounded-pill">
            {checked.length + (radio.length ? 1 : 0)} active
          </span>
        </div>

        {/* Categories Filter */}
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h6 className="fw-bold mb-0">
              <i className="bi bi-tags me-2"></i>Categories
            </h6>
            {checked.length > 0 && (
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => setChecked([])}
              >
                Clear
              </button>
            )}
          </div>
          <div className="d-flex flex-column gap-2">
            {categories?.map((c) => (
              <label
                key={c._id}
                className="d-flex align-items-center gap-2 p-2 rounded hover-lift"
                style={{
                  cursor: "pointer",
                  background: checked.includes(c._id)
                    ? "#e3f2fd"
                    : "transparent",
                }}
              >
                <input
                  className="form-check-input m-0"
                  type="checkbox"
                  checked={checked.includes(c._id)}
                  onChange={(e) => handleFilter(e.target.checked, c._id)}
                />
                <span
                  className={`flex-grow-1 ${
                    checked.includes(c._id) ? "fw-bold" : ""
                  }`}
                >
                  {c.name}
                </span>
                {checked.includes(c._id) && (
                  <i className="bi bi-check-circle-fill text-primary"></i>
                )}
              </label>
            ))}
          </div>
        </div>

        {/* Price Filter */}
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h6 className="fw-bold mb-0">
              <i className="bi bi-currency-rupee me-2"></i>Price Range
            </h6>
            {radio.length > 0 && (
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => setRadio([])}
              >
                Clear
              </button>
            )}
          </div>
          <div className="d-flex flex-column gap-2">
            {Prices?.map((p) => (
              <label
                key={p._id}
                className="d-flex align-items-center gap-2 p-2 rounded hover-lift"
                style={{
                  cursor: "pointer",
                  background:
                    radio[0] === p.array[0] && radio[1] === p.array[1]
                      ? "#e3f2fd"
                      : "transparent",
                }}
              >
                <input
                  className="form-check-input m-0"
                  type="radio"
                  name="price"
                  checked={radio[0] === p.array[0] && radio[1] === p.array[1]}
                  onChange={() => setRadio(p.array)}
                />
                <span className="flex-grow-1">{p.name}</span>
                {radio[0] === p.array[0] && radio[1] === p.array[1] && (
                  <i className="bi bi-check-circle-fill text-primary"></i>
                )}
              </label>
            ))}
          </div>
        </div>

        {/* Reset Button */}
        <button
          className="btn btn-danger w-100 rounded-pill py-2 shadow hover-lift"
          onClick={() => {
            setChecked([]);
            setRadio([]);
            toast.success("Filters cleared!");
          }}
          disabled={!checked.length && !radio.length}
        >
          <i className="bi bi-x-circle me-2"></i>Reset All Filters
        </button>
      </div>
    </div>
  );
};

/* --- MAIN HOME COMPONENT --- */
const Home = () => {
  const [cart, setCart] = useCart();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [checked, setChecked] = useState([]);
  const [radio, setRadio] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Fetching Logic
  const getAllCategory = async () => {
    try {
      const { data } = await axios.get("/api/v1/category/get-category");
      if (data?.success) setCategories(data.category);
    } catch (error) {
      console.log(error);
    }
  };

  const getAllProducts = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`/api/v1/product/product-list/1`);
      setLoading(false);
      setProducts(data.products);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };

  const getTotal = async () => {
    try {
      const { data } = await axios.get("/api/v1/product/product-count");
      setTotal(data?.total);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllCategory();
    getTotal();
    getAllProducts();
  }, []);

  // Filtering Logic
  const handleCategoryStripClick = (id) => {
    let all = [...checked];
    const index = all.indexOf(id);
    if (index > -1) all.splice(index, 1);
    else all.push(id);
    setChecked(all);
  };

  useEffect(() => {
    if (!checked.length && !radio.length) {
      getAllProducts();
    }
  }, [checked.length, radio.length]);

  useEffect(() => {
    if (checked.length || radio.length) {
      filterProduct();
    }
  }, [checked, radio]);

  const filterProduct = async () => {
    try {
      setLoading(true);
      const { data } = await axios.post("/api/v1/product/product-filters", {
        checked,
        radio,
      });
      setLoading(false);
      setProducts(data?.products);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };

  return (
    <Layout title="Home - Shop Now">
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slideUp 0.8s ease-out forwards;
          opacity: 0;
        }
        .hover-lift {
          transition: all 0.3s ease;
        }
        .hover-lift:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.15) !important;
        }
        .product-card {
          transition: all 0.3s ease;
          border-radius: 16px !important;
          overflow: hidden;
        }
        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 28px rgba(0,0,0,0.15) !important;
        }
        .product-card:hover img {
          transform: scale(1.1);
        }
        .category-item:hover {
          transform: translateY(-5px) !important;
        }
        .filter-sidebar {
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          border-radius: 20px !important;
          padding: 1.5rem !important;
        }
        .filter-sidebar::-webkit-scrollbar {
          width: 6px;
        }
        .filter-sidebar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .filter-sidebar::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 10px;
        }
        .filter-sidebar::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
        
        /* Responsive adjustments */
        @media (max-width: 768px) {
          .product-card .btn {
            font-size: 0.8rem;
            padding: 0.25rem 0.5rem;
          }
          .hero-carousel h1 {
            font-size: 2rem !important;
          }
          .hero-carousel p {
            font-size: 1rem !important;
          }
        }
        
        @media (max-width: 576px) {
          .hero-carousel {
            height: 300px !important;
          }
          .category-item {
            min-width: 85px !important;
          }
          .category-item div {
            width: 70px !important;
            height: 70px !important;
          }
        }
      `}</style>

      <HeroCarousel />

      <div className="container mt-5 mb-5">
        {/* Category Auto-Scroll Section */}
        <CategoryStrip
          categories={categories}
          onCategoryClick={handleCategoryStripClick}
          currentCheckedCategories={checked}
        />

        <div className="row mt-5">
          {/* Responsive Filter Sidebar */}
          <FilterSidebar
            categories={categories}
            checked={checked}
            setChecked={setChecked}
            radio={radio}
            setRadio={setRadio}
          />

          {/* Products Display */}
          <div className="col-lg-9">
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
              <div>
                <h4 className="fw-bold mb-1">
                  {checked.length || radio.length
                    ? "Filtered Results"
                    : "All Products"}
                </h4>
                <p className="text-muted mb-0">
                  <i className="bi bi-box-seam me-2"></i>
                  {products.length} of {total} products
                  {checked.length > 0 &&
                    ` • ${checked.length} category filter${
                      checked.length > 1 ? "s" : ""
                    }`}
                  {radio.length > 0 && " • Price filter active"}
                </p>
              </div>

              {/* Mobile View Toggle Button */}
              <button
                className="btn btn-outline-primary d-lg-none"
                onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              >
                <i
                  className={`bi bi-${
                    mobileFiltersOpen ? "grid" : "list"
                  } me-2`}
                ></i>
                {mobileFiltersOpen ? "Grid View" : "List View"}
              </button>
            </div>

            {loading ? (
              <div className="text-center py-5">
                <div
                  className="spinner-border text-primary"
                  style={{ width: "3rem", height: "3rem" }}
                ></div>
                <p className="mt-3 text-muted">Loading products...</p>
              </div>
            ) : products.length > 0 ? (
              <ProductGrid products={products} />
            ) : (
              <div className="text-center py-5">
                <i className="bi bi-inbox fs-1 text-muted mb-3 d-block"></i>
                <h4 className="text-muted mb-2">No products found</h4>
                <p className="text-muted">Try adjusting your filters</p>
                <button
                  className="btn btn-primary rounded-pill mt-3"
                  onClick={() => {
                    setChecked([]);
                    setRadio([]);
                    toast.success("Filters cleared!");
                  }}
                >
                  <i className="bi bi-funnel me-2"></i>Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Video Section */}
        <AboutVideo />
      </div>
    </Layout>
  );
};

export default Home;