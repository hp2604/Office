import React from "react";
import { useParams } from "react-router-dom";
import { useState ,useEffect} from "react";
import axios from "axios";
import Card from "../component/Card";
function Dish(){

    let {id}=useParams();
    const api=`https://dummyjson.com/recipes/${id}`;
     const[recipesData,setRecipesData]=useState([]);
     useEffect(()=>{
        fetchDish()
    },[]);
     const fetchDish=async()=>{
     const response=await axios.get(api);
     setRecipesData(response.data);
     console.log(response);
   }
   return(
    <>
    <Card recipe={recipesData}/>

    </>
);
}

export default Dish;