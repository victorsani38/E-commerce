import {Router, Routes, Route, Navigate} from "react-router-dom"
import { Toaster } from "react-hot-toast"


import React from 'react'
import HomePage from "./pages/HomePage"
import LoginPage from "./pages/LoginPage"
import SignUpPage from "./pages/SignUpPage"
import useAuth from "./hooks/useAuth"
import NavBar from "./components/NavBar"
import AdminDashboard from "./pages/AdminDashboard"

const App = () => {

  const {authUser:user} = useAuth()
  return (
    <div className="min-h-screen bg-gray-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="inset-0  absolute">
          <div className="absolute top-0 right-1/2 translate-x-1/2 w-full h-full 
bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.3)_0%,rgba(10,80,60,0.2)_45%,rgba(0,0,0,0.1)_100%)]"/>

        </div>
      </div>
        <div className="relative z-50 pt-20">
        <NavBar/>
        <Routes>
          <Route path="/" element={!user ? <Navigate to="/login"/> : <HomePage/>}/>
          <Route path="/admin-dashboard" element={user?.role === "admin" ? <AdminDashboard/> : <Navigate to="/login"/>}/>
          <Route path="/login" element={user ? <Navigate to="/"/> : <LoginPage/>}/>
          <Route path="/sign-up" element={user ? <Navigate to="/"/> : <SignUpPage/>}/>
        </Routes>
        </div>
        <Toaster toastOptions={{position:"top-right", duration:2000}}/>
    </div>
  )
}

export default App
