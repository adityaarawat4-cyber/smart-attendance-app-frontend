import {useEffect } from "react"
import {Navigate, Outlet, useNavigate } from "react-router";
import { useState } from "react";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";

const ProtectedRoute = ({ allowRoutes }) => {
    const {user} = useContext(AuthContext);
    if(!user){
        return <Navigate to = "/sign-in"/>
    }
    if(!allowRoutes.includes(user.role)){
        return <Navigate to = "/unauthorized"/>
    }
    return <Outlet/>
}
export default ProtectedRoute