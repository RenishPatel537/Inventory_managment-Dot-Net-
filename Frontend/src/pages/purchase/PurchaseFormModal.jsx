import React, { useEffect, useState } from "react";
import axios from "axios";

export default function PurchaseFormModal({ onClose, onSubmit, formData, setFormData, purchaseid = null }) {

    const [purchaseData, setPurchaseData] = useState(null)

    const [suppliers, setSuppliers] = useState([]);

    //   console.log(formData)
    // setFormData({
    //     totalAmount:0,
    //     supplierId:"",
    //     purchaseData: (new Date()).toISOString().split("T")[0],
    //     modifiedDate: (new Date()).toISOString().split("T")[0],
    //     remarks:""
    // })

    useEffect(() => {
        if (purchaseid != null) {
            fetchPurchase();
        }
    }, [purchaseid]);


    useEffect(() => {
        if (purchaseData) {
            setFormData({
                totalAmount: purchaseData.totalAmount || 0,
                supplierid: purchaseData.supplierId || "",
                purchaseDate: purchaseData.purchaseDate?.split("T")[0] || "",
                modifiedDate: purchaseData.modifiedDate?.split("T")[0] || "",
                remarks: purchaseData.remarks || "",
            });
        }
        fetchSuppliers();
    }, [purchaseData]);

    const fetchSuppliers = async () => {
        try {
            const res = await axios.get("https://localhost:7272/api/supplier/dropDown");
            setSuppliers(res.data);
        } catch (err) {
            console.error("Error fetching suppliers:", err);
        }
    };

    const fetchPurchase = async () => {
        try {
            const res = await axios.get(`https://localhost:7272/api/Purchase/${purchaseid}`);
            setPurchaseData(res.data);
        }
        catch (err) {
            console.error(`Error fetchin gpurchase with id ${purchaseid}:`, err);
        }
    }

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    // };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 bg-opacity-60 backdrop-blur-sm">
            <div className="bg-gradient-to-br from-[#1a1a2e] to-[#0f0c29] text-white w-full max-w-3xl rounded-2xl shadow-lg p-8">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">
                        {purchaseData ? "Edit Purchase" : "Add Purchase"}
                    </h2>
                    <button
                        className="text-2xl font-bold text-gray-300 hover:text-red-500"
                        onClick={onClose}
                    >
                        &times;
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={onSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <label className="text-gray-300 block mb-1">Total Amount</label>
                        <input
                            type="number"
                            name="totalAmount"
                            value={formData.totalAmount}
                            onChange={handleChange}
                            required
                            className="w-full bg-[#292955] text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    <div>
                        <label className="text-gray-300 block mb-1">Supplier</label>
                        <select
                            name="supplierid"
                            value={formData.supplierid}
                            onChange={handleChange}
                            required
                            className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
                        >
                            <option value="">Select Supplier</option>
                            {suppliers.map((cat) => (
                                <option key={cat.id} value={cat.id} className="text-white">
                                    {cat.name}
                                </option>
                            ))}
                        </select>

                    </div>

                    <div>
                        <label className="text-gray-300 block mb-1">Purchase Date</label>
                        <input
                            type="date"
                            name="purchaseDate"
                            value={formData.purchaseDate}
                            onChange={handleChange}
                            required
                            className="w-full bg-[#292955] text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    <div>
                        <label className="text-gray-300 block mb-1">Modified Date</label>
                        <input
                            type="date"
                            name="modifiedDate"
                            value={formData.modifiedDate}
                            onChange={handleChange}
                            required
                            className="w-full bg-[#292955] text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    <div className="sm:col-span-2">
                        <label className="text-gray-300 block mb-1">Remarks</label>
                        <textarea
                            name="remarks"
                            value={formData.remarks}
                            onChange={handleChange}
                            rows="3"
                            placeholder="Optional"
                            className="w-full bg-[#292955] text-white px-4 py-2 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    <div className="sm:col-span-2 flex justify-end gap-3 mt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg shadow-sm"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg shadow-lg"
                        >
                            {purchaseData ? "Update" : "Add"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
