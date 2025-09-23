import { useState } from "react";
import User from "../Component/User";

export default function UseMemo(){
    const[name,setName]=useState('harsh');
    const[s,setS]=useState(50000);
    const changeName=()=>{
        console.log('CLICKED');
        setName('Don');
        setS(6000);
    }
    return(
    <>
    <User name={name} slary={s} />
    <button onClick={changeName}>Change Name </button>
    </>
);
}