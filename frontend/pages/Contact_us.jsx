import React from 'react'
import Navbar from '../components/navbar'
import "tailwindcss"

const Contact_us = () => {
  return (
    <>
    <Navbar/>
    <div className='bg-gray-500 w-full h-max p-5 flex justify-center'>
        <h1 className='text-yellow-300 text-5xl font-bold' >Contact Us</h1>
    </div>

    <div className='w-full h-full '>
        <ul className='bg-emerald-100 text-2xl text-black p-10'>
            <li>Email:     abc@gmail.com </li>
            <li>Contact No. : 8239253XXX</li>
            <li className='whitespace-pre-wrap'>
              Address: Harshit Varhat
              Rajendra Bhawan
ABN Road / Hydrology Road,
Indian Institute of Technology Roorkee,
Roorkee, Uttarakhand 247667, 
India. </li>
        </ul>
    </div>

    </>
  )
}

export default Contact_us
