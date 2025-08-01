// src/components/PrivateRoute.jsx
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("spectra_token");
  // const name = localStorage.getItem("spectra_name");

  if (!token ) {
    return <Navigate to="/auth" replace />;
  }

  return children;
};

export default PrivateRoute;
