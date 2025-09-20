import React, { useContext } from "react";
import { UserContext } from "../Context/UserContext";
import { useNavigate } from "react-router-dom";

function SellerProfile()
{
      const { logout } = useContext(UserContext);
          const navigate=useNavigate();
          const dashboard=()=>{
            navigate('/seller/dashboard')
          }
    return(
    <>
    <h3>Seller Profile Page</h3>
     <button onClick={dashboard}>DashBoard</button>
    <button onClick={logout}>Logout</button>
    </>
);
}

export default SellerProfile;