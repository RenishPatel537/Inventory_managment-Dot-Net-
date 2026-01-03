import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SupplierFormModal from './SupplierFormModal';

export default function SupplierList() {
    const [suppliers, setSuppliers] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedSupplier, setSelectedSupplier] = useState(null);
    const [search,setSearch] = useState("");


    useEffect(() => {
        fetchSuppliers();
    }, []);


    const fetchSuppliers = async () => {
        try {
            const response = await axios.get('https://localhost:7272/api/Supplier');
            setSuppliers(response.data);
        } catch (error) {
            console.error('Error fetching suppliers:', error);
        }
    };

    const handleAddClick = () => {
        setSelectedSupplier(null);
        setShowModal(true);
    };

    const handleEditClick = (supplier) => {
        setSelectedSupplier(supplier);
        setShowModal(true);
    };

    const handleDeleteClick = async (id) => {
        if (!window.confirm('Are you sure you want to delete this supplier?')) return;
        try {
            await axios.delete(`https://localhost:7272/api/Supplier/${id}`);
            fetchSuppliers();
        } catch (error) {
            console.error('Error deleting supplier:', error);
        }
    };

    return (
        <div className="p-6">
            {/* Search + Filter Bar */}
      <div className="flex items-center justify-between w-full mb-4">
        {/* Search Input */}
        <div className="relative w-1/3">
          <input
            onChange={(e)=> setSearch(e.target.value)}
            type="text"
            placeholder="Search anything..."
            className="w-full px-4 py-2 pl-10 rounded-full bg-gray-900 text-white 
                 border border-gray-700 focus:outline-none focus:ring-2 
                 focus:ring-purple-500 transition"
          />
          <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
        </div>

        {/* Filter Button */}
        <button
          className="px-6 py-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 
               hover:from-purple-700 hover:to-indigo-700 text-white font-semibold 
               text-sm shadow-md transition-transform transform hover:scale-105"
          onClick={() => {
            setIsFilterOpen(true)
            console.log("Filter opened")
          }}
        >
          Filter ⚙️
        </button>
      </div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Supplier List</h1>
                <button
                    onClick={handleAddClick}
                    className="px-4 py-2 rounded-md bg-gradient-to-r from-pink-600  to-purple-700 hover:from-[#3f5efb] hover:to-[#fc466b] text-white font-semibold"
                >
                    Add Supplier
                </button>
            </div>

            <div className="overflow-x-auto rounded-lg">
                <table className="min-w-full text-left text-sm text-gray-300 bg-gradient-to-r from-[#4d4dff]/20 to-[#c299ff]/20 backdrop-blur-lg">
                    <thead className="uppercase text-xs text-gray-400 border-b border-gray-700">
                        <tr>
                            <th className="px-6 py-3">ID</th>
                            <th className="px-6 py-3">Name</th>
                            <th className="px-6 py-3">Phone</th>
                            <th className="px-6 py-3">Email</th>
                            <th className="px-6 py-3">Address</th>
                            <th className="px-6 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {suppliers.filter((s)=>{ return s.name?s.name.toLowerCase().includes(search.toLowerCase()):false}).map((supplier) => (
                            <tr key={supplier.id} className="border-b border-gray-700 hover:bg-gradient-to-r hover:from-purple-800/30 hover:to-purple-600/20">
                                <td className="px-6 py-4 font-medium">{supplier.id}</td>
                                <td className="px-6 py-4">{supplier.name}</td>
                                <td className="px-6 py-4">{supplier.phone}</td>
                                <td className="px-6 py-4">{supplier.email}</td>
                                <td className="px-6 py-4">{supplier.address}</td>
                                <td className="px-6 py-4 space-x-2">
                                    <button
                                        onClick={() => handleEditClick(supplier)}
                                        className="px-3 py-1 rounded-md bg-purple-600 hover:bg-purple-700 text-white text-xs"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDeleteClick(supplier.id)}
                                        className="px-3 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <SupplierFormModal
                    editSupplier={selectedSupplier}
                    onClose={() => setShowModal(false)}
                    onAddSuccess={fetchSuppliers}
                />
            )}
        </div>
    );
}