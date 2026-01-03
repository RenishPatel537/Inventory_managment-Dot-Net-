import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function ProductForm({ onClose, onAddSuccess, editData }) {
    const [categories, setCategories] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        categoryId: '',
        unitPrice: '',
        currentsock: '',
        reorderLevel: '',
        barcode: '',
        image: null, // ← file object
        description: '',
        createdDate: new Date().toISOString(),
        modifiedDate: new Date().toISOString(),
    });

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await axios.get('https://localhost:7272/api/Category/dropdown');
                setCategories(res.data);
            } catch (err) {
                console.error('Failed to load categories', err);
            }
        };
        fetchCategories();
    }, []);

    useEffect(() => {
        if (editData) {
            setFormData({ ...editData, image: null }); // clear image on edit
        }
    }, [editData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setFormData(prev => ({
            ...prev,
            image: file
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();

        // append all fields
        for (let key in formData) {
            if (formData[key] !== null && formData[key] !== undefined)
                data.append(key, formData[key]);
        }

        try {
            if (editData) {
                await axios.put(`https://localhost:7272/api/Product/${editData.id}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                toast.success('Product updated!');
            } else {
                await axios.post('https://localhost:7272/api/Product', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                toast.success('Product added!');
            }
            onAddSuccess();
            onClose();
        } catch (error) {
            console.error('Error submitting product:', error);
            toast.error('Failed to submit product');
        }
    };

    return (
        <div className="fixed inset-0 z-50 bg-black/50 bg-opacity-70 flex items-center justify-center">
            <div className="bg-gradient-to-br from-[#3f5efb] via-[#fc466b] to-[#3f5efb] p-[2px] rounded-2xl shadow-2xl w-full max-w-4xl">
                <div className="bg-gray-900 text-white rounded-2xl p-8">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-3xl font-bold tracking-wide">
                            {editData ? 'Edit Product' : 'Add Product'}
                        </h2>
                        <button
                            onClick={onClose}
                            className="text-2xl text-gray-400 hover:text-red-500 font-bold transition-colors"
                        >
                            &times;
                        </button>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    >
                        <div>
                            <label className="block mb-2 text-sm font-medium tracking-wide">
                                Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-pink-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-medium tracking-wide">
                                Category
                            </label>
                            <select
                                name="categoryId"
                                value={formData.categoryId}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-pink-500 focus:outline-none"
                            >
                                <option value="">Select Category</option>
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.id}>
                                        {cat.categoryname}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-medium tracking-wide">
                                Unit Price
                            </label>
                            <input
                                type="number"
                                name="unitPrice"
                                value={formData.unitPrice}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-pink-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-medium tracking-wide">
                                Current Stock
                            </label>
                            <input
                                type="number"
                                name="currentsock"
                                value={formData.currentsock}
                                onChange={handleChange}
                                className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-pink-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-medium tracking-wide">
                                Reorder Level
                            </label>
                            <input
                                type="number"
                                name="reorderLevel"
                                value={formData.reorderLevel}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-pink-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-medium tracking-wide">
                                Barcode
                            </label>
                            <input
                                type="text"
                                name="barcode"
                                value={formData.barcode}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-pink-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-medium tracking-wide">
                                Image File
                            </label>
                            <input
                                type="file"
                                accept="image/*"
                                name="image"
                                onChange={handleFileChange}
                                className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-pink-500 focus:outline-none"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block mb-2 text-sm font-medium tracking-wide">
                                Description
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows="3"
                                className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-pink-500 focus:outline-none"
                            ></textarea>
                        </div>

                        <div className="md:col-span-2 flex justify-end">
                            <button
                                type="submit"
                                className="bg-gradient-to-r from-[#3f5efb] via-[#fc466b] to-[#3f5efb] hover:opacity-90 px-8 py-2 rounded-lg text-white font-semibold shadow-md transition-all duration-300"
                            >
                                {editData ? 'Update Product' : 'Add Product'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>

    );
}
