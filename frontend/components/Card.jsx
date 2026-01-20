import React, { useState } from 'react'
import "tailwindcss"
import axios from 'axios'
import { useNavigate } from "react-router-dom"

const Card = ({ id, title, description, image, c_price, t_price }) => {
  const navigate = useNavigate()
  const fullimageurl = image ? image : ''
  const user = JSON.parse(localStorage.getItem("user"))

  /* ---------- REGISTER ---------- */
  const handleRegister = async () => {
    if (!user) {
      navigate("/Login")
      return
    }

    await axios.post("http://127.0.0.1:8000/api/register-campaign/", {
      username: user.username,
      campaign_id: id
    })

    alert("Registered for campaign")
  }

  /* ---------- DONATE ---------- */
  const handleDonate = () => {
    if (!user) {
      navigate("/Login")
      return
    }

    // next step: open amount modal / razorpay
    navigate(`/donate/${id}`)
  }

  return (
    <>
      <div className='flex m-2 flex-col h-1/3 flex-wrap rounded-2xl w-96 bg-gray-300'>
        <div className='p-2'>
          <img className='cover rounded-2xl' src={fullimageurl} alt="Error" />
        </div>

        <div className='gap-3 p-3'>
          <h1 className='flex text-3xl font-bold'>{title}</h1>
          <p className='flex text-1xl font-semibold'>{description}</p>

          <ul>
            <li className='text-green-500 font-medium'>
              Current Donation: Rs.{c_price}
            </li>
            <li className='text-orange-500 font-medium'>
              Target Donation: Rs.{t_price}
            </li>
          </ul>

          <div className='flex gap-6 p-3 justify-center'>
            <button
              onClick={handleRegister}
              className='font-bold p-3 text-[#3BC1A8] py-2 bg-[#005461] rounded m-3 hover:bg-cyan-700 transition'
            >
              Register
            </button>

            <button
              onClick={handleDonate}
              className='font-bold p-3 text-[#3BC1A8] py-2 bg-[#005461] rounded m-3 hover:bg-cyan-700 transition'
            >
              Donate
            </button>

            {user?.is_staff && (
              <button
                onClick={() => navigate(`/edit-campaign/${id}`)}
                className="font-bold p-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                Edit
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default Card
