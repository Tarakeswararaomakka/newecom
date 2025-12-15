import React from "react";
import Layout from "../../Components/Layout/Layout";
import AdminMenu from "../../Components/Layout/AdminMenu"
import { useAuth } from "../../context/auth";
import {
  FaUserShield,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

const AdminDashboard = () => {
  const [auth] = useAuth();
  const { user } = auth;

  return (
    <Layout title="Admin Dashboard">
      <div className="container-fluid py-4">
        <div className="row">
          {/* Sidebar */}
          <div className="col-md-3 mb-3">
       <AdminMenu/>
          </div>

          {/* Dashboard Content */}
          <div className="col-md-9">
            <div className="card shadow-lg">
              <div className="card-header bg-primary text-white">
                <h3 className="m-0">Admin Dashboard</h3>
              </div>

              <div className="card-body">
                {/* Welcome */}
                <div className="alert alert-success">
                  <h4>Hello, {user?.name}</h4>
                  <p>Welcome to the Admin Panel! Manage everything here.</p>
                </div>

                {/* Info Grid */}
                <div className="row g-4">
                  <div className="col-md-6">
                    <div className="p-3 border rounded bg-light">
                      <FaUserShield className="text-primary me-2" />
                      <strong>Name:</strong>
                      <p className="m-0">{user?.name}</p>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="p-3 border rounded bg-light">
                      <FaEnvelope className="text-primary me-2" />
                      <strong>Email:</strong>
                      <p className="m-0">{user?.email}</p>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="p-3 border rounded bg-light">
                      <FaPhone className="text-primary me-2" />
                      <strong>Phone:</strong>
                      <p className="m-0">{user?.phone}</p>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="p-3 border rounded bg-light">
                      <FaMapMarkerAlt className="text-primary me-2" />
                      <strong>Address:</strong>
                      <p className="m-0">{user?.address}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
