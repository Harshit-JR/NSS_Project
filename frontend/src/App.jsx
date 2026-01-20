import {BrowserRouter, Route, Routes} from 'react-router-dom'
import './App.css'
import "tailwindcss"
import React from 'react'
import Navbar from '../components/navbar'
import Contact_us from '../pages/Contact_us'
import Goal from '../pages/Goal'
import Homepage from '../pages/Homepage'
import About from '../pages/About'
import Profile from '../pages/Profile'
import Login from '../pages/Login'
import Signup from '../pages/Signup'
import AdminPanel from '../pages/AdminPanel'
import EditCampaign from "../pages/EditCampaign";
import Donate from "../pages/Donate";


const App = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Homepage/>}/>
      <Route path='/Contact_us' element={<Contact_us/>}/>
      <Route path='/Goal' element={<Goal/>}/>
      <Route path='/About' element={<About/>}/>
      <Route path='/Profile' element={<Profile/>}/>
      <Route path='/Login' element={<Login/>}/>
      <Route path='/Signup' element={<Signup/>}/>
      <Route path='/admin-panel' element={<AdminPanel/>}/>
      <Route path="/edit-campaign/:id" element={<EditCampaign />} />
      <Route path="/donate/:id" element={<Donate />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
