import React, { useContext } from "react";
import { UserContext } from "../Context/UserContext";
import { useNavigate } from "react-router-dom";

function AdminProfile(){
      const { logout } = useContext(UserContext);
      const navigate=useNavigate();
      const dashboard=()=>{
        navigate('/admin/dashboard')
      }
    return(
    <>
    <h3>Admin Profile Page</h3>
    <button onClick={dashboard}>DashBoard</button>
    <button onClick={logout}>Logout</button>
    </>
    );
}

export default AdminProfile;