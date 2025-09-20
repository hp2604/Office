import React, { createContext, useContext, useEffect, useState } from "react";
import { getCookie, removeCookie, setCookie } from "../utils/CookieHandler";
import { useNavigate } from "react-router-dom";

export const UserContext = createContext();

function ContextProvider({children}) {
  const[user,setUser]=useState('');
  const navigate=useNavigate();
  useEffect(()=>{
    const storedUser=getCookie();
    if(typeof(storedUser)=='string')
      setUser(JSON.parse(storedUser));
  },[])
  const login=(data)=>{
    setCookie(data);
    console
    setUser(data);
  }
  const logout=()=>{
    removeCookie();
    setUser(null);
    navigate('/')
    
  }
  return (

      <UserContext.Provider value={{user,login,logout}}>
        {children}
      </UserContext.Provider>
    
  );
}

export default ContextProvider;
