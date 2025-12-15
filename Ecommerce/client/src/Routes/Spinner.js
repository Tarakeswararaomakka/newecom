import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Spinner = ({ path = "login" }) => {
  const [count, setCount] = useState(5);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Decrement count every second
    const interval = setInterval(() => {
      setCount((prev) => prev - 1);
    }, 1000);

    // Redirect when count reaches 0
    if (count <= 0) {
      clearInterval(interval);
      if (!path || path === "/") {
        navigate("/", { state: location?.state });
      } else {
        navigate(`/${path}`, { state: location?.state });
      }
    }
    return () => clearInterval(interval);
  }, [count, navigate, location, path]);

  return (
    <div
      className="d-flex justify-content-center align-items-center flex-column"
      style={{ height: "100vh" }}
    >
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <h4 className="mt-3">
        Redirecting to {path} in {count} second{count !== 1 ? "s" : ""}...
      </h4>
    </div>
  );
};

export default Spinner;
