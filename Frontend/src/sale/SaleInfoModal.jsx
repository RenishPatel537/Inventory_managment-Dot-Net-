import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function SaleInfoModal({ saleId, onClose }) {
  const [saleInfo, setSaleInfo] = useState(null);

  const fetchSaleInfo = async () => {
    try {
      const res = await axios.get(`https://localhost:7272/api/Sale/salinfo/${saleId}`);
      setSaleInfo(res.data);
    } catch (err) {
      console.error("Failed to fetch sale info:", err);
    }
  };

  useEffect(() => {
    if (saleId) fetchSaleInfo();
  }, [saleId]);

  if (!saleInfo) return null;

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this sale detail?")) return;

    try {
      await axios.delete(`https://localhost:7272/api/SaleDetail/${id}`);
      await fetchSaleInfo();
      toast.success("Delete successful");
    } catch (err) {
      console.error("Error occurred during delete sale detail", err);
      toast.error("Failed to delete SaleDetail");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 bg-opacity-60 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-[#1a1a2e] to-[#0f0c29] text-white max-w-6xl w-full h-[90vh] overflow-y-auto rounded-2xl shadow-2xl p-8 border border-purple-800">
        {/* Modal Header */}
        <div className="flex justify-end items-center mb-6">
          <button
            onClick={onClose}
            className="text-2xl text-gray-300 hover:text-red-500 font-bold"
          >
            &times;
          </button>
        </div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-white">Sale Info</h2>
        </div>

        {/* Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-base mb-8">
          <div>
            <span className="text-gray-400">Customer:</span><br />
            <span className="font-medium">{saleInfo.customerName}</span>
          </div>
          <div>
            <span className="text-gray-400">Sale Date:</span><br />
            <span className="font-medium">{new Date(saleInfo.salesDate).toLocaleDateString()}</span>
          </div>
          <div>
            <span className="text-gray-400">Modified Date:</span><br />
            <span className="font-medium">{new Date(saleInfo.modifiedDate).toLocaleDateString()}</span>
          </div>
          <div>
            <span className="text-gray-400">Total Amount:</span><br />
            <span className="font-medium">₹{saleInfo.totalAmount}</span>
          </div>
          <div className="col-span-full">
            <span className="text-gray-400">Remarks:</span><br />
            <span className="font-medium">{saleInfo.remarks || "N/A"}</span>
          </div>
        </div>

        {/* Table */}
        <h3 className="text-2xl font-semibold text-white mb-4">Sold Products</h3>
        <div className="overflow-x-auto bg-[#191933] rounded-xl shadow-lg">
          <table className="min-w-full text-sm">
            <thead className="bg-[#292955] text-purple-300 text-sm">
              <tr>
                <th className="px-4 py-3 text-left">Product</th>
                <th className="px-4 py-3 text-center">Quantity</th>
                <th className="px-4 py-3 text-center">Unit Price</th>
                <th className="px-4 py-3 text-center">Total</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {saleInfo.saleDetails.length > 0 ? (
                saleInfo.saleDetails.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-gray-600 hover:bg-[#1f1f3a] transition"
                  >
                    <td className="px-4 py-3">{item.productName}</td>
                    <td className="px-4 py-3 text-center">{item.quantity}</td>
                    <td className="px-4 py-3 text-center">₹{item.unitPrice}</td>
                    <td className="px-4 py-3 text-center">₹{item.quantity * item.unitPrice}</td>
                    <td className="px-4 py-3 text-center">
                      <button
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs font-semibold shadow-sm"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-gray-400">
                    No sold products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
