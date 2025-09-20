import { Suspense, useState } from 'react'
import './App.css'
import Login from './Pages/Login'
import ContextProvider, { UserContext } from './Context/UserContext'
import { BrowserRouter, Outlet, Route, RouterProvider, Routes } from 'react-router-dom'


function App() {
  console.log("in app file")
  return (
    <>
  
      <Suspense>
        <Outlet/>
      </Suspense>
    </>
  )
}

export default App
