import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, Navigate } from "react-router-dom";
import Navbar from "../components/navbar";

const EditCampaign = () => {
  const { id } = useParams();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!user || !user.is_admin) {
    return <Navigate to="/" />;
  }

  const [form, setForm] = useState({
    title: "",
    description: "",
    target_amount: "",
    image: null
  });

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/mdata/${id}/`)
      .then(res => {
        setForm({
          title: res.data.title,
          description: res.data.description,
          target_amount: res.data.t_price,
          image: null
        });
      });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("title", form.title);
    data.append("description", form.description);
    data.append("target_amount", form.target_amount);
    if (form.image) data.append("image", form.image);

    await axios.put(
      `http://127.0.0.1:8000/api/update-campaign/${id}/`,
      data,
      { headers: { "Content-Type": "multipart/form-data" } }
    );

    alert("Campaign updated successfully");
  };

  return (
    <>
      <Navbar />
      <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded shadow">
        <h1 className="text-2xl font-bold mb-4">Edit Campaign</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            className="border p-2 rounded"
          />

          <textarea
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
            className="border p-2 rounded"
          />

          <input
            type="number"
            value={form.target_amount}
            onChange={e => setForm({ ...form, target_amount: e.target.value })}
            className="border p-2 rounded"
          />

          <input
            type="file"
            accept="image/*"
            onChange={e => setForm({ ...form, image: e.target.files[0] })}
          />

          <button className="bg-green-600 text-white py-2 rounded">
            Update Campaign
          </button>
        </form>
      </div>
    </>
  );
};

export default EditCampaign;
