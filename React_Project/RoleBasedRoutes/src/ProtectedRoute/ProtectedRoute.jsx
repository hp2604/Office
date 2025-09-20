import React, { Suspense } from "react";
import { Auth } from "../Auth/Authentication";
import { Navigate, Outlet } from "react-router-dom";
import Swal from "sweetalert2";

function ProtectedRoute({ children, allowedRole }) {
  if (!Auth(allowedRole)) {
    Swal.fire({
      icon: "error",
      title: "Unauthorised Access",
      text: "Login with Desired Role",
    });
    return <Navigate to="/" />;
  }
  return children;
}

export default ProtectedRoute;
