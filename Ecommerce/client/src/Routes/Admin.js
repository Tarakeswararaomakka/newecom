// // // // // // // // // import { useState, useEffect } from "react";
// // // // // // // // // import { Outlet, Navigate } from "react-router-dom";
// // // // // // // // // import { useAuth } from "../context/auth";
// // // // // // // // // import axios from "axios";
// // // // // // // // // import Spinner from "./Spinner";

// // // // // // // // // export default function AdminRoute() {
// // // // // // // // //   const [ok, setOk] = useState(false);
// // // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // // //   const [auth] = useAuth();

// // // // // // // // //   useEffect(() => {
// // // // // // // // //     const authCheck = async () => {
// // // // // // // // //       try {
// // // // // // // // //         const res = await axios.get("/api/v1/auth/admin-auth", {
// // // // // // // // //           headers: {
// // // // // // // // //             Authorization: `Bearer ${auth?.token}`,
// // // // // // // // //           },
// // // // // // // // //         });

// // // // // // // // //         setOk(res.data.ok);
// // // // // // // // //       } catch (err) {
// // // // // // // // //         setOk(false);
// // // // // // // // //       } finally {
// // // // // // // // //         setLoading(false);
// // // // // // // // //       }
// // // // // // // // //     };

// // // // // // // // //     if (auth?.token) authCheck();
// // // // // // // // //     else setLoading(false);
// // // // // // // // //   }, [auth?.token]);

// // // // // // // // //   if (loading) return <Spinner />;

// // // // // // // // //   // 🌟 FIX: Check after loading
// // // // // // // // //   if (!auth?.token) return <Navigate to="/login" replace />;

// // // // // // // // //   if (auth?.user?.role !== 1) {
// // // // // // // // //     return <Navigate to="/dashboard/user" replace />;
// // // // // // // // //   }

// // // // // // // // //   return ok ? <Outlet /> : <Navigate to="/dashboard/user" replace />;
// // // // // // // // // }

// // // // // // // // import { useState, useEffect } from "react";
// // // // // // // // import { Outlet, Navigate } from "react-router-dom";
// // // // // // // // import { useAuth } from "../context/auth";
// // // // // // // // import axios from "axios";import Spinner from "./Spinner";

// // // // // // // // export default function AdminRoute() {
// // // // // // // //   const [ok, setOk] = useState(false);
// // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // //   const [auth] = useAuth();

// // // // // // // //   useEffect(() => {
// // // // // // // //     const authCheck = async () => {
// // // // // // // //       try {
// // // // // // // //         if (!auth?.token || auth.user.role !== 1) {
// // // // // // // //           setOk(false);
// // // // // // // //           setLoading(false);
// // // // // // // //           return;
// // // // // // // //         }

// // // // // // // //         const res = await axios.get("/api/v1/auth/admin-auth", {
// // // // // // // //           headers: { Authorization: `Bearer ${auth.token}` },
// // // // // // // //         });

// // // // // // // //         setOk(res.data.ok);
// // // // // // // //       } catch (err) {
// // // // // // // //         setOk(false);
// // // // // // // //       } finally {
// // // // // // // //         setLoading(false);
// // // // // // // //       }
// // // // // // // //     };

// // // // // // // //     authCheck();
// // // // // // // //   }, [auth]);

// // // // // // // //   if (loading) return <Spinner />;

// // // // // // // //   return ok ? <Outlet /> : <Navigate to="/dashboard/user" replace />;
// // // // // // // // }


// // // // // // // import { useEffect, useState } from "react";
// // // // // // // import { Outlet, Navigate } from "react-router-dom";
// // // // // // // import { useAuth } from "../context/auth";
// // // // // // // import axios from "axios";
// // // // // // // import Spinner from "./Spinner";

// // // // // // // export default function AdminRoute() {
// // // // // // //   const [ok, setOk] = useState(false);
// // // // // // //   const [auth] = useAuth();

// // // // // // //   useEffect(() => {
// // // // // // //     const checkAdmin = async () => {
// // // // // // //       try {
// // // // // // //         const res = await axios.get("/api/v1/auth/admin-auth", {
// // // // // // //           headers: { Authorization: `Bearer ${auth?.token}` },
// // // // // // //         });
// // // // // // //         setOk(res.data.ok);
// // // // // // //       } catch {
// // // // // // //         setOk(false);
// // // // // // //       }
// // // // // // //     };
// // // // // // //     if (auth?.token) checkAdmin();
// // // // // // //   }, [auth]);

// // // // // // //   if (!auth?.token) return <Navigate to="/login" />;

// // // // // // //   return ok ? <Outlet /> : <Navigate to="/login" />;
// // // // // // // }


// // // // // // import { useEffect, useState } from "react";
// // // // // // import { Outlet, Navigate } from "react-router-dom";
// // // // // // import { useAuth } from "../context/auth";
// // // // // // import axios from "axios";
// // // // // // import Spinner from "./Spinner";

// // // // // // export default function AdminRoute() {
// // // // // //   const [ok, setOk] = useState(false);
// // // // // //   const [loading, setLoading] = useState(true);
// // // // // //   const [auth] = useAuth();

// // // // // //   useEffect(() => {
// // // // // //     const checkAdmin = async () => {
// // // // // //       try {
// // // // // //         if (!auth?.token) {
// // // // // //           setOk(false);
// // // // // //           return;
// // // // // //         }

// // // // // //         const res = await axios.get("/api/v1/auth/admin-auth", {
// // // // // //           headers: { Authorization: `Bearer ${auth.token}` },
// // // // // //         });

// // // // // //         // Backend should return { ok: true } for admin
// // // // // //         setOk(res.data.ok && auth.user.role === 1);
// // // // // //       } catch {
// // // // // //         setOk(false);
// // // // // //       } finally {
// // // // // //         setLoading(false);
// // // // // //       }
// // // // // //     };

// // // // // //     checkAdmin();
// // // // // //   }, [auth]);

// // // // // //   if (loading) return <Spinner />;

// // // // // //   // If not logged in or not admin → redirect to login
// // // // // //   if (!auth?.token || !ok) return <Navigate to="/login" replace />;

// // // // // //   return <Outlet />;
// // // // // // }


// // // // // import { useEffect, useState } from "react";
// // // // // import { Outlet, Navigate } from "react-router-dom";
// // // // // import { useAuth } from "../context/auth";
// // // // // import axios from "axios";
// // // // // import Spinner from "./Spinner";

// // // // // export default function AdminRoute() {
// // // // //   const [ok, setOk] = useState(false);
// // // // //   const [loading, setLoading] = useState(true);
// // // // //   const [auth] = useAuth();

// // // // //   useEffect(() => {
// // // // //     const checkAdmin = async () => {
// // // // //       try {
// // // // //         if (!auth?.token) {
// // // // //           setOk(false);
// // // // //           return;
// // // // //         }

// // // // //         const res = await axios.get("/api/v1/auth/admin-auth", {
// // // // //           headers: { Authorization: `Bearer ${auth.token}` },
// // // // //         });

// // // // //         // Ensure ok only if user is admin
// // // // // setOk(res.data.ok && res.data.role === 1);

// // // // //       } catch {
// // // // //         setOk(false);
// // // // //       } finally {
// // // // //         setLoading(false);
// // // // //       }
// // // // //     };

// // // // //     checkAdmin();
// // // // //   }, [auth]);

// // // // //   if (loading) return <Spinner />;

// // // // //   return ok ? <Outlet /> : <Navigate to="/login" replace />;
// // // // // }


// // // // import { Navigate, Outlet } from "react-router-dom";
// // // // import { useAuth } from "../context/auth";

// // // // export default function AdminRoute() {
// // // //   const [auth] = useAuth();

// // // //   // not logged → login
// // // //   if (!auth?.token) {
// // // //     return <Navigate to="/login" replace />;
// // // //   }

// // // //   // user tries admin → login
// // // //   if (auth.user.role !== 1) {
// // // //     return <Navigate to="/login" replace />;
// // // //   }

// // // //   // admin allowed
// // // //   return <Outlet />;
// // // // }

// // // import { Navigate, Outlet } from "react-router-dom";
// // // import { useAuth } from "../context/auth";

// // // export default function AdminRoute() {
// // //   const [auth] = useAuth();

// // //   // Not logged → login
// // //   if (!auth?.token) {
// // //     return <Navigate to="/login" replace />;
// // //   }

// // //   // User tries admin → login
// // //   if (auth.user.role !== 1) {
// // //     return <Navigate to="/login" replace />;
// // //   }

// // //   // Admin allowed
// // //   return <Outlet />;
// // // }


// // import { Navigate, Outlet } from "react-router-dom";
// // import { useAuth } from "../context/auth";

// // export default function AdminRoute() {
// //   const [auth] = useAuth();

// //   if (!auth?.token) {
// //     return <Navigate to="/login" replace />;
// //   }

// //   if (auth.user.role !== 1) {
// //     return <Navigate to="/login" replace />;
// //   }

// //   return <Outlet />;
// // }

// import { Navigate, Outlet } from "react-router-dom";
// import { useAuth } from "../context/auth";

// export default function AdminRoute() {
//   const [auth] = useAuth();

//   if (!auth?.token) {
//     return <Navigate to="/login" replace />;
//   }

//   if (auth.user.role !== 1) {
//     return <Navigate to="/login" replace />;
//   }

//   return <Outlet />;
// }

import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/auth";

export default function AdminRoute() {
  const [auth] = useAuth();

  if (!auth?.token) {
    return <Navigate to="/login" replace />;
  }

  if (auth.user.role !== 1) {
    // Not admin → redirect to User Dashboard
    return <Navigate to="/dashboard/user" replace />;
  }

  return <Outlet />;
}
