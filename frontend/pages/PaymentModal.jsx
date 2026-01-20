import React from 'react'
import tailwind from "tailwindcss"

const PaymentModal = ({amount, onSuccess, onClose}) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-96">
        <h2 className="text-xl font-bold mb-4">Fake Payment Gateway</h2>
        <p className="mb-4">Amount: ₹{amount}</p>
        <div className="flex gap-4 justify-end">
          <button
            onClick={() => onSuccess("Completed")}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Pay Success
          </button>

          <button
            onClick={() => onSuccess("Failed")}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Fail
          </button>

          <button
            onClick={onClose}
            className="bg-gray-300 px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

export default PaymentModal
