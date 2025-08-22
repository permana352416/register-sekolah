import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthProvider";

// 🔐 Komponen proteksi route dengan dukungan role
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading session...</div>;

  // 🚫 Belum login → ke /login
  if (!user) return <Navigate to="/login" replace />;

  // 🔍 Role tidak sesuai → ke /unauthorized
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;
