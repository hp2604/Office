import { BrowserRouter, Route, Routes,Outlet } from "react-router-dom"
import SingIn from "./pages/SignIn"
import SignUp from "./pages/SignUp"
import Profile from "./pages/Profile"
import { Suspense } from "react"


function App() {

  return (
    <>
    <Suspense>
      <Outlet/>
    </Suspense>
    </>
  )
}

export default App
