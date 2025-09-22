import axios from "axios"

export const signup=async(data)=>{
    try {
        const response=await axios.post('https://api.escuelajs.co/api/v1/users/',data);
        return response.status;
    } catch (error) {
        console.log(error);
        return 404;
    }

}