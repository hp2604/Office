import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../Context/UserContext";

function Home()
{
    const {user}=useContext(UserContext)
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
    <h2>Welcome {user.role}</h2>
     <button onClick={dashboard} >DashBoard</button>
    <button onClick={profile}>Profile</button>
    </>)
}
export default Home;