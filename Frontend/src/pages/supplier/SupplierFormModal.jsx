import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function SupplierFormModal({ editSupplier, onClose, onAddSuccess }) {
  const [isOpen, setIsOpen] = useState(true);
  const [supplier, setSupplier] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
  });

  useEffect(() => {
    setIsOpen(true);
    if (editSupplier) {
      setSupplier(editSupplier);
    }
  }, [editSupplier]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSupplier(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editSupplier
        ? `https://localhost:7272/api/Supplier/${editSupplier.id}`
        : 'https://localhost:7272/api/Supplier';

      const method = editSupplier ? 'put' : 'post';

      const response = await axios[method](url, supplier);

      if (response.status === 201 || response.status === 204) {
        onAddSuccess();
        setIsOpen(false);
        onClose();
      } else {
        console.error('Failed to save supplier');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 bg-opacity-50 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-purple-900 to-pink-900 rounded-2xl shadow-xl w-full max-w-xl p-6 z-50">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">
            {editSupplier ? 'Edit Supplier' : 'Add Supplier'}
          </h2>
          <button onClick={() => { setIsOpen(false); onClose(); }} className="text-gray-300 hover:text-white text-xl font-bold">
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1">Name</label>
            <input
              name="name"
              value={supplier.name || ''}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-800 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Phone</label>
            <input
              name="phone"
              value={supplier.phone || ''}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-800 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Email</label>
            <input
              name="email"
              type="email"
              value={supplier.email || ''}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-800 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Address</label>
            <textarea
              name="address"
              value={supplier.address || ''}
              onChange={handleChange}
              rows={2}
              className="w-full px-3 py-2 bg-gray-800 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            ></textarea>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold text-sm"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
