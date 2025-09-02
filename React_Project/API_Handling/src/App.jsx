import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Dish from './pages/dish'

function App() {
  

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route  path='/' element={<Home/>}/>
      <Route path='/singleRecipe/:id' element={<Dish/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
