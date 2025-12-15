// // // import React from "react";
// // // import Layout from "../Components/Layout/Layout";
// // // import UserMenu from "../Components/Layout/UserMenu";

// // // const Profile = () => {
// // //   return (
// // //     <Layout title={"Your Profile"}>
// // //       <div className="container-fluid m-3 p-3">
// // //         <div className="row">
// // //           <div className="col-md-3">
// // //             <UserMenu />
// // //           </div>

// // //           <div className="col-md-9">
// // //             <h1>Your Profile</h1>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </Layout>
// // //   );
// // // };

// // // export default Profile;

// // import React, { useState, useEffect } from "react";
// // import UserMenu from "../Components/Layout/UserMenu";
// // import Layout from "antd/es/layout/layout";
// // import { useAuth} from "../context/auth"
// // import toast from "react-hot-toast";
// // import axios from "axios";
// // const Profile = () => {
// //   //context
// //   const [auth, setAuth] = useAuth();
// //   //state
// //   const [name, setName] = useState("");
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [phone, setPhone] = useState("");
// //   const [address, setAddress] = useState("");

// //   //get user data
// //   useEffect(() => {
// //     const { email, name, phone, address } = auth?.user;
// //     setName(name);
// //     setPhone(phone);
// //     setEmail(email);
// //     setAddress(address);
// //   }, [auth?.user]);

// //   // form function
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     try {
// //       const { data } = await axios.put("/api/v1/auth/profile", {
// //         name,
// //         email,
// //         password,
// //         phone,
// //         address,
// //       });
// //       if (data?.errro) {
// //         toast.error(data?.error);
// //       } else {
// //         setAuth({ ...auth, user: data?.updatedUser });
// //         let ls = localStorage.getItem("auth");
// //         ls = JSON.parse(ls);
// //         ls.user = data.updatedUser;
// //         localStorage.setItem("auth", JSON.stringify(ls));
// //         toast.success("Profile Updated Successfully");
// //       }
// //     } catch (error) {
// //       console.log(error);
// //       toast.error("Something went wrong");
// //     }
// //   };
// //   return (
// //     <Layout title={"Your Profile"}>
// //       <div className="container-fluid m-3 p-3 dashboard">
// //         <div className="row">
// //           <div className="col-md-3">
// //             <UserMenu />
// //           </div>
// //           <div className="col-md-8">
// //             <div className="form-container" style={{ marginTop: "-40px" }}>
// //               <form onSubmit={handleSubmit}>
// //                 <h4 className="title">USER PROFILE</h4>
// //                 <div className="mb-3">
// //                   <input
// //                     type="text"
// //                     value={name}
// //                     onChange={(e) => setName(e.target.value)}
// //                     className="form-control"
// //                     id="exampleInputEmail1"
// //                     placeholder="Enter Your Name"
// //                     autoFocus
// //                   />
// //                 </div>
// //                 <div className="mb-3">
// //                   <input
// //                     type="email"
// //                     value={email}
// //                     onChange={(e) => setEmail(e.target.value)}
// //                     className="form-control"
// //                     id="exampleInputEmail1"
// //                     placeholder="Enter Your Email "
// //                     disabled
// //                   />
// //                 </div>
// //                 <div className="mb-3">
// //                   <input
// //                     type="password"
// //                     value={password}
// //                     onChange={(e) => setPassword(e.target.value)}
// //                     className="form-control"
// //                     id="exampleInputPassword1"
// //                     placeholder="Enter Your Password"
// //                   />
// //                 </div>
// //                 <div className="mb-3">
// //                   <input
// //                     type="text"
// //                     value={phone}
// //                     onChange={(e) => setPhone(e.target.value)}
// //                     className="form-control"
// //                     id="exampleInputEmail1"
// //                     placeholder="Enter Your Phone"
// //                   />
// //                 </div>
// //                 <div className="mb-3">
// //                   <input
// //                     type="text"
// //                     value={address}
// //                     onChange={(e) => setAddress(e.target.value)}
// //                     className="form-control"
// //                     id="exampleInputEmail1"
// //                     placeholder="Enter Your Address"
// //                   />
// //                 </div>

// //                 <button type="submit" className="btn btn-primary">
// //                   UPDATE
// //                 </button>
// //               </form>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </Layout>
// //   );
// // };

// // export default Profile;

// import React, { useState, useEffect } from "react";
// import Layout from "antd/es/layout/layout";
// import UserMenu from "../Components/Layout/UserMenu";
// import { useAuth } from "../context/auth";
// import toast from "react-hot-toast";
// import axios from "axios";

// const Profile = () => {
//   // context
//   const [auth, setAuth] = useAuth();

//   // state
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [phone, setPhone] = useState("");
//   const [address, setAddress] = useState("");

//   // get user data
//   useEffect(() => {
//     const { name, email, phone, address } = auth?.user || {};
//     setName(name || "");
//     setEmail(email || "");
//     setPhone(phone || "");
//     setAddress(address || "");
//   }, [auth?.user]);

//   // form submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const { data } = await axios.put("/api/v1/auth/profile", {
//         name,
//         email,
//         password,
//         phone,
//         address,
//       });

//       if (data?.error) {
//         toast.error(data.error);
//       } else {
//         // update context and localStorage
//         setAuth({ ...auth, user: data.updatedUser });
//         const ls = JSON.parse(localStorage.getItem("auth"));
//         ls.user = data.updatedUser;
//         localStorage.setItem("auth", JSON.stringify(ls));

//         toast.success("Profile Updated Successfully");
//         setPassword(""); // clear password field
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error("Something went wrong");
//     }
//   };

//   return (
//     <Layout title={"Your Profile"}>
//       <div className="container-fluid m-3 p-3 dashboard">
//         <div className="row">
//           <div className="col-md-3">
//             <UserMenu />
//           </div>
//           <div className="col-md-8">
//             <div className="form-container" style={{ marginTop: "-40px" }}>
//               <form onSubmit={handleSubmit}>
//                 <h4 className="title mb-3">USER PROFILE</h4>

//                 <div className="mb-3">
//                   <input
//                     type="text"
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                     className="form-control"
//                     id="nameInput"
//                     placeholder="Enter Your Name"
//                     autoFocus
//                   />
//                 </div>

//                 <div className="mb-3">
//                   <input
//                     type="email"
//                     value={email}
//                     className="form-control"
//                     id="emailInput"
//                     placeholder="Enter Your Email"
//                     disabled
//                   />
//                 </div>

//                 <div className="mb-3">
//                   <input
//                     type="password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     className="form-control"
//                     id="passwordInput"
//                     placeholder="Enter Your Password"
//                   />
//                 </div>

//                 <div className="mb-3">
//                   <input
//                     type="text"
//                     value={phone}
//                     onChange={(e) => setPhone(e.target.value)}
//                     className="form-control"
//                     id="phoneInput"
//                     placeholder="Enter Your Phone"
//                   />
//                 </div>

//                 <div className="mb-3">
//                   <input
//                     type="text"
//                     value={address}
//                     onChange={(e) => setAddress(e.target.value)}
//                     className="form-control"
//                     id="addressInput"
//                     placeholder="Enter Your Address"
//                   />
//                 </div>

//                 <button type="submit" className="btn btn-primary">
//                   UPDATE
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default Profile;
import React, { useState, useEffect } from "react";
import Layout from "../Components/Layout/Layout";
import { useAuth } from "../context/auth";
import UserMenu from "../Components/Layout/UserMenu";
import axios from "axios";
import toast from "react-hot-toast";

const Profile = () => {
  // auth holds { user, token }
  const [auth, setAuth] = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "", // Only sent when updating the password
    phone: "",
    address: "",
  });

  const { name, email, password, phone, address } = formData;

  // Load user data into form when auth.user changes
  useEffect(() => {
    if (auth?.user) {
      // Destructure user to populate form fields
      const { name, email, phone, address } = auth.user;
      setFormData({
        name: name || "",
        email: email || "",
        phone: phone || "",
        address: address || "",
        password: "", // Keep password field blank on load
      });
    }
  }, [auth?.user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!auth?.token) {
        toast.error("User not authenticated. Please log in again.");
        return;
      }

      // 1. Prepare data to send (only send password if it's not empty)
      const updateData = { name, phone, address };
      if (password) {
        updateData.password = password;
      }

      // 2. Make the PUT request.
      // The Authorization token is automatically included via axios.defaults.headers.common
      const { data } = await axios.put(
        "http://localhost:5000/api/v1/auth/profile",
        updateData
        // *** REMOVED THE HEADERS OBJECT HERE (Corrected) ***
      );

      if (data?.error) {
        toast.error(data.error);
      } else {
        // 3. Update Auth Context and Local Storage
        const updatedAuth = { ...auth, user: data.updatedUser };
        setAuth(updatedAuth);
        localStorage.setItem("auth", JSON.stringify(updatedAuth));
        toast.success("Profile updated successfully");

        // Clear password field after successful update
        setFormData((prev) => ({ ...prev, password: "" }));
      }
    } catch (error) {
      console.log("Profile Update Error:", error);

      // 4. Improved Error Handling
      if (error.response?.status === 401) {
        // This is the error you were seeing, likely due to a bad token/expired session
        toast.error("Session expired or token invalid. Please log in.");
      } else {
        toast.error(
          error.response?.data?.message || "Something went wrong during update."
        );
      }
    }
  };

  return (
    <Layout title="Your Profile">
      <div className="container-fluid m-3 p-3 dashboard">
        <div className="row">
          <div className="col-md-3">
            <UserMenu />
          </div>
          <div className="col-md-8">
            <div className="card p-4 shadow-sm">
              <h4 className="mb-4">User Profile</h4>
              <form onSubmit={handleSubmit}>
                {/* Name Field */}
                <div className="mb-3">
                  <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter your name"
                    required
                  />
                </div>
                {/* Email Field (Disabled) */}
                <div className="mb-3">
                  <input
                    type="email"
                    name="email"
                    value={email}
                    className="form-control"
                    placeholder="Enter your email"
                    disabled // Email usually cannot be changed
                  />
                </div>
                {/* Password Field */}
                <div className="mb-3">
                  <input
                    type="password"
                    name="password"
                    value={password}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter new password (optional)"
                  />
                </div>
                {/* Phone Field */}
                <div className="mb-3">
                  <input
                    type="text"
                    name="phone"
                    value={phone}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter your phone number"
                  />
                </div>
                {/* Address Field */}
                <div className="mb-3">
                  <input
                    type="text"
                    name="address"
                    value={address}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter your address"
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Update Profile
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;