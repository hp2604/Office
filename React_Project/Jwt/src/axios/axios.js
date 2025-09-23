import axios from "axios";
import { getToken } from "../service/JwtService";

export const instance=axios.create({
    baseURL:'https://api.escuelajs.co/api/v1/auth'
});

instance.interceptors.request.use((config)=>{
    const token = getToken();
    if(token)
    {
        config.headers.Authorization=`Bearer ${token}`
    }
    return config;
})