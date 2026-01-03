import React, { useState, useEffect } from "react";
import axios from "axios";

export default function SaleForm({ onClose, onAddSuccess, editData }) {
    const [formData, setFormData] = useState({
        customerName: "",
        totalAmount: "",
        remarks: "",
        salesDate: new Date().toISOString().split("T")[0],
        modifiedDate: new Date()
    });

    // Prefill form when editing
    useEffect(() => {
        if (editData) {
            console.log(editData)
            setFormData({
                customerName: editData.customerName || "",
                totalAmount: editData.totalAmount || "",
                remarks: editData.remarks || "",
                salesDate: editData.salesDate || new Date().toISOString().split("T")[0],
                modifiedDate: editData.modifiedDate || new Date()
            });
        }
    }, [editData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editData) {
                // Edit existing sale
                await axios.put(`https://localhost:7272/api/Sale/${editData.id}`, formData);
            } else {
                // Add new sale
                await axios.post("https://localhost:7272/api/Sale", formData);
            }
            onAddSuccess(); // Refresh list
            onClose(); // Close modal
        } catch (error) {
            console.error("Error saving sale:", error);
        }
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 bg-opacity-40 z-50">
            <div className="bg-gradient-to-r from-[#3f5efb] via-[#fc466b] to-[#3f5efb] p-[1px] rounded-xl shadow-lg w-full max-w-lg">
                <div className="bg-black text-white p-6 rounded-xl">
                    <h2 className="text-2xl font-bold mb-4">
                        {editData ? "Edit Sale" : "Add Sale"}
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            type="text"
                            name="customerName"
                            value={formData.customerName}
                            onChange={handleChange}
                            placeholder="Customer Name"
                            required
                            className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                        />
                        <input
                            type="text"
                            name="totalAmount"
                            value={formData.totalAmount}
                            onChange={handleChange}
                            placeholder="Total Amount"
                            required
                            className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                        />
                        <input
                            type="text"
                            name="remarks"
                            value={formData.remarks}
                            onChange={handleChange}
                            placeholder="Remarks"
                            required
                            className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                        />
                        <div className="flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#3f5efb] to-[#fc466b] hover:opacity-90"
                            >
                                {editData ? "Update" : "Save"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
