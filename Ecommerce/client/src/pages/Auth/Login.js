
// import Layout from "../../Components/Layout/Layout";
// import React, { useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/auth";

// const LOGIN_IMAGE_URL =
//   "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [focusedField, setFocusedField] = useState(null);

//   const navigate = useNavigate();
//   const [auth, setAuth] = useAuth();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // basic sanity check
//     if (!email || !password) {
//       toast.error("Email and password required");
//       return;
//     }

//     try {
//       setLoading(true);

//       const { data } = await axios.post("/api/v1/auth/login", {
//         email,
//         password,
//       });

//       if (!data.success) {
//         toast.error(data.message || "Login failed");
//         setLoading(false);
//         return;
//       }

//       // save auth
//       setAuth({
//         ...auth,
//         user: data.user,
//         token: data.token,
//       });

//       localStorage.setItem(
//         "auth",
//         JSON.stringify({
//           user: data.user,
//           token: data.token,
//         })
//       );

//       toast.success("Login successful");

//       // role based redirect (IMPORTANT)
//       if (data.user.role === 1) {
//         navigate("/dashboard/admin");
//       } else {
//         navigate("/dashboard/user");
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Layout>
//       <div
//         style={{
//           minHeight: "100vh",
//           // background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//           padding: "20px",
//         }}
//       >
//         <div
//           className="card-container"
//           style={{
//             display: "flex",
//             maxWidth: "1000px",
//             width: "100%",
//             backgroundColor: "#fff",
//             borderRadius: "20px",
//             overflow: "hidden",
//             boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
//           }}
//         >
//           {/* LEFT FORM */}
//           <div style={{ flex: 1, padding: "50px 40px" }}>
//             <h2 style={{ fontSize: "2.2rem", fontWeight: 700 }}>
//               Welcome Back
//             </h2>
//             <p style={{ color: "#666", marginBottom: "40px" }}>
//               Sign in to continue to your account
//             </p>

//             <form
//               onSubmit={handleSubmit}
//               style={{ display: "flex", flexDirection: "column", gap: "24px" }}
//             >
//               <div>
//                 <label>Email Address</label>
//                 <input
//                   type="email"
//                   value={email}
//                   disabled={loading}
//                   onChange={(e) => setEmail(e.target.value)}
//                   onFocus={() => setFocusedField("email")}
//                   onBlur={() => setFocusedField(null)}
//                   className="input-field"
//                   style={{
//                     width: "100%",
//                     padding: "14px",
//                     border:
//                       focusedField === "email"
//                         ? "2px solid #667eea"
//                         : "2px solid #e0e0e0",
//                     borderRadius: "10px",
//                   }}
//                   required
//                 />
//               </div>

//               <div>
//                 <label>Password</label>
//                 <input
//                   type="password"
//                   value={password}
//                   disabled={loading}
//                   onChange={(e) => setPassword(e.target.value)}
//                   onFocus={() => setFocusedField("password")}
//                   onBlur={() => setFocusedField(null)}
//                   className="input-field"
//                   style={{
//                     width: "100%",
//                     padding: "14px",
//                     border:
//                       focusedField === "password"
//                         ? "2px solid #667eea"
//                         : "2px solid #e0e0e0",
//                     borderRadius: "10px",
//                   }}
//                   required
//                 />
//               </div>

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="login-button"
//                 style={{
//                   padding: "14px",
//                   background: "linear-gradient(135deg, #667eea, #764ba2)",
//                   color: "#fff",
//                   borderRadius: "10px",
//                   border: "none",
//                   fontWeight: 600,
//                 }}
//               >
//                 {loading ? "Logging In..." : "LOGIN"}
//               </button>
//             </form>
//           </div>

//           {/* RIGHT IMAGE */}
//           <div
//             className="image-panel"
//             style={{
//               flex: 1,
//               backgroundImage: `url(${LOGIN_IMAGE_URL})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//             }}
//           />
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default Login;

import Layout from "../../Components/Layout/Layout";
import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/auth";

const LOGIN_IMAGE_URL =
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(null);

  const navigate = useNavigate();
  const [auth, setAuth] = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Email and password required");
      return;
    }

    try {
      setLoading(true);
      const { data } = await axios.post("/api/v1/auth/login", {
        email,
        password,
      });

      if (!data.success) {
        toast.error(data.message || "Login failed");
        return;
      }

      setAuth({ ...auth, user: data.user, token: data.token });
      localStorage.setItem(
        "auth",
        JSON.stringify({ user: data.user, token: data.token })
      );

      toast.success("Login successful");
      navigate(data.user.role === 1 ? "/dashboard/admin" : "/dashboard/user");
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="login-wrapper">
        <div className="login-card">
          {/* FORM */}
          <div className="login-form">
            <h2>Welcome Back</h2>
            <p>Sign in to access your dashboard</p>

            <form onSubmit={handleSubmit}>
              <label>Email</label>
              <input
                type="email"
                value={email}
                disabled={loading}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocused("email")}
                onBlur={() => setFocused(null)}
                className={focused === "email" ? "focus" : ""}
                required
              />

              <label>Password</label>
              <input
                type="password"
                value={password}
                disabled={loading}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocused("password")}
                onBlur={() => setFocused(null)}
                className={focused === "password" ? "focus" : ""}
                required
              />

              <button type="submit" disabled={loading}>
                {loading ? "Signing in..." : "Login"}
              </button>
            </form>
          </div>

          {/* IMAGE */}
          <div className="login-image" />
        </div>

        {/* STYLES */}
        <style>{`
          .login-wrapper {
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
            background: #f5f7fb;
          }

          .login-card {
            display: flex;
            width: 100%;
            max-width: 960px;
            background: #ffffff;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 25px 50px rgba(0,0,0,0.08);
          }

          .login-form {
            flex: 1;
            padding: 48px;
          }

          .login-form h2 {
            font-size: 2rem;
            font-weight: 700;
            margin-bottom: 6px;
          }

          .login-form p {
            color: #6b7280;
            margin-bottom: 32px;
            font-size: 0.95rem;
          }

          .login-form form {
            display: flex;
            flex-direction: column;
            gap: 16px;
          }

          .login-form label {
            font-size: 0.9rem;
            font-weight: 600;
            color: #374151;
          }

          .login-form input {
            padding: 12px 14px;
            border-radius: 10px;
            border: 1.8px solid #e5e7eb;
            font-size: 0.95rem;
            transition: all 0.2s ease;
          }

          .login-form input.focus {
            border-color: #6366f1;
            box-shadow: 0 0 0 3px rgba(99,102,241,0.15);
          }

          .login-form button {
            margin-top: 10px;
            padding: 13px;
            border-radius: 10px;
            background: linear-gradient(135deg, #6366f1, #4f46e5);
            color: #fff;
            font-weight: 600;
            border: none;
            cursor: pointer;
            transition: transform .15s ease, box-shadow .15s ease;
          }

          .login-form button:hover:not(:disabled) {
            transform: translateY(-1px);
            box-shadow: 0 10px 25px rgba(99,102,241,0.3);
          }

          .login-form button:disabled {
            opacity: 0.7;
            cursor: not-allowed;
          }

          .login-image {
            flex: 1;
            background-image: url(${LOGIN_IMAGE_URL});
            background-size: cover;
            background-position: center;
          }

          /* MOBILE */
          @media (max-width: 768px) {
            .login-card {
              flex-direction: column;
              max-width: 420px;
            }

            .login-image {
              display: none;
            }

            .login-form {
              padding: 28px;
            }

            .login-form h2 {
              font-size: 1.6rem;
            }
          }
        `}</style>
      </div>
    </Layout>
  );
};

export default Login;
