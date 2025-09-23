import { useState } from 'react'
import './App.css'
import AuthProvider from './AuthProvider'
import LoginButton from './Child';
function App() {
  return (
    <>
       <AuthProvider/>
    </>
  );
}

export default App
