import React, {useState, useEffect} from "react";
import Navbar from "../components/navbar";
import "tailwindcss";
import { Navigate } from "react-router-dom";
import axios from "axios"

const Profile = () => {

  const storedUser = JSON.parse(localStorage.getItem("user"));

  if(!storedUser){
    return <Navigate to="/Login"/>
  }
  const [user, setUser] = useState(storedUser);

 const handleSave = async () => {
  try {
    const res = await axios.put(
      "http://127.0.0.1:8000/api/UpdateProfile/",
      user
    );

    localStorage.setItem("user", JSON.stringify(res.data));
    alert("Profile updated successfully!");
  } catch (err) {
    console.log(err);
    alert("Failed to update profile");
  }
};

const [donations, setDonations] = useState([]);

useEffect(() => {
  axios
    .get("http://127.0.0.1:8000/api/my-donations/", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
    .then((res) => {
      setDonations(Array.isArray(res.data) ? res.data : []);
    })
    .catch((err) => {
      console.log(err);
      setDonations([]);
    });
}, []);



  return (
    <>
      <Navbar />
      <div>
        <div>
          <div className="flex items-center m-4 p-2 gap-4">
            <div className="bg-cover bg-center rounded-full shadow-lg size-16 shrink-0 bg-[url('/images/imageseven.jpg')]"></div>

            <div className="flex-1">
              <h1 className="font-bold text-gray-800">{user.fullname}</h1>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>

            <button onClick={handleSave} className="bg-emerald-500 h-10 hover:bg-emerald-600 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-all active:scale-95">
              Save
            </button>
          </div>
        </div>

        <div className=" max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 m-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700 ml-1">
                Full Name
              </label>
             <input type="text" value={user.fullname||""}  onChange={(e)=> setUser({...user, fullname: e.target.value})} className="w-full p-2.5 border border-gray-300 rounded-lg shadow-sm outline-none focus:ring-2 focus:ring-emerald-500"/>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700 ml-1">
                Country
              </label>
              <input
                type="text"
                value={user.country||""} onChange={(e)=> setUser({...user, country: e.target.value})}
                className="w-full p-2.5 border border-gray-300 rounded-lg shadow-sm outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700 ml-1">
                Email
              </label>
              <input
                type="email"
                value={user.email||""}
                disabled
                className="w-full p-2.5 border border-gray-300 rounded-lg shadow-sm outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700 ml-1">
                Date of Birth
              </label>
              <input
                type="date"
                value={user.dob||""}
                onChange={(e)=> setUser({...user, dob:e.target.value})}
                className="w-full p-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700 ml-1">
                Mobile Number
              </label>
              <input
                type="text"
                 value={user.mobile || ""}
                 onChange={(e)=> setUser({...user, mobile: e.target.value})}
                className="w-full p-2.5 border border-gray-300 rounded-lg shadow-sm outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700 ml-1">
                Select Gender
              </label>
              <select  value={user.gender || "None"} onChange={(e) => setUser({ ...user, gender: e.target.value })} className="w-full p-2.5 border border-gray-300 rounded-lg outline-none bg-white focus:ring-2 focus:ring-emerald-500 transition-all">
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Rather-not-say">Rather Not Say</option>
                <option value="None">None</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-md mt-10">
            <table className="w-full border-collapse bg-white text-left text-sm text-gray-500">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 font-medium text-gray-900">
                    Donor / Campaign
                  </th>
                  <th className="px-6 py-4 font-medium text-gray-900">Date</th>
                  <th className="px-6 py-4 font-medium text-gray-900">
                    Status
                  </th>
                  <th className="px-6 py-4 font-medium text-gray-900">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 border-t border-gray-100">

  {donations.length === 0 && (
    <tr>
      <td colSpan="4" className="text-center p-6 text-gray-400">
        No donation history found
      </td>
    </tr>
  )}

  {donations.map((d, index) => (
    <tr key={index} className="hover:bg-gray-50">
      <td className="px-6 py-4">
        <div className="font-medium text-gray-900">
          {user.fullname || user.username}
        </div>
        <div className="text-gray-400 text-xs">
          {d.campaign}
        </div>
      </td>

      <td className="px-6 py-4 text-xs">
        {new Date(d.date).toDateString()}
      </td>

      <td className="px-6 py-4">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold
          ${
            d.status === "Success"
              ? "bg-green-50 text-green-600"
              : d.status === "Created"
              ? "bg-yellow-50 text-yellow-600"
              : "bg-red-50 text-red-600"
          }`}
        >
          {d.status}
        </span>
      </td>

      <td className="px-6 py-4 font-bold text-gray-900">
        ₹{d.amount}
      </td>
    </tr>
  ))}
</tbody>


            </table>
          </div>
        </div>
      </div>
    </>
  ); 
};

export default Profile;
