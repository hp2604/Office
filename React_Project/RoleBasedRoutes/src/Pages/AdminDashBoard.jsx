import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../Context/UserContext";
import { Box, Skeleton } from "@mui/material";

function AdminDashBoard() {
  const { logout } = useContext(UserContext);
  const [Show,setShow]=useState(true);
  const profile = () => {
    navigate("/admin/profile");
  };
  const navigate = useNavigate();
   setTimeout(() => {
    setShow(false);
    }, 2000);
  return (
    <>
    {
        Show ? ( <Box >
      <Skeleton />
      <Skeleton animation="wave" />
      <Skeleton animation={Show} />
    </Box>) :(<div><h2>hello Admin</h2>
      <button onClick={profile}>Profile Page</button>
       <button onClick={logout}>Logout</button></div>)

    }
      
    </>
  );
}

export default AdminDashBoard;
