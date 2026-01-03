import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import PurchaseInfoModal from "./PurchaseInfoModal";
import PurchaseFormModal from "./PurchaseFormModal";

export default function PurchaseTable() {
  const [purchases, setPurchases] = useState([]);
  const [selectedId, setSelectedId] = useState(null); //For info
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editPurchase, setEditPurchase] = useState(null); //For edit
  const [formData, setFormData] = useState({
    totalAmount: 0,
    supplierid: "",
    purchaseDate: (new Date()).toISOString().split("T")[0],
    modifiedDate: (new Date()).toISOString().split("T")[0],
    remarks: ""
  });

  const openAddModal = () => {
    setFormData({
      totalAmount: 0,
      supplierid: "",
      purchaseDate: (new Date()).toISOString().split("T")[0],
      modifiedDate: (new Date()).toISOString().split("T")[0],
      remarks: ""
    })
    setEditPurchase(null);
    setIsFormOpen(true);
  }

  const openEditModal = (id) => {
    // const purchaseToEdit = purchases.find(p => p.id==id)
    // console.log(purchaseToEdit)
    setEditPurchase(id)
    setIsFormOpen(true)
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if(!formData.supplierid.trim()){
      toast.error("supplier name is required");
      return;
    }


    if (editPurchase == null) {
      console.log(formData)
      try{
        const res = await axios.post(`https://localhost:7272/api/Purchase`, {
          supplierid:formData.supplierid,
          totalAmount:formData.totalAmount,
          purchaseDate:formData.purchaseDate,
          modifiedDate:formData.modifiedDate,
          remarks:formData.remarks
        });
        
        if(res && res.data){
          setPurchases(prev => [...prev,res.data]);
          toast.success("Purchase added successfully");
          setIsFormOpen(false);
          return;
        } 
      }catch(err){
        console.error('Add failed', err);
        toast.error('Failed to add Purchase');
      }
    }else if(editPurchase != null){
      try{
        console.log(editPurchase)
        const res = await axios.put(`https://localhost:7272/api/Purchase/${editPurchase}`, {
          supplierid:formData.supplierid,
          totalAmount:formData.totalAmount,
          purchaseDate:formData.purchaseDate,
          modifiedDate:formData.modifiedDate,
          remarks:formData.remarks
        });
        
        if (res.status === 204) {
          // Refresh or update state
          getPurchases();
          toast.success('Purchase updated!');
          setIsFormOpen(false);
        } 
      }catch(err){
        console.error('Update failed', err);
        toast.error('Failed to Update Purchase');
      }
    }
  }

  const getPurchases = async () => {
    try {
      const res = await axios.get("https://localhost:7272/api/Purchase");
      console.log(res.data)
      setPurchases(res.data);
    } catch (err) {
      console.error("Failed to fetch purchases", err);
      toast.error("Failed to fetch purchases");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this purchase?")) return;

    try {
      await axios.delete(`https://localhost:7272/api/Purchase/${id}`);
      setPurchases((prev) => prev.filter((p) => p.id !== id));
      toast.success("Purchase deleted!");
    } catch (err) {
      console.error("Delete failed", err);
      toast.error("Failed to delete purchase");
    }
  };

  const handleInfo = (id) => {
    setSelectedId(id);
  };

  useEffect(() => {
    getPurchases();
  }, []);

  return (
    <div className="p-6">
      <Toaster toastOptions={{ duration: 2000 }} />
      <div className='flex items-center justify-between mb-4'>
        <h2 className="text-2xl font-bold mb-4 text-white">Purchase List</h2>
        <button
          className='px-4 py-2 rounded-md bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium'
          onClick={openAddModal}
        >
          Add Purchase
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl shadow-lg">
        <table className="min-w-full text-left text-sm text-gray-300 bg-gradient-to-r from-[#4d4dff]/20 to-[#c299ff]/20 backdrop-blur-lg">
          <thead className="uppercase text-xs text-gray-400 border-b border-gray-700">
            <tr>
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3">Supplier</th>
              <th className="px-6 py-3">Purchase Date</th>
              <th className="px-6 py-3">Total Amount</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {purchases.map((purchase) => (
              <tr
                key={purchase.id}
                className="border-b border-gray-700 hover:bg-gradient-to-r hover:from-purple-800/30 hover:to-purple-600/20"
              >
                <td className="px-6 py-4">{purchase.id}</td>
                <td className="px-6 py-4">{purchase.supplierName}</td>
                <td className="px-6 py-4">{purchase.purchaseDate}</td>
                <td className="px-6 py-4">₹{purchase.totalAmount}</td>
                <td className="px-6 py-4 flex gap-2">
                  <button
                    className="px-3 py-1 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs"
                    onClick={() => handleInfo(purchase.id)}
                  >
                    Info
                  </button>
                  <button
                    className="px-3 py-1 rounded-md bg-purple-600 hover:bg-purple-700 text-white text-xs"
                    onClick={() => openEditModal(purchase.id)}
                  >
                    Edit
                  </button>
                  <button
                    className="px-3 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs"
                    onClick={() => handleDelete(purchase.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {purchases.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-4 text-gray-400">
                  No purchases found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {selectedId && (<PurchaseInfoModal purchaseId={selectedId} onClose={() => setSelectedId(null)} />)}
      {isFormOpen && (<PurchaseFormModal onClose={() => setIsFormOpen(false)} onSubmit={handleFormSubmit} formData={formData} setFormData={setFormData} purchaseid={editPurchase} />)}
    </div>
  );
}
