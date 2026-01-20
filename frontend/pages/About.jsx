import React from 'react'
import Navbar from '../components/navbar'

const About = () => {
  return (
     <>
     <Navbar/>
    <div className='bg-emerald-200 p-4 m-2'>
        <h1 className='text-cyan-500 font-bold text-3xl'>Who We Are</h1>
        <p className='m-3 font-semibold text-1xl'>
We are a non-profit organization committed to creating meaningful and lasting change in society. Our NGO works at the grassroots level to support underprivileged communities by addressing critical issues such as education, healthcare, environment, and social welfare. We believe that every individual deserves dignity, opportunity, and a better quality of life.</p>
    </div>
    <div className='bg-emerald-200 p-4 m-2'>
        <h1 className='text-cyan-500 font-bold text-3xl'>Our Vision</h1>
        <p className='m-3 font-semibold text-1xl'>To build an inclusive, empowered, and sustainable society where every person has access to basic needs, equal opportunities, and the ability to thrive.</p>
    </div>

    <div className='bg-emerald-200 p-4 m-2'>
        <h1  className='text-cyan-500 font-bold text-3xl'>Transparency & Trust</h1>
        <p className='m-3 font-semibold text-1xl'>We believe in complete transparency. Every donation and contribution is used responsibly, and we maintain clear records of our activities, finances, and outcomes.</p>
    </div>
    <div className='bg-emerald-200 p-4 m-2'>
        <h1  className='text-cyan-500 font-bold text-3xl'>Join Our Journey</h1>
        <p className='m-3 font-semibold text-1xl'>Change is possible when people come together. Whether you choose to donate, volunteer, or partner with us, your support helps transform lives and build a better future.</p>
    </div>

    </>
  )
}

export default About
