import axios from "axios"
import { instance } from "../axios/axios";
import { getToken, setToken } from "./JwtService";

export const signup=async(data)=>{
    try {
        const response=await axios.post('https://api.escuelajs.co/api/v1/users/',data);
        return response.status;
    } catch (error) {
        console.log(error);
        return 404;
    }

}

export const signin=async(data)=>{
   try {
    const response=await instance.post('/login',data);
    const{access_token}=response.data;
    setToken(access_token);
      return response.status;
   } catch (error) {
    return 400;  
   }
}

export const getProfile=async()=>{
    try {
        const responseBody= await instance.get('/profile');
        console.log(responseBody);
    return responseBody.data;
        
    } catch (error) {
        console.log(error)
        return 'No user'
    }
    
}