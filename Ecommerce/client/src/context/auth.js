// // // // // // // // import { useState, useContext, createContext, useEffect } from "react";
// // // // // // // // import axios from "axios";

// // // // // // // // // Create Context
// // // // // // // // const AuthContext = createContext();

// // // // // // // // // AuthProvider component
// // // // // // // // const AuthProvider = ({ children }) => {
// // // // // // // //   const [auth, setAuth] = useState({
// // // // // // // //     user: null,
// // // // // // // //     token: "",
// // // // // // // //   });

// // // // // // // //   // 🔥 FIX: update axios header whenever token changes
// // // // // // // //   useEffect(() => {
// // // // // // // //     if (auth?.token) {
// // // // // // // //       axios.defaults.headers.common["Authorization"] = auth.token;
// // // // // // // //     } else {
// // // // // // // //       delete axios.defaults.headers.common["Authorization"];
// // // // // // // //     }
// // // // // // // //   }, [auth?.token]);

// // // // // // // //   // useEffect(() => {
// // // // // // // //   //   const data = localStorage.getItem("auth");
// // // // // // // //   //   if (data) {
// // // // // // // //   //     try {
// // // // // // // //   //       const parseData = JSON.parse(data);
// // // // // // // //   //       setAuth({
// // // // // // // //   //         user: parseData.user,
// // // // // // // //   //         token: parseData.token,
// // // // // // // //   //       });
// // // // // // // //   //     } catch (error) {
// // // // // // // //   //       console.error("Error parsing auth data:", error);
// // // // // // // //   //       localStorage.removeItem("auth");
// // // // // // // //   //     }
// // // // // // // //   //   }
// // // // // // // //   // }, []);

// // // // // // // //   useEffect(() => {
// // // // // // // //     const data = localStorage.getItem("auth");
// // // // // // // //     if (data) {
// // // // // // // //       try {
// // // // // // // //         const parseData = JSON.parse(data);
// // // // // // // //         setAuth({
// // // // // // // //           user: parseData.user,
// // // // // // // //           token: parseData.token,
// // // // // // // //         });
// // // // // // // //       } catch (error) {
// // // // // // // //         console.error("Error parsing auth data:", error);
// // // // // // // //         localStorage.removeItem("auth");
// // // // // // // //       }
// // // // // // // //     }
// // // // // // // //   }, []);

// // // // // // // //   return (
// // // // // // // //     <AuthContext.Provider value={[auth, setAuth]}>
// // // // // // // //       {children}
// // // // // // // //     </AuthContext.Provider>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // // Custom hook to use AuthContext
// // // // // // // // const useAuth = () => useContext(AuthContext);

// // // // // // // // export { useAuth, AuthProvider };


// // // // // // // // File: src/context/auth.js (Example Implementation)

// // // // // // // import axios from "axios";
// // // // // // // import { useState } from "react";
// // // // // // // import auth 
// // // // // // // // ... (other imports)

// // // // // // // const AuthProvider = ({ children }) => {
// // // // // // //   const [auth, setAuth] = useState({
// // // // // // //     user: null,
// // // // // // //     token: "",
// // // // // // //   });

// // // // // // //   // --- 🎯 CRITICAL FIX FOR 401 ERROR ---
// // // // // // //   // Set global default header for all subsequent Axios requests
// // // // // // //   axios.defaults.headers.common["Authorization"] = auth?.token; 
// // // // // // //   // -------------------------------------

// // // // // // //   useEffect(() => {
// // // // // // //     const data = localStorage.getItem("auth");
// // // // // // //     if (data) {
// // // // // // //       const parsedData = JSON.parse(data);
// // // // // // //       setAuth({
// // // // // // //         ...auth,
// // // // // // //         user: parsedData.user,
// // // // // // //         token: parsedData.token,
// // // // // // //       });
// // // // // // //     }
// // // // // // //     // eslint-disable-next-line
// // // // // // //   }, []);

// // // // // // //   return (
// // // // // // //     <AuthContext.Provider value={[auth, setAuth]}>
// // // // // // //       {children}
// // // // // // //     </AuthContext.Provider>
// // // // // // //   );
// // // // // // // };

// // // // // // // File: src/context/auth.js (or wherever your context is defined)

// // // // // // // import React, { useState, useEffect, useContext } from "react"; // <-- MUST include useContext
// // // // // // // import axios from "axios"; // <-- MUST include axios

// // // // // // // // 1. Create the context (assuming you have this line in the actual file)
// // // // // // // const AuthContext = React.createContext(); 
// // // // // // // // 2. Create the custom hook (assuming you have this line in the actual file)
// // // // // // // export const useAuth = () => useContext(AuthContext); 


// // // // // // // const AuthProvider = ({ children }) => {
// // // // // // //   const [auth, setAuth] = useState({
// // // // // // //     user: null,
// // // // // // //     token: "",
// // // // // // //   });

// // // // // // //   // 🎯 FIX: Move the Axios default header setting into a useEffect hook.
// // // // // // //   // This ensures it only runs when the 'auth' token state changes.
// // // // // // //   useEffect(() => {
// // // // // // //     // Set the global default header for all subsequent Axios requests
// // // // // // //     axios.defaults.headers.common["Authorization"] = auth?.token; 
    
// // // // // // //     // Add the auth object as a dependency
// // // // // // //   }, [auth]); 
// // // // // // //   // -------------------------------------------------------------------


// // // // // // //   useEffect(() => {
// // // // // // //     const data = localStorage.getItem("auth");
// // // // // // //     if (data) {
// // // // // // //       const parsedData = JSON.parse(data);
// // // // // // //       setAuth({
// // // // // // //         // 🔑 FIX: When setting state based on old state, don't use the state variable 
// // // // // // //         // from the outer closure (which might be stale if used in the dependency array).
// // // // // // //         // Since we are loading from localStorage, just set the new values directly.
// // // // // // //         user: parsedData.user,
// // // // // // //         token: parsedData.token,
// // // // // // //       });
// // // // // // //       // 💡 Important: The global header is set immediately after this in the other useEffect
// // // // // // //     }
// // // // // // //     // ESlint ignore is okay here because this effect only runs on mount.
// // // // // // //     // eslint-disable-next-line
// // // // // // //   }, []); 

// // // // // // //   return (
// // // // // // //     <AuthContext.Provider value={[auth, setAuth]}>
// // // // // // //       {children}
// // // // // // //     </AuthContext.Provider>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default AuthProvider;


// // // // // // // import React, { useState, useEffect, useContext } from "react";
// // // // // // // import axios from "axios";

// // // // // // // // 1. Create the Context object
// // // // // // // const AuthContext = React.createContext();

// // // // // // // // 2. Define the Provider component (usually exported as default)
// // // // // // // const AuthProvider = ({ children }) => {
// // // // // // //   const [auth, setAuth] = useState({
// // // // // // //     user: null,
// // // // // // //     token: "",
// // // // // // //   });

// // // // // // //   // Set global Axios header when token changes (fixes 401 error)
// // // // // // //   useEffect(() => {
// // // // // // //     axios.defaults.headers.common["Authorization"] = auth?.token;
// // // // // // //   }, [auth]);

// // // // // // //   // Load auth data from local storage on initial mount
// // // // // // //   useEffect(() => {
// // // // // // //     const data = localStorage.getItem("auth");
// // // // // // //     if (data) {
// // // // // // //       const parsedData = JSON.parse(data);
// // // // // // //       setAuth({ user: parsedData.user, token: parsedData.token });
// // // // // // //     }
// // // // // // //   }, []);

// // // // // // //   return (
// // // // // // //     <AuthContext.Provider value={[auth, setAuth]}>
// // // // // // //       {children}
// // // // // // //     </AuthContext.Provider>
// // // // // // //   );
// // // // // // // };

// // // // // // // // 3. Define and EXPORT the custom hook
// // // // // // // export const useAuth = () => useContext(AuthContext); // <-- This is the MISSING EXPORT

// // // // // // // // 4. Export the Provider as default (to fix the previous index.js error)
// // // // // // // export default AuthProvider;

// // // // // // // import React, { useState, useEffect, useContext } from "react";
// // // // // // // import axios from "axios";

// // // // // // // // 1. Create the Context
// // // // // // // const AuthContext = React.createContext();

// // // // // // // const AuthProvider = ({ children }) => {
// // // // // // //   const [auth, setAuth] = useState({
// // // // // // //     user: null,
// // // // // // //     token: "",
// // // // // // //   });

// // // // // // //   // 🎯 FIX: Set global Axios header when the auth state/token changes.
// // // // // // //   // This solves the 401 Unauthorized error for protected routes.
// // // // // // //   useEffect(() => {
// // // // // // //     // Sets the Authorization header for all subsequent Axios requests
// // // // // // //     axios.defaults.headers.common["Authorization"] = auth?.token;
// // // // // // //   }, [auth?.token]); // Reruns only when the token value changes

// // // // // // //   // Load auth data from local storage on initial mount
// // // // // // //   useEffect(() => {
// // // // // // //     const data = localStorage.getItem("auth");
// // // // // // //     if (data) {
// // // // // // //       const parsedData = JSON.parse(data);
// // // // // // //       setAuth({
// // // // // // //         user: parsedData.user,
// // // // // // //         token: parsedData.token,
// // // // // // //       });
// // // // // // //     }
// // // // // // //     // eslint-disable-next-line
// // // // // // //   }, []); // Runs only once on mount

// // // // // // //   return (
// // // // // // //     <AuthContext.Provider value={[auth, setAuth]}>
// // // // // // //       {children}
// // // // // // //     </AuthContext.Provider>
// // // // // // //   );
// // // // // // // };

// // // // // // // // 🎯 EXPORT FIX: Export useAuth as a named export
// // // // // // // export const useAuth = () => useContext(AuthContext);

// // // // // // // // 🎯 EXPORT FIX: Export AuthProvider as the default export
// // // // // // // export default AuthProvider;


// // // // // // // src/context/auth.js
// // // // // // // import React, { useState, useEffect, useContext } from "react";
// // // // // // // import axios from "axios";

// // // // // // // // 1. Create the Context
// // // // // // // const AuthContext = React.createContext();

// // // // // // // // 2. Custom hook
// // // // // // // export const useAuth = () => useContext(AuthContext);

// // // // // // // // 3. Provider
// // // // // // // const AuthProvider = ({ children }) => {
// // // // // // //   const [auth, setAuth] = useState({
// // // // // // //     user: null,
// // // // // // //     token: "",
// // // // // // //   });

// // // // // // //   // Set global Axios header when token changes
// // // // // // //   useEffect(() => {
// // // // // // //     if (auth?.token) {
// // // // // // //       axios.defaults.headers.common["Authorization"] = `Bearer ${auth.token}`;
// // // // // // //     } else {
// // // // // // //       delete axios.defaults.headers.common["Authorization"];
// // // // // // //     }
// // // // // // //   }, [auth?.token]);

// // // // // // //   // Load auth from localStorage on mount
// // // // // // //   useEffect(() => {
// // // // // // //     const data = localStorage.getItem("auth");
// // // // // // //     if (data) {
// // // // // // //       try {
// // // // // // //         const parsed = JSON.parse(data);
// // // // // // //         setAuth({
// // // // // // //           user: parsed.user,
// // // // // // //           token: parsed.token,
// // // // // // //         });
// // // // // // //       } catch (err) {
// // // // // // //         console.error("Invalid auth in localStorage:", err);
// // // // // // //         localStorage.removeItem("auth");
// // // // // // //       }
// // // // // // //     }
// // // // // // //   }, []);

// // // // // // //   return (
// // // // // // //     <AuthContext.Provider value={[auth, setAuth]}>
// // // // // // //       {children}
// // // // // // //     </AuthContext.Provider>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default AuthProvider;


// // // // // // import React, { useState, useEffect, useContext } from "react";
// // // // // // import axios from "axios";

// // // // // // // 1. Create Context
// // // // // // const AuthContext = React.createContext();

// // // // // // // 2. Custom Hook
// // // // // // export const useAuth = () => useContext(AuthContext);

// // // // // // // 3. Provider
// // // // // // const AuthProvider = ({ children }) => {
// // // // // //   const [auth, setAuth] = useState({
// // // // // //     user: null,
// // // // // //     token: "",
// // // // // //   });

// // // // // //   // Set global Axios header when token changes
// // // // // //   useEffect(() => {
// // // // // //     if (auth?.token) {
// // // // // //       axios.defaults.headers.common["Authorization"] = `Bearer ${auth.token}`;
// // // // // //     } else {
// // // // // //       delete axios.defaults.headers.common["Authorization"];
// // // // // //     }
// // // // // //   }, [auth?.token]);

// // // // // //   // Load auth from localStorage
// // // // // //   useEffect(() => {
// // // // // //     const data = localStorage.getItem("auth");
// // // // // //     if (data) {
// // // // // //       try {
// // // // // //         const parsed = JSON.parse(data);
// // // // // //         // Fix: convert role to number
// // // // // //         setAuth({
// // // // // //           user: { ...parsed.user, role: Number(parsed.user.role) },
// // // // // //           token: parsed.token,
// // // // // //         });
// // // // // //       } catch (err) {
// // // // // //         console.error("Invalid auth in localStorage:", err);
// // // // // //         localStorage.removeItem("auth");
// // // // // //       }
// // // // // //     }
// // // // // //   }, []);

// // // // // //   return (
// // // // // //     <AuthContext.Provider value={[auth, setAuth]}>
// // // // // //       {children}
// // // // // //     </AuthContext.Provider>
// // // // // //   );
// // // // // // };

// // // // // // export default AuthProvider;


// // // // // import React, { useState, useEffect, useContext } from "react";
// // // // // import axios from "axios";

// // // // // const AuthContext = React.createContext();
// // // // // export const useAuth = () => useContext(AuthContext);

// // // // // const AuthProvider = ({ children }) => {
// // // // //   const [auth, setAuth] = useState({ user: null, token: "" });

// // // // //   useEffect(() => {
// // // // //     const data = localStorage.getItem("auth");
// // // // //     if (data) setAuth(JSON.parse(data));
// // // // //   }, []);

// // // // // //   useEffect(() => {
// // // // // //     if (auth?.token) {
// // // // // // axios.defaults.headers.common["Authorization"] = `Bearer ${auth.token}`;

// // // // // //     } else {
// // // // // //       delete axios.defaults.headers.common["Authorization"];
// // // // // //     }
// // // // //   // }, [auth?.token]);
// // // // // useEffect(() => {
// // // // //   const data = localStorage.getItem("auth");
// // // // //   if (data) {
// // // // //     const parsed = JSON.parse(data);
// // // // //     setAuth(parsed);
// // // // //     axios.defaults.headers.common["Authorization"] = `Bearer ${parsed.token}`;
// // // // //   }
// // // // // }, []);



// // // // //   return (
// // // // //     <AuthContext.Provider value={[auth, setAuth]}>
// // // // //       {children}
// // // // //     </AuthContext.Provider>
// // // // //   );
// // // // // };

// // // // // export default AuthProvider;

// // // // import { useState, useEffect, useContext, createContext } from "react";
// // // // import axios from "axios";

// // // // const AuthContext = createContext();
// // // // const AuthProvider = ({ children }) => {
// // // //   const [auth, setAuth] = useState({
// // // //     user: null,
// // // //     token: "",
// // // //   });

// // // //   //default axios
// // // //   axios.defaults.headers.common["Authorization"] = auth?.token;

// // // //   useEffect(() => {
// // // //     const data = localStorage.getItem("auth");
// // // //     if (data) {
// // // //       const parseData = JSON.parse(data);
// // // //       setAuth({
// // // //         ...auth,
// // // //         user: parseData.user,
// // // //         token: parseData.token,
// // // //       });
// // // //     }
// // // //     //eslint-disable-next-line
// // // //   }, []);
// // // //   return (
// // // //     <AuthContext.Provider value={[auth, setAuth]}>
// // // //       {children}
// // // //     </AuthContext.Provider>
// // // //   );
// // // // };

// // // // // custom hook
// // // // const useAuth = () => useContext(AuthContext);

// // // // export { useAuth, AuthProvider };


// // // import { createContext, useContext, useState, useEffect } from "react";

// // // const AuthContext = createContext();

// // // export const AuthProvider = ({ children }) => {
// // //   const [auth, setAuth] = useState({
// // //     user: null,
// // //     token: "",
// // //   });

// // //   useEffect(() => {
// // //     const data = localStorage.getItem("auth");
// // //     if (data) {
// // //       setAuth(JSON.parse(data));
// // //     }
// // //   }, []);

// // //   return (
// // //     <AuthContext.Provider value={[auth, setAuth]}>
// // //       {children}
// // //     </AuthContext.Provider>
// // //   );
// // // };

// // // export const useAuth = () => useContext(AuthContext);

// // import { createContext, useContext, useState, useEffect } from "react";
// // import axios from "axios";

// // const AuthContext = createContext();

// // export const AuthProvider = ({ children }) => {
// //   const [auth, setAuth] = useState({
// //     user: null,
// //     token: "",
// //   });

// //   useEffect(() => {
// //     const data = localStorage.getItem("auth");
// //     if (data) {
// //       const parsedData = JSON.parse(data);
// //       setAuth(parsedData);

// //       // Attach token to axios headers for API calls
// //       axios.defaults.headers.common[
// //         "Authorization"
// //       ] = `Bearer ${parsedData.token}`;
// //     }
// //   }, []);

// //   return (
// //     <AuthContext.Provider value={[auth, setAuth]}>
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // };

// // export const useAuth = () => useContext(AuthContext);
import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    user: null,
    token: "",
  });

  // Default Axios setup
  useEffect(() => {
    const data = localStorage.getItem("auth");
    if (data) {
      const parsedData = JSON.parse(data);
      setAuth(parsedData);
      
      // Set token for all future requests
      // Note: We are using template literals (backticks) here.
      axios.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${parsedData.token}`;
    }
    // Dependency array is empty to run only once on component mount
  }, []);

  return (
    <AuthContext.Provider value={[auth, setAuth]}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

// The rest of your imports and setup are assumed to be correct


