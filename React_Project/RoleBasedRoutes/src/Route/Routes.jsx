import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Login from "../Pages/Login";
import ProtectedRoute from "../ProtectedRoute/ProtectedRoute";
import ContextProvider from "../Context/UserContext";
import Home from "../Pages/Home";
import { DashBoard } from "../Component/DashBoard";
import ProfileCard from "../Component/ProfileCard";

export const route=createBrowserRouter([

    //Public Route {/login}
{
    path:'/',
    element: (
        <ContextProvider>
            <Login/>
        </ContextProvider>
)
},
{
    path:'/home',
    element: (
        <ProtectedRoute allowedRole={['admin','buyer','seller']}>
             <ContextProvider>
            <Home/>
        </ContextProvider>
        </ProtectedRoute>
       
)
},


    //Private Route of Admin 
{
    path:'/admin/dashboard',
    element: (
        <ProtectedRoute allowedRole={['admin']}>
              <ContextProvider>
                <DashBoard/>
            </ContextProvider>
        </ProtectedRoute>
    )
},
{
    path:'/admin/profile',
    element: (
        <ProtectedRoute allowedRole={['admin']}>
              <ContextProvider>
                <ProfileCard/>
            </ContextProvider>
        </ProtectedRoute>
    )
},

  // Private Route For Seller 
{
    path:'/seller/dashboard',
    element: (
        <ProtectedRoute allowedRole={['seller']}>
              <ContextProvider>
                 <DashBoard/>
            </ContextProvider>
        </ProtectedRoute>
    )
},

{
    path:'/seller/profile',
    element: (
        <ProtectedRoute allowedRole={['seller']}>
              <ContextProvider>
                <ProfileCard/>
            </ContextProvider>
        </ProtectedRoute>
    )
},
    // Private Route For Buyer
{
    path:'/buyer/dashboard',
    element: (
        <ProtectedRoute allowedRole={['buyer']}>
              <ContextProvider>
                 <DashBoard/>
            </ContextProvider>
        </ProtectedRoute>
    )
},

{
    path:'/buyer/profile',
    element: (
        <ProtectedRoute allowedRole={['buyer']}>
              <ContextProvider>
                <ProfileCard/>
            </ContextProvider>
        </ProtectedRoute>
    )
},

   

]);