import axios from'axios';


const single='https://dummyjson.com/recipes';

export const fetchRecipes= async()=>{
    const response=await axios.get(api);
    console.log(response.data.recipes);
    return response;
}