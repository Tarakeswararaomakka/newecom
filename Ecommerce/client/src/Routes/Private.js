// // // // // // // // // import { useEffect, useState } from "react";
// // // // // // // // // import { Outlet, Navigate } from "react-router-dom";
// // // // // // // // // import { useAuth } from "../context/auth";
// // // // // // // // // import axios from "axios";
// // // // // // // // // import Spinner from "./Spinner";

// // // // // // // // // export default function PrivateRoute() {
// // // // // // // // //   const [ok, setOk] = useState(false);
// // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // //   const [auth] = useAuth();

// // // // // // // // //   useEffect(() => {
// // // // // // // // //     const authCheck = async () => {
// // // // // // // // //       try {
// // // // // // // // //         if (!auth?.token) {
// // // // // // // // //           setLoading(false);
// // // // // // // // //           return;
// // // // // // // // //         }

// // // // // // // // //         const res = await axios.get("/api/v1/auth/user-auth");
// // // // // // // // //         setOk(res.data.ok);
// // // // // // // // //       } catch {
// // // // // // // // //         setOk(false);
// // // // // // // // //       } finally {
// // // // // // // // //         setLoading(false);
// // // // // // // // //       }
// // // // // // // // //     };

// // // // // // // // //     authCheck();
// // // // // // // // //   }, [auth]);

// // // // // // // // //   if (loading) return <Spinner />;

// // // // // // // // //   return ok ? <Outlet /> : <Navigate to="/login" replace />;
// // // // // // // // // }


// // // // // // // // import { useEffect, useState } from "react";
// // // // // // // // import { Outlet, Navigate } from "react-router-dom";
// // // // // // // // import { useAuth } from "../context/auth";
// // // // // // // // import axios from "axios";
// // // // // // // // import Spinner from "./Spinner";

// // // // // // // // export default function PrivateRoute() {
// // // // // // // //   const [ok, setOk] = useState(false);
// // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // //   const [auth] = useAuth();

// // // // // // // //   useEffect(() => {
// // // // // // // //     const authCheck = async () => {
// // // // // // // //       try {
// // // // // // // //         if (!auth?.token) {
// // // // // // // //           setLoading(false);
// // // // // // // //           return;
// // // // // // // //         }

// // // // // // // //         const res = await axios.get("/api/v1/auth/user-auth");
// // // // // // // //         setOk(res.data.ok);
// // // // // // // //       } catch {
// // // // // // // //         setOk(false);
// // // // // // // //       } finally {
// // // // // // // //         setLoading(false);
// // // // // // // //       }
// // // // // // // //     };

// // // // // // // //     authCheck();
// // // // // // // //   }, [auth]);

// // // // // // // //   if (loading) return <Spinner />;

// // // // // // // //   // 🚨 ADMIN SHOULD NOT ACCESS USER ROUTES
// // // // // // // //   if (auth?.user?.role === 1) {
// // // // // // // //     return <Navigate to="/dashboard/admin" replace />;
// // // // // // // //   }

// // // // // // // //   return ok ? <Outlet /> : <Navigate to="/login" replace />;
// // // // // // // // }

// // // // // // // import { useEffect, useState } from "react";
// // // // // // // import { Outlet, Navigate } from "react-router-dom";
// // // // // // // import { useAuth } from "../context/auth";
// // // // // // // import axios from "axios";
// // // // // // // import Spinner from "./Spinner";

// // // // // // // export default function PrivateRoute() {
// // // // // // //   const [ok, setOk] = useState(false);
// // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // //   const [auth] = useAuth();

// // // // // // //   useEffect(() => {
// // // // // // //     const authCheck = async () => {
// // // // // // //       try {
// // // // // // //         if (!auth?.token) {
// // // // // // //           setLoading(false);
// // // // // // //           return;
// // // // // // //         }

// // // // // // //         const res = awaitaxios.get(
// // // // // // //           "http://localhost:5000/api/v1/auth/user-auth"
// // // // // // //         );


// // // // // // // ;
// // // // // // //         setOk(res.data.ok);
// // // // // // //       } catch {
// // // // // // //         setOk(false);
// // // // // // //       } finally {
// // // // // // //         setLoading(false);
// // // // // // //       }
// // // // // // //     };

// // // // // // //     authCheck();
// // // // // // //   }, [auth]);

// // // // // // //   if (loading) return <Spinner />;

// // // // // // //   // admin should NOT access user dashboard
// // // // // // //   if (auth?.user?.role === 1) {
// // // // // // //     return <Navigate to="/dashboard/admin" replace />;
// // // // // // //   }

// // // // // // //   return ok ? <Outlet /> : <Navigate to="/login" replace />;
// // // // // // // }

// // // // // // import { useEffect, useState } from "react";
// // // // // // import { Outlet, Navigate } from "react-router-dom";
// // // // // // import { useAuth } from "../context/auth";
// // // // // // import axios from "axios";
// // // // // // import Spinner from "./Spinner";

// // // // // // export default function PrivateRoute() {
// // // // // //   const [ok, setOk] = useState(false);
// // // // // //   const [loading, setLoading] = useState(true);
// // // // // //   const [auth] = useAuth();

// // // // // //   useEffect(() => {
// // // // // //     const authCheck = async () => {
// // // // // //       try {
// // // // // //         if (!auth?.token) {
// // // // // //           setLoading(false);
// // // // // //           return;
// // // // // //         }

// // // // // //         const res = await axios.get(
// // // // // //           "http://localhost:5000/api/v1/auth/user-auth"
// // // // // //         );

// // // // // //         setOk(res.data.ok);
// // // // // //       } catch (err) {
// // // // // //         setOk(false);
// // // // // //       } finally {
// // // // // //         setLoading(false);
// // // // // //       }
// // // // // //     };

// // // // // //     authCheck();
// // // // // //   }, [auth?.token]);

// // // // // //   if (loading) return <Spinner />;

// // // // // //   if (auth?.user?.role === 1) {
// // // // // //     return <Navigate to="/dashboard/admin" replace />;
// // // // // //   }

// // // // // //   return ok ? <Outlet /> : <Navigate to="/login" replace />;
// // // // // // }


// // // // // import { Navigate, Outlet } from "react-router-dom";
// // // // // import { useAuth } from "../context/auth";

// // // // // export default function PrivateRoute() {
// // // // //   const [auth] = useAuth();

// // // // //   // not logged → login
// // // // //   if (!auth?.token) {
// // // // //     return <Navigate to="/login" replace />;
// // // // //   }

// // // // //   // admin tries user route → send back to user dashboard
// // // // //   if (auth.user.role === 1) {
// // // // //     return <Navigate to="/dashboard/user" replace />;
// // // // //   }

// // // // //   // user allowed
// // // // //   return <Outlet />;
// // // // // }


// // // // import { Navigate, Outlet } from "react-router-dom";
// // // // import { useAuth } from "../context/auth";

// // // // export default function PrivateRoute() {
// // // //   const [auth] = useAuth();

// // // //   // Not logged in → login
// // // //   if (!auth?.token) {
// // // //     return <Navigate to="/login" replace />;
// // // //   }

// // // //   // Admin tries to open /dashboard/user pages
// // // //   if (auth.user.role === 1) {
// // // //     return <Navigate to="/dashboard/admin" replace />;
// // // //   }

// // // //   // Normal user allowed
// // // //   return <Outlet />;
// // // // }


// // // import { Navigate, Outlet } from "react-router-dom";
// // // import { useAuth } from "../context/auth";

// // // export default function PrivateRoute() {
// // //   const [auth] = useAuth();

// // //   // Not logged in → login
// // //   if (!auth?.token) {
// // //     return <Navigate to="/login" replace />;
// // //   }

// // //   // Admin should NOT see user dashboard
// // //   if (auth.user.role === 1) {
// // //     return <Navigate to="/dashboard/admin" replace />;
// // //   }

// // //   // User allowed
// // //   return <Outlet />;
// // // }


// // // import { Navigate, Outlet } from "react-router-dom";
// // // import { useAuth } from "../context/auth";

// // // export default function PrivateRoute() {
// // //   const [auth] = useAuth();

// // //   if (!auth?.token) {
// // //     return <Navigate to="/login" replace />;
// // //   }

// // //   if (auth.user.role === 1) {
// // //     return <Navigate to="/dashboard/admin" replace />;
// // //   }

// // //   return <Outlet />;
// // // }


// // import { useState, useEffect } from "react";
// // import { useAuth } from "../context/auth";
// // import { Outlet, Navigate } from "react-router-dom";
// // import axios from "axios";
// // import Spinner from "./Spinner";

// // export default function PrivateRoute() {
// //   const [ok, setOk] = useState(false);
// //   const [auth] = useAuth();

// //   useEffect(() => {
// //     const authCheck = async () => {
// //       try {
// //         const res = await axios.get("/api/v1/auth/user-auth");
// //         if (res.data.ok) setOk(true);
// //         else setOk(false);
// //       } catch (error) {
// //         setOk(false);
// //       }
// //     };
// //     if (auth?.token) authCheck();
// //   }, [auth?.token]);

// //   if (!auth?.token) return <Navigate to="/dashboard/user" />;

// //   return ok ? <Outlet /> : <Spinner />;
// // }
// import { Navigate, Outlet } from "react-router-dom";
// import { useAuth } from "../context/auth";

// export default function PrivateRoute() {
//   const [auth] = useAuth();

//   // Not logged in → login page
//   if (!auth?.token) {
//     return <Navigate to="/login" replace />;
//   }

//   // If logged in but admin trying to access /dashboard/user, allow
//   // User can access /dashboard/user
//   return <Outlet />;
// }

import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "../context/auth";
import { useState, useEffect } from "react";

export default function PrivateRoute() {
  const [auth] = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (auth) {
      setLoading(false); // auth loaded
    }
  }, [auth]);

  if (loading) return null; // or a spinner

  // Not logged in → redirect to login
  if (!auth?.token) {
    return <Navigate to="/login" replace />;
  }

  // Logged-in users (User OR Admin) → allow access
  return <Outlet />;
}
