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
import { UserContext } from '../Context/UserContext';
import { useNavigate } from 'react-router-dom';
export default function ProfileCard() {
  const{user,logout}=useContext(UserContext);
  const navigate = useNavigate();
  const [show, setShow] = useState(true);

  const dashboard = () => {
    let url = `/${user.role}/dashboard`;
    navigate(url);
  };
   setTimeout(() => {
    setShow(false);
    }, 1000);
  return (<>
  {
    show?( <Box>
          <Skeleton />
          <Skeleton animation="wave" />
          <Skeleton animation={show} />
        </Box>):(<Box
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
                Name : {user.name}
                <br />
                Role : { user.role}
                <br />
                Password : {user.password}

              </Typography>
        
      </CardContent>
      <CardActions className=' flex justify-center'>
        <Button size="small" variant="contained" onClick={dashboard}>Dashboard</Button>
        <Button size="small" onClick={logout} sx={{backgroundColor:'red',color:'white'}} >Logout</Button>
      </CardActions>
    </Card>
    </Box>)
  }
   
  </>
   
  );
}
