import { createBrowserRouter } from "react-router-dom";
import SignUp from "../pages/SignUp";
import SingIn from "../pages/SignIn";
import { ProtectedRoute } from "../ProtectedRoute/ProtectedRoutes";
import Profile from "../pages/Profile";


export const route=createBrowserRouter([
    {
        path:'/',
        element:<SingIn/>
    },
    {
        path:'/signup',
        element:<SignUp/>
    },
    {
        path :'/user/profile',
        element:(<ProtectedRoute>
            <Profile/>
            </ProtectedRoute>)

    }
])