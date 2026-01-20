import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/navbar";

const Donate = () => {
  const { id } = useParams(); // campaign id
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));


  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔐 Protect route
  if (!user) {
    navigate("/Login");
    return null;
  }

 const handlePayment = async () => {
  if (!amount || amount <= 0) {
    alert("Enter a valid amount");
    return;
  }

  if (!window.Razorpay) {
    alert("Razorpay SDK not loaded. Refresh page.");
    return;
  }

  try {
    setLoading(true);

    const res = await axios.post(
      "http://127.0.0.1:8000/api/create-donation-order/",
      {
  username: user.username,
  campaign_id: id,
  amount: Number(amount),
}

    );

    const options = {
      key: res.data.razorpay_key,
      amount: Number(amount) * 100,
      currency: "INR",
      name: "NexusPlay Donations",
      description: "Campaign Donation",
      order_id: res.data.order_id,

      handler: async function (response) {
        await axios.post(
          "http://127.0.0.1:8000/api/verify-payment/",
          {
            donation_id: res.data.donation_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          }
        );

        alert("Donation successful!");
        navigate("/Profile");
      },

      prefill: {
        name: user.fullname || user.username,
        email: user.email,
        contact: user.mobile,
      },

      theme: { color: "#10b981" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  } catch (err) {
    console.error(err);
    alert("Payment failed. Try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <>
      <Navbar />

      <div className="h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-6 rounded-lg shadow-md w-96">
          <h1 className="text-2xl font-bold mb-4 text-center">
            Donate to Campaign
          </h1>

          <input
            type="number"
            placeholder="Enter amount (₹)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border p-2 rounded mb-4"
          />

          <button
            onClick={handlePayment}
            disabled={loading}
            className="w-full bg-emerald-600 text-white py-2 rounded hover:bg-emerald-700 transition"
          >
            {loading ? "Processing..." : "Pay Now"}
          </button>
        </div>
      </div>
    </>
  );
};

export default Donate;
