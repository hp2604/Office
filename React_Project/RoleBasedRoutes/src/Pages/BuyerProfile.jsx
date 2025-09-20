import React, { useContext } from "react";
import { UserContext } from "../Context/UserContext";
import { useNavigate } from "react-router-dom";

function BuyerProfile(){
     const { logout } = useContext(UserContext);
          const navigate=useNavigate();
          const dashboard=()=>{
            navigate('/buyer/dashboard')
          }
    return(
    <>
    <h3>Buyer Profile Page</h3>
     <button onClick={dashboard}>DashBoard</button>
    <button onClick={logout}>Logout</button>
    </>
    );
}

export default BuyerProfile;