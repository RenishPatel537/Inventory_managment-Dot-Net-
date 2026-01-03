import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import SaleInfoModal from "./SaleInfoModal";
import SaleForm from "./SaleFormModal";
import Pagination from "./Pagination";
// import PurchaseInfoModal from "./PurchaseInfoModal";
// import PurchaseFormModal from "./PurchaseFormModal";

export default function SaleTable() {
  const [sales, setSales] = useState([]);
  const [saleCount, setSaleCount] = useState(1);
  const [selectedSaleId, setSelectedSaleId] = useState(null); //For info
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editSale, setEditSale] = useState(null); //For edit

  const fetchSale = async () => {
    try {
      const res = await axios.get(`https://localhost:7272/api/Sale/Page/${1}`);
      //   console.log(res.data)
      setSales(res.data);
    } catch (err) {
      console.error("Failed to fetch sale", err);
      toast.error("Failed to fetch sale");
    }
  };

  const fetchSaleCount = async () => {
    try {
      const res = await axios.get("https://localhost:7272/api/Sale/Getcount");
      //   console.log(res.data)
      if (res.data.saleCount > 5) {
        setSaleCount(res.data.saleCount);
      }
    } catch (err) {
      console.error("Failed to fetch sale", err);
      toast.error("Failed to fetch sale");
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this purchase?")) return;

    try {
      await axios.delete(`https://localhost:7272/api/Sale/${id}`);
      setSales((prev) => prev.filter((s) => s.id !== id));
      toast.success("Sale deleted!");
    } catch (err) {
      console.error("Delete failed", err);
      toast.error("Failed to delete Sale");
    }
  };

  const handleInfo = (id) => {
    setSelectedSaleId(id);
  };

  useEffect(() => {
    fetchSale();
    fetchSaleCount();
  }, []);


  return (
    <div className="p-6">
      <Toaster toastOptions={{ duration: 2000 }} />
      <div className='flex items-center justify-between mb-4'>
        <h2 className="text-2xl font-bold mb-4 text-white">Sale List</h2>
        <button
          className='px-4 py-2 rounded-md bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium'
          onClick={() => {
            setIsFormOpen(true)
            setEditSale(null);
          }}
        >
          Add Sale
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl shadow-lg">
        <table className="min-w-full text-left text-sm text-gray-300 bg-gradient-to-r from-[#4d4dff]/20 to-[#c299ff]/20 backdrop-blur-lg">
          <thead className="uppercase text-xs text-gray-400 border-b border-gray-700">
            <tr>
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3">SalesDate</th>
              <th className="px-6 py-3">CustomerName</th>
              <th className="px-6 py-3">Total Amount</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale) => (
              <tr
                key={sale.id}
                className="border-b border-gray-700 hover:bg-gradient-to-r hover:from-purple-800/30 hover:to-purple-600/20"
              >
                <td className="px-6 py-4">{sale.id}</td>
                <td className="px-6 py-4">{sale.salesDate}</td>
                <td className="px-6 py-4">{sale.customerName}</td>
                <td className="px-6 py-4">₹{sale.totalAmount}</td>
                <td className="px-6 py-4 flex gap-2">
                  <button
                    className="px-3 py-1 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs"
                    onClick={() => { setSelectedSaleId(sale.id) }}
                  >
                    Info
                  </button>
                  <button
                    className="px-3 py-1 rounded-md bg-purple-600 hover:bg-purple-700 text-white text-xs"
                    onClick={() => {
                      setIsFormOpen(true)
                      setEditSale(sale)
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="px-3 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs"
                    onClick={() => { handleDelete(sale.id) }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {sales.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-4 text-gray-400">
                  No purchases found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Pagination totalRecords={saleCount} sales={sales} setSales={setSales} />

      {selectedSaleId && <SaleInfoModal saleId={selectedSaleId} onClose={() => { setSelectedSaleId(null) }} />}
      {isFormOpen && <SaleForm onClose={() => { setIsFormOpen(false) }} onAddSuccess={fetchSale} editData={editSale} />}
    </div>
  );
}
