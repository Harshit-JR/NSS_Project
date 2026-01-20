import React from 'react'
import Navbar from '../components/navbar'

const Goal = () => {
  return (
    <>
    <Navbar/>
    <div className='bg-[#BBE0EF] p-4 mt-0.5'>
      <h1 className='text-3xl text-[#F16D34] font-bold'>Our Goal</h1>
      <p className='font-normal'>Our goal is to create a positive and lasting impact on society by supporting underprivileged and marginalized communities. We aim to ensure that every individual has access to basic needs, equal opportunities, and the resources required to live a dignified life.</p></div>

      <div className='bg-[#BBE0EF] mt-5 p-4'>
      <h3 className='text-[#161E54] font-bold text-3xl'>We strive to:</h3>
      <ul className=' p-4 *:list-disc'>
        <li>Improve access to education and skill development</li>
        <li>Promote health, nutrition, and well-being</li>
        <li>Empower women, children, and youth</li>
        <li>Encourage social equality and community development</li>
        <li>Support sustainable and long-term solutions for societal challenges</li>
      </ul>
    </div>

    </>
  )
}

export default Goal
