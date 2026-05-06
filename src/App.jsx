import React from 'react'
import "./style/global.css"
import {Routes, Route} from "react-router-dom"
import Navbar from './components/Navbar'
import Home from './pages/Home'
import AddProperty from './pages/AddProperty'
import Dashboard from './pages/Dashboard'
import MyPrperties from './pages/MyPrperties'
import Properties from './pages/Properties'
import Login from './pages/Login'
import Register from './pages/Register'

function App() {

  return (
   <>
   <Navbar />
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/addProperty" element={<AddProperty/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/myProperties" element={<MyPrperties/>}/>
        <Route path="/properties" element={<Properties/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
      </Routes>
     </>
  )
}

export default App
