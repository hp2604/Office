
import  React, { use, useContext, useState } from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import PersonIcon from '@mui/icons-material/Person';
import { Box, Skeleton } from '@mui/material';
import { CircleUserRound } from 'lucide-react';
import { getProfile } from "../service/AuthService";
import { removeToken } from "../service/JwtService";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [data, setData] = useState("");
  const[show,setShow]=useState(false);
  const navigate=useNavigate();
  const detail = async () => {
    if(!show)
    {
      let response = await getProfile();
    setData(response);
    setShow(true);

    }
    setShow(!show);
    
    console.log(response);
  };
  const logout=()=>{
    removeToken();
    navigate('/');

  }
  return (
    <>
          { !show &&  (<Box sx={{display:'flex',justifyContent:'center'}}><Button size="small" variant="contained" onClick={detail} >Show Profile</Button>
            <Button size="small" onClick={logout} sx={{backgroundColor:'red',color:'white'}} >Logout</Button></Box>)}
       
    {show &&(<Box
            component={"div"}
            sx={{ display: "flex", justifyContent: "center", m: 5 }}
          >
        <Card sx={{width:{xs:'100%',sm:'100%',lg:"30%"}} }>
          <CardContent>
            <Box component={'div'} sx={{display:'flex', justifyContent:'center'}}>
                 <CircleUserRound className=' w-10 h-15 md:w-20' strokeWidth={1} />
            </Box>
            
            <Typography gutterBottom variant="h6" component="div" sx={{textAlign:'center'}}>
              Profile Page
            </Typography>
             <Typography
                    variant="body2"
                    sx={{ color: "text.primary", textAlign: "center" }}
                  >
                    Name : {data.name}
                    <br />
                    Role : { data.role}
                    <br />
                    Password : {data.password}
                    <br />
                    Email :{data.email}
    
                  </Typography>
            
          </CardContent>
          <CardActions sx={{display:'flex',justifyContent:'center'}}>
             <Button size="small" variant="contained" onClick={detail} >Show Profile</Button>
            <Button size="small" onClick={logout} sx={{backgroundColor:'red',color:'white'}} >Logout</Button>
          </CardActions>
        
        </Card>
        </Box>)
        }
     
     
    </>
  );
}
