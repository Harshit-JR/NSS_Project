import React, { useState } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";

const AdminPanel = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user || !user.is_admin) return <Navigate to="/" />;

  const [form, setForm] = useState({
    title: "",
    description: "",
    target_amount: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://127.0.0.1:8000/api/create-campaign/", form);
    alert("Campaign created");
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Create Campaign</h1>

      <input placeholder="Title" onChange={e=>setForm({...form,title:e.target.value})}/>
      <textarea placeholder="Description" onChange={e=>setForm({...form,description:e.target.value})}/>
      <input placeholder="Target Amount" onChange={e=>setForm({...form,target_amount:e.target.value})}/>

      <button className="bg-blue-600 text-white px-4 py-2 mt-4">
        Create
      </button>
    </form>
  );
};

export default AdminPanel;
