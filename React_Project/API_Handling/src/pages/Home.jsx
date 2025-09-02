import React, { useEffect, useState } from "react";
import axios from "axios";
import { fetchRecipes } from "../service/api";
import Card from "../component/Card";
function Home(){

    const[recipesData,setRecipesData]=useState([]);
    const api='https://dummyjson.com/recipes';
     useEffect(()=>{
        fetchDish()
    },[]);
     const fetchDish=async()=>{
     const response=await axios.get(api);
     setRecipesData(response.data.recipes);
   }
      

    return(
    <>
    {
        recipesData.map((cur)=>{return(<Card recipe={cur}/>)
        })
    }

    </>
);
};

export default Home;