import React, { useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import PurchaseDetailMultiInsertModal from "./purchaseDetailMultiInsertModal";

export default function PurchaseInfoModal({ purchaseId, onClose }) {
  const [purchaseInfo, setPurchaseInfo] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [items, setItems] = useState([]);

  const fetchPurchaseInfo = async () => {
    try {
      const res = await axios.get(`https://localhost:7272/api/purchase/purchaseinfo/${purchaseId}`);
      setPurchaseInfo(res.data);
    } catch (err) {
      console.error("Failed to fetch purchase info:", err);
    }
  };

  useEffect(() => {
    if (purchaseId) fetchPurchaseInfo();
  }, [purchaseId]);

  if (!purchaseInfo) return null;

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this purchaseDetail?")) return;

    try {
      await axios.delete(`https://localhost:7272/api/PurchaseDetail/${id}`);
      await fetchPurchaseInfo();
      toast.success("Dlete successfull");
    } catch (err) {
      console.error("Error occured during delete purchase detail ", err);
      toast.error("failed to delte PurchaseDetail");
    }
  }

  const addOnePd = async (item) => {
    try {

    } catch (err) {
      console.error(err)
    }
  }

  const handleAddPd = async (e) => {
    e.preventDefault();

    if (items.length === 0) return;

    try {
      const payloads = items.map(item => ({
        productid: item.productid,
        supplierid: 1,
        purchaseid: purchaseId,
        purchasedate: purchaseInfo.purchaseDate,
        quantity: item.quantity,
        unitcost: item.unitcost
      }));

      // Run all requests in parallel
      await Promise.all(
        payloads.map(p =>
          axios.post("https://localhost:7272/api/PurchaseDetail", p)
        )
      );

      fetchPurchaseInfo();
      setIsOpen(false);
      setItems([]);

    } catch (err) {
      // This will catch if any request fails
      console.error("❌ Error in Add PD:", err.response?.data || err.message, err);
    }
  };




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
          <h2 className="text-3xl font-bold text-white">Purchase Info</h2>
          <button onClick={() => { setIsOpen(true) }} className="px-4 py-2 rounded-md text-xl text-white bg-purple-600 hover:bg-purple-700">Add</button>
        </div>

        {/* Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-base mb-8">
          <div>
            <span className="text-gray-400">Supplier:</span><br />
            <span className="font-medium">{purchaseInfo.supplierName}</span>
          </div>
          <div>
            <span className="text-gray-400">Purchase Date:</span><br />
            <span className="font-medium">{new Date(purchaseInfo.purchaseDate).toLocaleDateString()}</span>
          </div>
          <div>
            <span className="text-gray-400">Modified Date:</span><br />
            <span className="font-medium">{new Date(purchaseInfo.modifiedDate).toLocaleDateString()}</span>
          </div>
          <div>
            <span className="text-gray-400">Total Amount:</span><br />
            <span className="font-medium">₹{purchaseInfo.totalAmount}</span>
          </div>
          <div className="col-span-full">
            <span className="text-gray-400">Remarks:</span><br />
            <span className="font-medium">{purchaseInfo.remarks || "N/A"}</span>
          </div>
        </div>

        {/* Table */}
        <h3 className="text-2xl font-semibold text-white mb-4">Purchased Products</h3>
        <div className="overflow-x-auto bg-[#191933] rounded-xl shadow-lg">
          <table className="min-w-full text-sm">
            <thead className="bg-[#292955] text-purple-300 text-sm">
              <tr>
                <th className="px-4 py-3 text-left">Product</th>
                <th className="px-4 py-3 text-center">Quantity</th>
                <th className="px-4 py-3 text-center">Unit Cost</th>
                <th className="px-4 py-3 text-center">Total</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {purchaseInfo.purchaseDetails.length > 0 ? (
                purchaseInfo.purchaseDetails.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-gray-600 hover:bg-[#1f1f3a] transition"
                  >
                    <td className="px-4 py-3">{item.product}</td>
                    <td className="px-4 py-3 text-center">{item.quantity}</td>
                    <td className="px-4 py-3 text-center">₹{item.unitCost}</td>
                    <td className="px-4 py-3 text-center">₹{item.quantity * item.unitCost}</td>
                    <td className="px-4 py-3 text-center space-x-2">
                      <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-semibold shadow-sm">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(item.id)} className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs font-semibold shadow-sm">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-gray-400">
                    No purchased products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {isOpen && <PurchaseDetailMultiInsertModal onClose={() => { setIsOpen(false); setItems([]); }} onSubmit={handleAddPd} items={items} setItems={setItems} />}
    </div>
  );
}
