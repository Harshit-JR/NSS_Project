import React from 'react'
import 'tailwindcss'
import {useState} from "react"
import axios from "axios"
import {useNavigate} from "react-router-dom"
import Navbar from '../components/navbar'

const Login = () => {

  const [form, setForm] = useState({username:"", password:""});
  const navigate = useNavigate();

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value})

  const handleSubmit = async (e) => {
  e.preventDefault();

  const res = await axios.post("http://127.0.0.1:8000/api/Login/", {
    username: form.username,
    password: form.password,
  });

 
  localStorage.setItem("token", res.data.access);

  // ✅ STORE USER OBJECT ONLY
  localStorage.setItem("user", JSON.stringify(res.data.user));

  navigate("/");
};

  return (
    <>
    <Navbar/>

    <form onSubmit={handleSubmit}>
  <div className='h-screen w-screen bg-linear-to-br from-blue-800 to-cyan-500 flex items-center justify-center'>
    <div className='flex gap-1'>
      <div className=' bg-red-300 w-80 h-auto bg-[url(/images/Animated.png)] bg-cover bg-center rounded-lg'></div>

      <div className='w-80 h-auto bg-amber-50 rounded-lg p-6 flex flex-col gap-5 justify-center '>
        <h1 className='font-bold text-3xl'>LOGIN !!</h1>
        <input
          type="text"
          name="username"
          onChange={handleChange}
          placeholder='Enter Username'
          className='border border-gray-300 rounded px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-500'
          required
        />
        <input
          type="password"
          name="password"
          minLength={8}
          onChange={handleChange}
          autoComplete="current-password"
          placeholder="At least 8 characters"
          className='border border-gray-300 rounded px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-500'
          required
        />

        <button className="bg-cyan-600 text-white py-2 rounded hover:bg-cyan-700 transition">
          Login
        </button>

        <p className='text-gray-900 font-medium hover:text-emerald-500 underline'>
          <a href="/Signup">Don't have account? Sign UP</a>
        </p>
      </div>
    </div>
  </div>
</form>

    </>
  )
}

export default Login
