import React, { useContext, useState } from "react";
import { UserContext } from "../Context/UserContext";
import { useNavigate } from "react-router-dom";
import { Box, Skeleton } from "@mui/material";

function SellerDashBoard() {
  const [Show, setShow] = useState(true);
  const { logout } = useContext(UserContext);
  const profile = () => {
    navigate("/seller/profile");
  };
  const navigate = useNavigate();
  setTimeout(() => {
    setShow(false);
  }, 2000);
  return (
    <>
      {Show ? (
        <Box >
          <Skeleton />
          <Skeleton animation="wave" />
          <Skeleton animation={Show} />
        </Box>
      ) : (
        <div>
          {" "}
          <h2>hello Seller</h2>
          <button onClick={profile}>Profile Page</button>
          <button onClick={logout}>Logout</button>
        </div>
      )}
    </>
  );
}

export default SellerDashBoard;
