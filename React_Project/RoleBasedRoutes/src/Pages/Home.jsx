import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../Context/UserContext";
import { Box, Button, Card, CardActions, CardContent, Chip, Typography } from "@mui/material";

function Home()
{
    const {user,logout}=useContext(UserContext)
    const navigate = useNavigate();
    
    const dashboard=()=>{
        let url=`/${user.role}/dashboard`
        navigate(url)
    }

    const profile=()=>{
        let url=`/${user.role}/profile`
        navigate(url);
    }
    return(
    <> 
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
                 Welcome  {user.name} <br />
                 <Chip label={user.role} variant="outlined" />
              </Typography>
               
            </CardContent>
            <CardActions sx={{ display: "flex", justifyContent: "center" }}>
              <Button size="small" variant="contained" onClick={dashboard}>
                DashBoard
              </Button>
              <Button size="small" onClick={profile} sx={{backgroundColor:'green',color:'white'}}>
                Profile
              </Button>
            </CardActions>
          </Card>
        </Box>
    </>)
}
export default Home;