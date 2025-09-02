import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
function Card({recipe}){
    const[id,setId]=useState('');
    const navigate=useNavigate();
    const handleClick=(rid)=>{
       navigate(`/singleRecipe/${recipe.id}`)
    }
    return(
    <>
    <img src={recipe.image} alt="" />
    <h3> Tittle { recipe.name}</h3>
    <p>Prepartion Time : { recipe.prepTimeMinutes}</p>
    <p>Cook Time :{recipe.cookTimeMinutes}</p>
    <p>Difficulty :{recipe.difficulty}</p>
    <p>Rating :{recipe.rating}</p>
    <button onClick={e=>handleClick()}> See Recipe</button>
    </>
);
};

export default Card;