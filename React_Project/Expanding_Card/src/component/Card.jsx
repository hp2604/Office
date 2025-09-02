import React, { useState } from "react";
import './Card.css'
import Image1 from '/src/assets/Image1.avif';
import Image2 from '/src/assets/Image2.avif'
import Image3 from '/src/assets/Image3.avif'
import Image4 from '/src/assets/Image4.avif'
import Image5 from '/src/assets/Image5.avif'
function Card(){
    const [act1,setAct1]=useState(true);
    const [act2,setAct2]=useState(false);
    const [act3,setAct3]=useState(false);
    const [act4,setAct4]=useState(false);
    const [act5,setAct5]=useState(false);

    const handleChange1=()=>{
        setAct1(true);
        setAct2(false);
        setAct3(false);
        setAct4(false);
        setAct5(false);
    }
       const handleChange2=()=>{
        setAct1(false);
        setAct2(true);
        setAct3(false);
        setAct4(false);
        setAct5(false);
    }
       const handleChange3=()=>{
        setAct1(false);
        setAct2(false);
        setAct3(true);
        setAct4(false);
        setAct5(false);
    }
       const handleChange4=()=>{
        setAct1(false);
        setAct2(false);
        setAct3(false);
        setAct4(true);
        setAct5(false);
    }
       const handleChange5=()=>{
        setAct1(false);
        setAct2(false);
        setAct3(false);
        setAct4(false);
        setAct5(true);
    }
    
    return(
    <>
    <div id="container">
        <div  className={act1?'active':'panel'} style={{ backgroundImage:`url(${Image1})`}} onClick={handleChange1}>
            <h2 className={act1?'activeheading': 'normal'}>Explore The World</h2>
        </div>
        <div className={act2?'active':'panel'} style={{ backgroundImage:`url(${Image2})`}} onClick={handleChange2}>
            <h2 className={act2?'activeheading': 'normal'}>Wild Forest</h2>
        </div>
        <div className={act3?'active':'panel'} style={{ backgroundImage:`url(${Image3})`}} onClick={handleChange3}>
            <h2 className={act3?'activeheading': 'normal'}>Sunny Beach</h2>
        </div>
        <div className={act4?'active':'panel'} style={{ backgroundImage:`url(${Image4})`}} onClick={handleChange4}>
            <h2 className={act4?'activeheading': 'normal'}>City on Winter</h2>
        </div>
        <div className={act5?'active':'panel'} style={{ backgroundImage:`url(${Image5})`}} onClick={handleChange5}>
            <h2 className={act5?'activeheading': 'normal'}>Mountains - Clouds</h2>
        </div>
    </div>
    </>
);
}

export default Card;