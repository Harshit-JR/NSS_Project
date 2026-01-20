import React, { useState } from 'react'
import Navbar from '../components/navbar'
import Card from '../components/Card'
import { useEffect, UseState } from 'react'
import axios from 'axios'

const Homepage = () => {
  const [data, set_data] = useState([]);

  useEffect(()=>{
    axios.get('/api/mdata/')
    .then(res=> set_data(res.data))
    .catch(err => console.log(err));
  },[]);


  return (
    <>
    <Navbar/>
    {/* <Card title="Let's Grow Together" description="Kindly donate to help" current={5638} total={10000} image="/images/imageone.jpg"/> */}
{/* <div className='flex flex-wrap gap-4 px-4 py-2 justify-center'>
    <Card
  title="Let's Grow Together"
  description="Kindly donate to help children grow healthier and stronger."
  current={5638}
  total={10000}
  image="/images/imageone.jpg"
/>

<Card
  title="Education for Every Child"
  description="Support learning by donating for books and school supplies."
  current={4200}
  total={12000}
  image="/images/imagetwo.jpg"
/>

<Card
  title="Healthcare for All"
  description="Help provide medical care and essential health services."
  current={7890}
  total={15000}
  image="/images/imagethree.jpg"
/>

<Card
  title="Empower Women Today"
  description="Your donation helps women gain skills and financial independence."
  current={3100}
  total={8000}
  image="/images/imagefour.jpg"
/>

<Card
  title="Clean Water Mission"
  description="Donate to bring safe and clean drinking water to villages."
  current={9050}
  total={20000}
  image="/images/imagefive.jpg"
/>

<Card
  title="Care for Orphans"
  description="Support orphaned children with shelter, education, and care."
  current={6500}
  total={11000}
  image="/images/imagesix.jpg"
/>

<Card
  title="Disaster Relief Support"
  description="Help families recover from floods, earthquakes, and disasters."
  current={11200}
  total={25000}
  image="/images/imageseven.jpg"
/>

<Card
  title="Skill Development Program"
  description="Train youth with skills that lead to better job opportunities."
  current={4800}
  total={9000}
  image="/images/imageeight.jpg"
/>

<Card
  title="Save Our Environment"
  description="Join us in protecting nature through tree plantation drives."
  current={7200}
  total={14000}
  image="/images/imagenine.jpg"
/>

<Card
  title="Support Elderly Care"
  description="Help senior citizens with healthcare and daily support."
  current={3900}
  total={7000}
  image="/images/imageten.jpg"
/>

</div> */}

<div>
  {data.map((item)=>(
    <Card key={item.id}
    id={item.id}
title = {item.title}
description= {item.description}
image = {item.image}
c_price={item.c_price}
t_price={item.t_price}
/>
  ))}

</div>

    </>
  )
}

export default Homepage