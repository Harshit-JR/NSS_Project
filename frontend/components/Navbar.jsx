import React from 'react'
import "tailwindcss"
import {useNavigate} from "react-router-dom"

const Navbar = () => {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleProfileClick=()=>{
  const user = JSON.parse(localStorage.getItem("user"));

    if(!user){
      navigate("/Login");
    }

    else{
      navigate("/Profile")
    }

  };

  const handleLogout = () => {
  localStorage.removeItem("user");
  navigate("/Login");
};


  return (
    <nav className='w-auto h-16 bg-fuchsia-400 flex items-center flex-wrap content-start' >
        <ul className='font-medium flex text-shadow-green-400 gap-10 absolute right-6 *:hover:text-red-600 cursor-pointer'>
            <li><a href="/">Home</a></li>
            <li><a href="/Goal">Goal</a> </li>
            <li><a href="About">About</a> </li>
            <li><a href="/Contact_us"> Contact Us</a></li>
            <li><img src="##" alt="Profile" className="cursor-pointer" onClick={handleProfileClick} /></li>
            {localStorage.getItem("user") && (
         <li onClick={handleLogout} className=" cursor-pointer hover:text-red-700">Logout</li>)}
         {user?.is_admin && (
       <li onClick={() => navigate("/admin-panel")} className="cursor-pointer">Admin</li>)}
        </ul>
        
    </nav>
    

  )
}

export default Navbar

//.\venv\Scripts\Activate.ps1

