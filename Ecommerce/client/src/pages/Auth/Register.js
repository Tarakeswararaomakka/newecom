// // // // // // import React, { useState } from "react";
// // // // // // import axios from "axios";


// // // // // // import Layout from "../../Components/Layout/Layout";
// // // // // // import { useNavigate } from "react-router-dom";
// // // // // // import { toast } from "react-hot-toast";


// // // // // // const Register = () => {
// // // // // //   const [name, setName] = useState("");
// // // // // //   const [email, setEmail] = useState("");
// // // // // //   const [password, setPassword] = useState("");
// // // // // //   const [phone, setPhone] = useState("");
// // // // // //   const [address, setAddress] = useState("");
// // // // // //   const [answer, setAnswer] = useState("");
// // // // // //   const navigate = useNavigate();

// // // // // //   const handleSubmit = async (e) => {
// // // // // //     e.preventDefault();
// // // // // //     try {
// // // // // //       const res = await axios.post("/api/v1/auth/register", {
// // // // // //         name,
// // // // // //         email,
// // // // // //         password,
// // // // // //         phone,
// // // // // //         address,
// // // // // //         answer,
// // // // // //       });
// // // // // //       if (res.data?.success) {
// // // // // //         toast.success(res.data.message);
// // // // // //         setTimeout(() => navigate("/login"), 1500);
// // // // // //       } else {
// // // // // //         toast.error(res.data.message);
// // // // // //       }
// // // // // //     } catch (error) {
// // // // // //       toast.error("Something went wrong!");
// // // // // //     }
// // // // // //   };

// // // // // //   return (
// // // // // //     <Layout title="Register">
// // // // // //       <div className="register-container">
// // // // // //         <form className="register-card" onSubmit={handleSubmit}>
// // // // // //           <h2>Create Account</h2>

// // // // // //           <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
// // // // // //           <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required />
// // // // // //           <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
// // // // // //           <input type="text" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} required />
// // // // // //           <input type="text" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} required />

// // // // // //           <input
// // // // // //             type="text"
// // // // // //             placeholder="Security Question: Best Friend Name?"
// // // // // //             value={answer}
// // // // // //             onChange={(e) => setAnswer(e.target.value)}
// // // // // //             required
// // // // // //           />

// // // // // //           <button type="submit">Register</button>

// // // // // //           <p className="login-text">
// // // // // //             Already have an account? <span onClick={() => navigate("/login")}>Login</span>
// // // // // //           </p>
// // // // // //         </form>
// // // // // //       </div>
// // // // // //     </Layout>
// // // // // //   );
// // // // // // };

// // // // // // export default Register;


// // // // // import React, { useState } from "react";
// // // // // import Layout from "../../Components/Layout/Layout";
// // // // // import axios from "axios";
// // // // // import { useNavigate } from "react-router-dom";
// // // // // import toast from "react-hot-toast";

// // // // // const Register = () => {
// // // // //   const [name, setName] = useState("");
// // // // //   const [email, setEmail] = useState("");
// // // // //   const [password, setPassword] = useState("");
// // // // //   const [phone, setPhone] = useState("");
// // // // //   const [address, setAddress] = useState("");
// // // // //   const [answer, setAnswer] = useState("");
// // // // //   const navigate = useNavigate();

// // // // //   // form function
// // // // //   const handleSubmit = async (e) => {
// // // // //     e.preventDefault();
// // // // //     try {
// // // // //       const res = await axios.post("/api/v1/auth/register", {
// // // // //         name,
// // // // //         email,
// // // // //         password,
// // // // //         phone,
// // // // //         address,
// // // // //         answer,
// // // // //         role: 1,
// // // // //       });

// // // // //       if (res && res.data.success) {
// // // // //         toast.success(res.data && res.data.message);
// // // // //         navigate("/login");
// // // // //       } else {
// // // // //         toast.error(res.data.message);
// // // // //       }
// // // // //     } catch (error) {
// // // // //       console.log(error);
// // // // //       toast.error("Something went wrong");
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <Layout title="Register - Ecommer App">
// // // // //       <div className="form-container" style={{ minHeight: "90vh" }}>
// // // // //         <form onSubmit={handleSubmit}>
// // // // //           <h4 className="title">REGISTER FORM</h4>
// // // // //           <div className="mb-3">
// // // // //             <input
// // // // //               type="text"
// // // // //               value={name}
// // // // //               onChange={(e) => setName(e.target.value)}
// // // // //               className="form-control"
// // // // //               id="exampleInputEmail1"
// // // // //               placeholder="Enter Your Name"
// // // // //               required
// // // // //               autoFocus
// // // // //             />
// // // // //           </div>
// // // // //           <div className="mb-3">
// // // // //             <input
// // // // //               type="email"
// // // // //               value={email}
// // // // //               onChange={(e) => setEmail(e.target.value)}
// // // // //               className="form-control"
// // // // //               id="exampleInputEmail1"
// // // // //               placeholder="Enter Your Email "
// // // // //               required
// // // // //             />
// // // // //           </div>
// // // // //           <div className="mb-3">
// // // // //             <input
// // // // //               type="password"
// // // // //               value={password}
// // // // //               onChange={(e) => setPassword(e.target.value)}
// // // // //               className="form-control"
// // // // //               id="exampleInputPassword1"
// // // // //               placeholder="Enter Your Password"
// // // // //               required
// // // // //             />
// // // // //           </div>
// // // // //           <div className="mb-3">
// // // // //             <input
// // // // //               type="text"
// // // // //               value={phone}
// // // // //               onChange={(e) => setPhone(e.target.value)}
// // // // //               className="form-control"
// // // // //               id="exampleInputEmail1"
// // // // //               placeholder="Enter Your Phone"
// // // // //               required
// // // // //             />
// // // // //           </div>
// // // // //           <div className="mb-3">
// // // // //             <input
// // // // //               type="text"
// // // // //               value={address}
// // // // //               onChange={(e) => setAddress(e.target.value)}
// // // // //               className="form-control"
// // // // //               id="exampleInputEmail1"
// // // // //               placeholder="Enter Your Address"
// // // // //               required
// // // // //             />
// // // // //           </div>
// // // // //           <div className="mb-3">
// // // // //             <input
// // // // //               type="text"
// // // // //               value={answer}
// // // // //               onChange={(e) => setAnswer(e.target.value)}
// // // // //               className="form-control"
// // // // //               id="exampleInputEmail1"
// // // // //               placeholder="What is Your Favorite sports"
// // // // //               required
// // // // //             />
// // // // //           </div>
// // // // //           <button type="submit" className="btn btn-primary">
// // // // //             REGISTER
// // // // //           </button>
// // // // //         </form>
// // // // //       </div>
// // // // //     </Layout>
// // // // //   );
// // // // // };

// // // // // export default Register;

// // // // import React, { useState } from "react";
// // // // import Layout from "../../Components/Layout/Layout";
// // // // import axios from "axios";
// // // // import { useNavigate } from "react-router-dom";
// // // // import toast from "react-hot-toast";

// // // // const Register = () => {
// // // //   const [name, setName] = useState("");
// // // //   const [email, setEmail] = useState("");
// // // //   const [password, setPassword] = useState("");
// // // //   const [phone, setPhone] = useState("");
// // // //   const [address, setAddress] = useState("");
// // // //   const [answer, setAnswer] = useState("");
// // // //   const navigate = useNavigate();

// // // //   const handleSubmit = async (e) => {
// // // //     e.preventDefault();
// // // //     try {
// // // //       const res = await axios.post("/api/v1/auth/register", {
// // // //         name,
// // // //         email,
// // // //         password,
// // // //         phone,
// // // //         address,
// // // //         answer,
// // // //       });

// // // //       if (res.data.success) {
// // // //         toast.success(res.data.message);
// // // //         navigate("/login");
// // // //       } else {
// // // //         toast.error(res.data.message);
// // // //       }
// // // //     } catch (error) {
// // // //       toast.error("Something went wrong");
// // // //     }
// // // //   };

// // // //   return (
// // // //     <Layout title="Register - Ecom App">
// // // //       <div className="form-container" style={{ minHeight: "90vh" }}>
// // // //         <form onSubmit={handleSubmit}>
// // // //           <h4 className="title">REGISTER FORM</h4>
// // // //           <input
// // // //             type="text"
// // // //             value={name}
// // // //             onChange={(e) => setName(e.target.value)}
// // // //             placeholder="Name"
// // // //             required
// // // //           />
// // // //           <input
// // // //             type="email"
// // // //             value={email}
// // // //             onChange={(e) => setEmail(e.target.value)}
// // // //             placeholder="Email"
// // // //             required
// // // //           />
// // // //           <input
// // // //             type="password"
// // // //             value={password}
// // // //             onChange={(e) => setPassword(e.target.value)}
// // // //             placeholder="Password"
// // // //             required
// // // //           />
// // // //           <input
// // // //             type="text"
// // // //             value={phone}
// // // //             onChange={(e) => setPhone(e.target.value)}
// // // //             placeholder="Phone"
// // // //             required
// // // //           />
// // // //           <input
// // // //             type="text"
// // // //             value={address}
// // // //             onChange={(e) => setAddress(e.target.value)}
// // // //             placeholder="Address"
// // // //             required
// // // //           />
// // // //           <input
// // // //             type="text"
// // // //             value={answer}
// // // //             onChange={(e) => setAnswer(e.target.value)}
// // // //             placeholder="Favorite sport"
// // // //             required
// // // //           />
// // // //           <button type="submit">REGISTER</button>
// // // //         </form>
// // // //       </div>
// // // //     </Layout>
// // // //   );
// // // // };

// // // // export default Register;
// // // import React, { useState } from "react";
// // // import Layout from "../../Components/Layout/Layout";
// // // import axios from "axios";
// // // import { useNavigate } from "react-router-dom";
// // // import toast from "react-hot-toast";

// // // const Register = () => {
// // //   const [name, setName] = useState("");
// // //   const [email, setEmail] = useState("");
// // //   const [password, setPassword] = useState("");
// // //   const [phone, setPhone] = useState("");
// // //   const [address, setAddress] = useState("");
// // //   const [answer, setAnswer] = useState("");
// // //   const navigate = useNavigate();

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     try {
// // //       const res = await axios.post("/api/v1/auth/register", {
// // //         name,
// // //         email,
// // //         password,
// // //         phone,
// // //         address,
// // //         answer,
// // //       });

// // //       if (res.data.success) {
// // //         toast.success(res.data.message);
// // //         navigate("/login");
// // //       } else {
// // //         toast.error(res.data.message);
// // //       }
// // //     } catch (error) {
// // //       const errorMessage = error.response?.data?.message || "Something went wrong during registration.";
// // //       toast.error(errorMessage);
// // //     }
// // //   };

// // //   // REUSABLE INPUT CLASS: Clean borders, sophisticated focus effect
// // //   const inputClass = "w-full px-4 py-3 text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl transition duration-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-inner placeholder-gray-500 dark:placeholder-gray-400";

// // //   // REUSABLE LABEL CLASS: Slightly smaller, clean font
// // //   const labelClass = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 tracking-wide";

// // //   return (
// // //     <Layout title="Register - Ecom App">
// // //       {/* PERFECTED BACKGROUND: Full-screen height, dark-mode ready, centered content */}
// // //       <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-100 dark:bg-gray-950 transition-colors duration-500">
        
// // //         {/* FORM CARD: Modern, large shadow, rounded corners, full dark mode support */}
// // //         <form 
// // //           className="w-full max-w-lg p-10 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl shadow-gray-400/30 dark:shadow-indigo-500/10 transform transition-all duration-700 hover:shadow-indigo-500/20" 
// // //           onSubmit={handleSubmit}
// // //         >
          
// // //           {/* TITLE: Bold, slightly spaced out, elegant font */}
// // //           <h4 className="text-4xl font-extrabold text-gray-900 dark:text-gray-100 text-center mb-10 tracking-tight">
// // //             CREATE YOUR ACCOUNT
// // //           </h4>

// // //           {/* INPUT GRID: Two columns for desktop, stack for mobile for a cleaner look */}
// // //           <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
            
// // //             {/* Name */}
// // //             <div>
// // //               <label htmlFor="name" className={labelClass}>Full Name</label>
// // //               <input
// // //                 id="name"
// // //                 type="text"
// // //                 value={name}
// // //                 onChange={(e) => setName(e.target.value)}
// // //                 placeholder="John Doe"
// // //                 className={inputClass}
// // //                 required
// // //               />
// // //             </div>
            
// // //             {/* Email */}
// // //             <div>
// // //               <label htmlFor="email" className={labelClass}>Email Address</label>
// // //               <input
// // //                 id="email"
// // //                 type="email"
// // //                 value={email}
// // //                 onChange={(e) => setEmail(e.target.value)}
// // //                 placeholder="you@example.com"
// // //                 className={inputClass}
// // //                 required
// // //               />
// // //             </div>
            
// // //             {/* Password */}
// // //             <div>
// // //               <label htmlFor="password" className={labelClass}>Password</label>
// // //               <input
// // //                 id="password"
// // //                 type="password"
// // //                 value={password}
// // //                 onChange={(e) => setPassword(e.target.value)}
// // //                 placeholder="********"
// // //                 className={inputClass}
// // //                 required
// // //               />
// // //             </div>
            
// // //             {/* Phone */}
// // //             <div>
// // //               <label htmlFor="phone" className={labelClass}>Phone Number</label>
// // //               <input
// // //                 id="phone"
// // //                 type="text"
// // //                 value={phone}
// // //                 onChange={(e) => setPhone(e.target.value)}
// // //                 placeholder="+1 234 567 8900"
// // //                 className={inputClass}
// // //                 required
// // //               />
// // //             </div>
            
// // //             {/* Address (Full-width row) */}
// // //             <div className="md:col-span-2">
// // //               <label htmlFor="address" className={labelClass}>Address</label>
// // //               <input
// // //                 id="address"
// // //                 type="text"
// // //                 value={address}
// // //                 onChange={(e) => setAddress(e.target.value)}
// // //                 placeholder="Street, City, Zip Code"
// // //                 className={inputClass}
// // //                 required
// // //               />
// // //             </div>
            
// // //             {/* Security Answer (Full-width row) */}
// // //             <div className="md:col-span-2">
// // //               <label htmlFor="answer" className={labelClass}>Security Question (For Recovery)</label>
// // //               <input
// // //                 id="answer"
// // //                 type="text"
// // //                 value={answer}
// // //                 onChange={(e) => setAnswer(e.target.value)}
// // //                 placeholder="What is your favorite sport?"
// // //                 className={inputClass}
// // //                 required
// // //               />
// // //             </div>

// // //           </div> {/* End of Grid */}

// // //           {/* SUBMIT BUTTON: Gradient background, strong hover/focus effects */}
// // //           <button 
// // //             type="submit"
// // //             className="w-full mt-10 py-3 px-4 font-bold text-lg text-white rounded-xl shadow-lg transform transition duration-300 ease-in-out 
                       
// // //                        /* Gradient Background */
// // //                        bg-gradient-to-r from-indigo-500 to-purple-600 
                       
// // //                        /* Hover Effects */
// // //                        hover:from-indigo-600 hover:to-purple-700 hover:scale-[1.01] hover:shadow-xl hover:shadow-indigo-500/40 
                       
// // //                        /* Focus/Active Effects */
// // //                        focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50"
// // //           >
// // //             REGISTER ACCOUNT
// // //           </button>
// // //         </form>
// // //       </div>
// // //     </Layout>
// // //   );
// // // };

// // // export default Register;


// // import React, { useState } from "react";
// // import Layout from "../../Components/Layout/Layout";
// // import axios from "axios";
// // import { useNavigate } from "react-router-dom";
// // import toast from "react-hot-toast";

// // // Removed all Heroicons imports

// // const Register = () => {
// //   // --- State Management ---
// //   const [formData, setFormData] = useState({
// //     name: "",
// //     email: "",
// //     password: "",
// //     phone: "",
// //     address: "",
// //     answer: "",
// //   });

// //   const navigate = useNavigate();

// //   // Handle input changes
// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.id]: e.target.value });
// //   };

// //   // --- Form Submission Logic ---
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     try {
// //       // API call
// //       const res = await axios.post("/api/v1/auth/register", formData);

// //       if (res.data.success) {
// //         toast.success(res.data.message);
// //         navigate("/login");
// //       } else {
// //         toast.error(res.data.message || "Registration failed on server.");
// //       }
// //     } catch (error) {
// //       console.error(error);
// //       toast.error("Registration failed");
// //     }
// //   };

// //   // NOTE: Replaced the 'Input' component with direct HTML structure

// //   // --- Render (Basic HTML/CSS-less Structure) ---
// //   return (
// //     <Layout title="Register">
// //       <div
// //         style={{
// //           padding: "20px",
// //           maxWidth: "400px",
// //           margin: "50px auto",
// //           border: "1px solid #ccc",
// //         }}
// //       >
// //         <h2>Create Account</h2>

// //         <form
// //           onSubmit={handleSubmit}
// //           style={{ display: "flex", flexDirection: "column", gap: "15px" }}
// //         >
// //           {/* Name Input */}
// //           <div style={{ display: "flex", flexDirection: "column" }}>
// //             <label htmlFor="name">Full Name</label>
// //             <input
// //               id="name"
// //               type="text"
// //               placeholder="Full Name"
// //               value={formData.name}
// //               onChange={handleChange}
// //               required
// //             />
// //           </div>

// //           {/* Email Input */}
// //           <div style={{ display: "flex", flexDirection: "column" }}>
// //             <label htmlFor="email">Email Address</label>
// //             <input
// //               id="email"
// //               type="email"
// //               placeholder="Email Address"
// //               value={formData.email}
// //               onChange={handleChange}
// //               required
// //             />
// //           </div>

// //           {/* Password Input */}
// //           <div style={{ display: "flex", flexDirection: "column" }}>
// //             <label htmlFor="password">Password</label>
// //             <input
// //               id="password"
// //               type="password"
// //               placeholder="Password"
// //               value={formData.password}
// //               onChange={handleChange}
// //               required
// //             />
// //           </div>

// //           {/* Phone Input */}
// //           <div style={{ display: "flex", flexDirection: "column" }}>
// //             <label htmlFor="phone">Phone Number</label>
// //             <input
// //               id="phone"
// //               type="text"
// //               placeholder="Phone Number"
// //               value={formData.phone}
// //               onChange={handleChange}
// //               required
// //             />
// //           </div>

// //           {/* Address Input */}
// //           <div style={{ display: "flex", flexDirection: "column" }}>
// //             <label htmlFor="address">Full Address</label>
// //             <input
// //               id="address"
// //               type="text"
// //               placeholder="Full Address"
// //               value={formData.address}
// //               onChange={handleChange}
// //               required
// //             />
// //           </div>

// //           {/* Security Answer Input */}
// //           <div style={{ display: "flex", flexDirection: "column" }}>
// //             <label htmlFor="answer">Security Answer</label>
// //             <input
// //               id="answer"
// //               type="text"
// //               placeholder="Security Answer"
// //               value={formData.answer}
// //               onChange={handleChange}
// //               required
// //             />
// //           </div>

// //           {/* Submit Button */}
// //           <button type="submit" style={{ padding: "10px", marginTop: "10px" }}>
// //             Register
// //           </button>
// //         </form>

// //         {/* Footer */}
// //         <p
// //           onClick={() => navigate("/login")}
// //           style={{
// //             marginTop: "15px",
// //             cursor: "pointer",
// //             color: "blue",
// //             textDecoration: "underline",
// //           }}
// //         >
// //           Already have an account?
// //         </p>
// //       </div>
// //     </Layout>
// //   );
// // };

// // export default Register;

// import React, { useState } from "react";
// import Layout from "../../Components/Layout/Layout";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";

// // Placeholder image URL - Replace with your actual image
// const REGISTER_IMAGE_URL = "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"; 
// // Image of a person filling out a form on a computer in a modern setting

// const Register = () => {
//   // --- State Management ---
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     phone: "",
//     address: "",
//     answer: "",
//   });

//   const navigate = useNavigate();

//   // Handle input changes
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.id]: e.target.value });
//   };

//   // --- Form Submission Logic ---
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       // API call
//       const res = await axios.post("/api/v1/auth/register", formData);

//       if (res.data.success) {
//         toast.success(res.data.message);
//         navigate("/login");
//       } else {
//         toast.error(res.data.message || "Registration failed on server.");
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error("Registration failed");
//     }
//   };

//   // --- Styles ---
//   // A helper function to combine basic inline styles with media query overrides
//   const styles = {
//     // 1. Main container for the whole page (centers the card)
//     pageContainer: {
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       minHeight: "85vh", // Adjusted to leave space for Layout content (e.g., Header/Footer)
//       padding: "20px",
//       backgroundColor: "#f4f4f9", // Light background for contrast
//     },
//     // 2. The main card that holds the image and form
//     cardContainer: {
//       display: "flex",
//       flexDirection: "row", // Desktop: row layout
//       maxWidth: "1000px",
//       width: "100%",
//       boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
//       borderRadius: "12px",
//       overflow: "hidden", // Important for border-radius
//       backgroundColor: "#fff",
//       // Media Query for Mobile (max-width 768px): Stack image and form vertically
//       "@media (max-width: 768px)": {
//         flexDirection: "column",
//         maxWidth: "90%",
//       },
//     },
//     // 3. Left panel (Image)
//     imagePanel: {
//       flex: 1, // Takes up 50% width on desktop
//       backgroundImage: `url(${REGISTER_IMAGE_URL})`,
//       backgroundSize: "cover",
//       backgroundPosition: "center",
//       minHeight: "450px", // Ensures minimum height on mobile
//       "@media (max-width: 768px)": {
//         height: "200px", // Shorter image on mobile
//       },
//     },
//     // 4. Right panel (Form)
//     formPanel: {
//       flex: 1, // Takes up 50% width on desktop
//       padding: "40px",
//       display: "flex",
//       flexDirection: "column",
//       justifyContent: "center",
//     },
//     // 5. Form styling
//     form: {
//       display: "flex",
//       flexDirection: "column",
//       gap: "15px",
//     },
//     // 6. Input group styling
//     inputGroup: {
//       display: "flex",
//       flexDirection: "column",
//     },
//     // 7. Input/Label styling
//     label: {
//       marginBottom: "5px",
//       fontWeight: "600",
//       color: "#333",
//       fontSize: "0.9rem",
//     },
//     input: {
//       padding: "10px",
//       border: "1px solid #ddd",
//       borderRadius: "6px",
//       fontSize: "1rem",
//       transition: "border-color 0.3s",
//     },
//     inputFocus: {
//       borderColor: "#007bff", // Primary color for focus
//       outline: "none",
//     },
//     // 8. Button styling
//     button: {
//       padding: "12px",
//       marginTop: "10px",
//       backgroundColor: "#007bff",
//       color: "white",
//       border: "none",
//       borderRadius: "6px",
//       fontSize: "1rem",
//       fontWeight: "bold",
//       cursor: "pointer",
//       transition: "background-color 0.3s",
//     },
//     buttonHover: {
//       backgroundColor: "#0056b3",
//     },
//     // 9. Login link
//     loginLink: {
//       marginTop: "20px",
//       textAlign: "center",
//       cursor: "pointer",
//       color: "#007bff",
//       textDecoration: "underline",
//       fontSize: "0.9rem",
//     },
//   };

//   // --- Render ---
//   return (
//     <Layout title="Register">
//       <div style={styles.pageContainer}>
//         {/* We use a class or external styles for the media query effect in a real app, 
//             but for this self-contained example, we'll mimic the layout structure. 
//             The `style` attribute below implements the desktop layout. */}
//         <div className="card-container" style={styles.cardContainer}>
          
//           {/* Left Column: Image */}
//           <div className="image-panel" style={styles.imagePanel}>
//              {/* The image is set via background-image in styles for better control over cover/contain */}
//           </div>
          

//           {/* Right Column: Registration Form */}
//           <div style={styles.formPanel}>
//             <h2>Create Account</h2>

//             <form onSubmit={handleSubmit} style={styles.form}>
//               {/* Name Input */}
//               <div style={styles.inputGroup}>
//                 <label htmlFor="name" style={styles.label}>Full Name</label>
//                 <input
//                   id="name"
//                   type="text"
//                   placeholder="John Doe"
//                   value={formData.name}
//                   onChange={handleChange}
//                   style={styles.input}
//                   required
//                 />
//               </div>

//               {/* Email Input */}
//               <div style={styles.inputGroup}>
//                 <label htmlFor="email" style={styles.label}>Email Address</label>
//                 <input
//                   id="email"
//                   type="email"
//                   placeholder="john.doe@example.com"
//                   value={formData.email}
//                   onChange={handleChange}
//                   style={styles.input}
//                   required
//                 />
//               </div>

//               {/* Password Input */}
//               <div style={styles.inputGroup}>
//                 <label htmlFor="password" style={styles.label}>Password</label>
//                 <input
//                   id="password"
//                   type="password"
//                   placeholder="********"
//                   value={formData.password}
//                   onChange={handleChange}
//                   style={styles.input}
//                   required
//                 />
//               </div>

//               {/* Phone Input */}
//               <div style={styles.inputGroup}>
//                 <label htmlFor="phone" style={styles.label}>Phone Number</label>
//                 <input
//                   id="phone"
//                   type="text"
//                   placeholder="(123) 456-7890"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   style={styles.input}
//                   required
//                 />
//               </div>

//               {/* Address Input */}
//               <div style={styles.inputGroup}>
//                 <label htmlFor="address" style={styles.label}>Full Address</label>
//                 <input
//                   id="address"
//                   type="text"
//                   placeholder="123 Main St, City"
//                   value={formData.address}
//                   onChange={handleChange}
//                   style={styles.input}
//                   required
//                 />
//               </div>

//               {/* Security Answer Input */}
//               <div style={styles.inputGroup}>
//                 <label htmlFor="answer" style={styles.label}>What is your favorite color?</label>
//                 <input
//                   id="answer"
//                   type="text"
//                   placeholder="Security Answer (for password reset)"
//                   value={formData.answer}
//                   onChange={handleChange}
//                   style={styles.input}
//                   required
//                 />
//               </div>

//               {/* Submit Button */}
//               <button type="submit" style={styles.button}>
//                 Register
//               </button>
//             </form>

//             {/* Login Link */}
//             <p onClick={() => navigate("/login")} style={styles.loginLink}>
//               Already have an account? Login here.
//             </p>
//           </div>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default Register;
import React, { useState } from "react";
import Layout from "../../Components/Layout/Layout";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

// const BG_IMAGE =
//   "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2070&auto=format&fit=crop";

const SIDE_IMAGE =
  "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1974&auto=format&fit=crop";

const Register = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    answer: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) =>
    setData({ ...data, [e.target.id]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/v1/auth/register", data);
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/login");
      } else toast.error(res.data.message);
    } catch {
      toast.error("Registration failed");
    }
  };

  return (
    <Layout title="Register">
      <div
        style={{
          minHeight: "100vh",
          // background: `linear-gradient(rgba(0,0,0,.6), rgba(0,0,0,.6)), url(${BG_IMAGE})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: 12,
        }}
      >
        {/* CARD */}
        <div className="register-card">
          {/* LEFT IMAGE (desktop only) */}
          <div className="register-image" />

          {/* FORM */}
          <div className="register-form">
            <h3>Create Account</h3>

            <form onSubmit={handleSubmit}>
              {[
                ["name", "Full Name"],
                ["email", "Email"],
                ["password", "Password", "password"],
                ["phone", "Phone"],
                ["address", "Address"],
                ["answer", "Fav Color"],
              ].map(([id, label, type = "text"]) => (
                <input
                  key={id}
                  id={id}
                  type={type}
                  placeholder={label}
                  value={data[id]}
                  onChange={handleChange}
                  required
                />
              ))}

              <button type="submit">Register</button>
            </form>

            <p onClick={() => navigate("/login")}>
              Already have an account? Login
            </p>
          </div>
        </div>

        {/* STYLES */}
        <style>{`
          .register-card {
            width: 100%;
            max-width: 420px;
            background: #fff;
            border-radius: 10px;
            overflow: hidden;
          }

          .register-image {
            display: none;
            background-image: url(${SIDE_IMAGE});
            background-size: cover;
            background-position: center;
          }

          .register-form {
            padding: 18px;
          }

          .register-form h3 {
            text-align: center;
            margin-bottom: 12px;
          }

          .register-form form {
            display: grid;
            gap: 10px;
          }

          .register-form input {
            padding: 9px 10px;
            font-size: 0.9rem;
            border-radius: 6px;
            border: 1px solid #ccc;
          }

          .register-form button {
            margin-top: 6px;
            padding: 10px;
            background: #2563eb;
            color: #fff;
            border: none;
            border-radius: 6px;
            font-weight: 600;
            cursor: pointer;
          }

          .register-form p {
            margin-top: 10px;
            text-align: center;
            font-size: 0.85rem;
            color: #2563eb;
            cursor: pointer;
          }

          /* DESKTOP / TABLET */
          @media (min-width: 768px) {
            .register-card {
              max-width: 720px;
              display: flex;
            }

            .register-image {
              display: block;
              flex: 1;
            }

            .register-form {
              flex: 1;
              padding: 22px;
            }
          }
        `}</style>
      </div>
    </Layout>
  );
};

export default Register;
