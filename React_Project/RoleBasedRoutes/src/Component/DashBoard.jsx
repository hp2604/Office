import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Skeleton,
  Typography,
} from "@mui/material";
import { CircleUserRound } from "lucide-react";
import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../Context/UserContext";

let content = "";

const updateContent = (role) => {
  switch (role) {
    case "admin":
      content = "Total Seller :2 \n Total Buyer : 4";
      break;
    case "seller":
      content = "Total Sells : 10";
      break;
    case "buyer":
      content = "Total Purchase :20";
      break;
  }
};
export function DashBoard() {
  const { user, logout } = useContext(UserContext);
  const navigate = useNavigate();
  const [show, setShow] = useState(true);

  const profile = () => {
    let url = `/${user.role}/profile`;
    navigate(url);
  };
   setTimeout(() => {
    setShow(false);
    }, 1000);
  updateContent(user.role);
 
  return (
    <>
      {show ? (
        <Box>
          <Skeleton />
          <Skeleton animation="wave" />
          <Skeleton animation={show} />
        </Box>
      ) : (
        <Box
          component={"div"}
          sx={{ display: "flex", justifyContent: "center", m: 5 }}
        >
          <Card sx={{ width: { xs: "100%", sm: "100%", lg: "30%" } }}>
            <CardContent>
              <Typography
                gutterBottom
                variant="h6"
                component="div"
                sx={{ textAlign: "center" }}
              >
                {user.role.toUpperCase()} DASHBOARD
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "text.primary", textAlign: "center" }}
              >
                {content}
              </Typography>
            </CardContent>
            <CardActions sx={{ display: "flex", justifyContent: "center" }}>
              <Button size="small" variant="contained" onClick={profile}>
                Profile
              </Button>
              <Button size="small" onClick={logout} sx={{backgroundColor:'red',color:'white'}}>
                Log Out
              </Button>
            </CardActions>
          </Card>
        </Box>
      )}
    </>
  );
}
