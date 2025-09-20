import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Login from "../Pages/Login";
import ProtectedRoute from "../ProtectedRoute/ProtectedRoute";
import ContextProvider from "../Context/UserContext";
import SellerDashBoard from "../Pages/SellerDashBoard";
import SellerProfile from "../Pages/SellerProfile";
import BuyerDashBoard from "../Pages/BuyerDashBoard";
import BuyerProfile from "../Pages/BuyerProfile";
import AdminDashBoard from "../Pages/AdminDashBoard";
import AdminProfile from "../Pages/AdminProfile";
import Home from "../Pages/Home";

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
                <AdminDashBoard/>
            </ContextProvider>
        </ProtectedRoute>
    )
},
{
    path:'/admin/profile',
    element: (
        <ProtectedRoute allowedRole={['admin']}>
              <ContextProvider>
                <AdminProfile/>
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
                <SellerDashBoard/>
            </ContextProvider>
        </ProtectedRoute>
    )
},

{
    path:'/seller/profile',
    element: (
        <ProtectedRoute allowedRole={['seller']}>
              <ContextProvider>
                <SellerProfile/>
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
                <BuyerDashBoard/>
            </ContextProvider>
        </ProtectedRoute>
    )
},

{
    path:'/buyer/profile',
    element: (
        <ProtectedRoute allowedRole={['buyer']}>
              <ContextProvider>
                <BuyerProfile/>
            </ContextProvider>
        </ProtectedRoute>
    )
},

   

]);