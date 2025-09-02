import React, { useState } from "react";
import "./Progess.css";
function Progess()
{
    const[count,setCount]=useState(0);

    const handleClick=()=>{
        setCount(count+1);
    }
    const handlePrev=()=>{
        if(count!=0)
        {
            setCount(count-1);
        }
        
    }
    return(
    <>
    <div className="wrapper">
        <div className="main-container">
            <div className={count>=1? "reached":"box"}>
                <h4>1</h4>
            </div>
            <div className={count>=1? 'filled':"row"}>
            </div>
            <div className={count>=2? "reached":"box"}>
                <h4> 2</h4>
            </div>
            <div className={count>=2? 'filled':"row"}>

            </div>
            <div className={count>=3? "reached":"box"}>
                <h4>3</h4>
            </div>
             <div className={count>=3? 'filled':"row"}>

            </div>
            <div className={count>=4? "reached":"box"}>
                <h4>4</h4>
            </div>

        </div>
        <div className="btn">
          
           <button onClick={handlePrev}  className={count==0 ? 'disable' : 'normal'} > Prev </button>
            <button onClick={handleClick} className={count>=4?'disable '  :"normal"} >Next</button>
        </div>
    </div>
    </>
);
}
export default Progess;