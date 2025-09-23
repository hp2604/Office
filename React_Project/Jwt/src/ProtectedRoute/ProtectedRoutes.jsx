import { Navigate, useNavigate } from "react-router-dom";
import { getToken } from "../service/JwtService";
import Swal from "sweetalert2";

export function ProtectedRoute({ children }) {
  const navigate=useNavigate()
  if (getToken() == null || getToken() == "") {
    Swal.fire({
      icon: "error",
      title: "UnAuthorized Login",
      text: "Login to access Page",
    });
   return <Navigate to='/'/>
    
  }
  return children;
}
