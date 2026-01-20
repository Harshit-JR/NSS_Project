import React from 'react'
import 'tailwindcss'
import axios from 'axios'
import {useState} from "react"
import Navbar from '../components/navbar'
import { useNavigate } from 'react-router-dom'


const Signup = () => {
const [form, setForm] = useState({
  username:"",
  fullname:"",
  email:"",
  password:"",
  dob:"",
  gender:"",
  country:"",
  mobile:""
});

const navigate = useNavigate();

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async (e)=>{
    e.preventDefault();
    try{
    await axios.post("http://127.0.0.1:8000/api/Signup/", form);
    alert("Registered Successfully! ");
    navigate("/Login");
  } catch(err){
    alert("Signup failed");
    console.log(err.response?.data);
  }
};

    return (
    <>
    <Navbar/>

<form onSubmit={handleSubmit}>
  <div className='h-screen w-screen bg-linear-to-br from-blue-800 to-cyan-500 flex items-center justify-center'>
    <div className='flex gap-1'>
      <div className=' bg-red-300 w-96 h-auto bg-[url(/images/Animated.png)] bg-cover bg-center rounded-lg'></div>

      <div className='w-96 h-auto bg-amber-50 rounded-lg p-6 flex flex-col gap-2.5 justify-center '>
        <h1 className='font-bold text-3xl'>Sign UP !!</h1>

        <input type="text" name="username" placeholder='Username' onChange={handleChange}
          className='border border-gray-300 rounded px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-500' required/>

        <input type="text" name="fullname" placeholder='Enter Full Name' onChange={handleChange}
          className='border border-gray-300 rounded px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-500' required/>

        <input type="date" name="dob" onChange={handleChange}
          className='border border-gray-300 rounded px-3 py-2 text-gray-500 outline-none focus:ring-2 focus:ring-cyan-500'/>

        <input type="email" name="email" placeholder='Email*' onChange={handleChange}
          className='border border-gray-300 rounded px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-500' required/>

        <input type="tel" name="mobile" placeholder='10-digit mobile no. *' onChange={handleChange}
          className='border border-gray-300 rounded px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-500' required/>

        <input type="password" name="password" placeholder="Password(min 8 characters)*" onChange={handleChange} minLength={8}
          className='border border-gray-300 rounded px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-500' required/>

        <input type="text" name="country" placeholder="Country" onChange={handleChange}
          className='border border-gray-300 rounded px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-500'/>

        <select name="gender" onChange={handleChange}
          className='border border-gray-300 rounded px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-500'>
          <option value="">Select Gender</option>
         <option value="Male">Male</option>
         <option value="Female">Female</option>
         <option value="Rather-not-say">Rather Not Say</option>
         <option value="None">None</option>
        </select>


        <button className="bg-cyan-600 text-white py-2 rounded hover:bg-cyan-700 transition">
          Sign-Up
        </button>

        <p className='text-gray-900 font-medium hover:text-emerald-500 underline'>
          <a href="/Login">Already have an account? Login</a>
        </p>
      </div>
    </div>
  </div>
</form>

    </>
  
  )
}

export default Signup
