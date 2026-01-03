import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { useLocation } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import axios from "axios";

export default function CategoryTable() {

  const [categoriesa, setCategories] = useState([]);
  const [show,setshow] = useState(false);
  const navigate = useNavigate();

  const location = useLocation();

  useEffect(() => {
    if (location.state?.successMessage) {
      toast.success(location.state.successMessage);
    }
  }, [location.state]);

  const getCategory = async () => {
    const url = "https://localhost:7272/api/Category";

    try {
      const res = await axios.get(url);
      console.log(res.data);
      setCategories(res.data);
    } catch {

    }
  }

  useEffect(() => {
    getCategory();
  }, [])

  useEffect(() => {
    console.log('Updated categories:', categoriesa);
  }, [categoriesa]);


  const categories = [
    { id: 1, categoryName: 'Electronics', created: '2025-07-01', modified: '2025-07-07' },
    { id: 2, categoryName: 'Books', created: '2025-07-02', modified: '2025-07-07' },
    { id: 3, categoryName: 'Clothing', created: '2025-07-03', modified: '2025-07-07' },
  ];


  const hadleDelete = async (id) => {

    if (!window.confirm('Are you sure you want to delete this category?')) return;

    try {
      const res = await axios.delete(`https://localhost:7272/api/Category/${id}`);
      if(res){
        let msg = res.data;
        console.log(msg)
        return;
      }
      console.log(`Deleted ID: ${id}`);

      // ✅ Remove the deleted item from state:
      setCategories((prev) => prev.filter((cat) => cat.id !== id));
    } catch (err) {
      console.error('Delete failed', err);
    }
  }

  const hadleEdit = async (id)=>{
    try{
      navigate(`/`)

    }catch(err){

    }
  }

  const handleAdd = ()=>{
    try{
      navigate(`/category/categoryfrom`)
    }
    catch(err){
      console.log(err)
    }
  }

  return (
    <div className="p-6">

      <div className='flex items-center justify-between mb-4'>
        <h2 className="text-2xl font-bold mb-4 text-white">Category List</h2>
        <button className='px-4 py-2 rounded-md bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium' onClick={handleAdd}>Add Caytegory</button>

      </div>

      <div className="overflow-x-auto rounded-xl shadow-lg">
        <table className="min-w-full text-left text-sm text-gray-300 bg-gradient-to-r from-[#4d4dff]/20 to-[#c299ff]/20 backdrop-blur-lg">
          <thead className="uppercase text-xs text-gray-400 border-b border-gray-700">
            <tr>
              <th scope="col" className="px-6 py-3">ID</th>
              <th scope="col" className="px-6 py-3">Category Name</th>
              <th scope="col" className="px-6 py-3">Created</th>
              <th scope="col" className="px-6 py-3">Modified</th>
              <th scope="col" className="px-6 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {categoriesa.map((category) => (
              <tr key={category.id} className="border-b border-gray-700 hover:bg-gradient-to-r hover:from-purple-800/30 hover:to-purple-600/20">
                <td className="px-6 py-4">{category.id}</td>
                <td className="px-6 py-4">{category.categoryName}</td>
                <td className="px-6 py-4">{category.created}</td>
                <td className="px-6 py-4">{category.modified}</td>
                <td className="px-6 py-4 flex space-x-2">
                  <button className="px-3 py-1 rounded-md bg-purple-600 hover:bg-purple-700 text-white text-xs" onClick={()=>{hadleEdit(category.id)}}>Edit</button>
                  <button className="px-3 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs" onClick={()=>{hadleDelete(category.id)}}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


//Category Form
import React from 'react';

export default function CategoryFormModal({
  title,
  categoryName,
  setCategoryName,
  onSubmit,
  onClose,
  children
}) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
      {children}
      <div className="bg-gradient-to-br from-[#4d4dff]/30 to-[#c299ff]/30 backdrop-blur-lg p-6 rounded-xl shadow-xl w-96 text-white">
        <h3 className="text-xl font-bold mb-4">{title}</h3>
        <form onSubmit={onSubmit}>
          <div className="mb-4">
            <label className="block mb-1 text-sm">Category Name</label>
            <input
              type="text"
              placeholder="Enter category name"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700 focus:outline-none"
            />
          </div>
          <div className="flex justify-end space-x-2">
            <button
              type="button"
              className="px-4 py-2 rounded bg-gray-600 hover:bg-gray-700 text-white"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-purple-600 hover:bg-purple-700 text-white font-semibold"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}


//billing
import React, { useState, useEffect, useRef } from "react";
import { io } from "socket.io-client";
import axios from "axios";
import { toast } from "react-hot-toast";
import { jsPDF } from "jspdf";

export default function BillingPage() {
  const [barcode, setBarcode] = useState("");
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [billId, setBillId] = useState(null);
  const [products, setProducts] = useState([]);
  const pref = useRef();

    const socket = (io('https://localhost:3000', {
      secure: true,
      rejectUnauthorized: false
    }));

  useEffect(() => {
    socket.on("connected", (msg) => {
      console.log(msg);
    });

    socket.on("msgFromMobileScanner", (msg) => {
      console.log("Scanned:", msg);
      handleScannedBarcode(msg);
    });

    return () => {
      socket.off("msgFromMobileScanner");
    };
  }, [products, cart]);

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await axios.get("https://localhost:7272/api/Product");
      setProducts(res.data);
    };
    fetchProducts();
  }, []);

  const handleScannedBarcode = (code) => {
    const product = products.find((p) => p.barcode === code);
    if (product) {
      setCart((prevCart) => {
        const existing = prevCart.find((item) => item.id === product.id);
        if (existing) {
          toast.success(`✔️ ${product.name} quantity updated`);
          return prevCart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        } else {
          toast.success(`🛒 ${product.name} added to cart`);
          return [
            ...prevCart,
            { id: product.id, name: product.name, price: product.price, quantity: 1 },
          ];
        }
      });
      setBarcode("");
    } else {
      toast.error("❌ Product not found for barcode: " + code);
    }
  };

  const incrementQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decrementQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
    toast("🗑️ Item removed from cart");
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = async () => {
    const payload = {
      customerName,
      totalAmount: total,
      items: cart.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
        sellingPrice: item.price,
      })),
    };

    const res = await axios.post("/api/bills", payload);
    setBillId(res.data.billId);
    toast.success(`✅ Bill saved! ID: ${res.data.billId}`);
  };

  const handleDownload = () => {
    const doc = new jsPDF();
    doc.text("🧾 Customer Bill", 10, 10);
    doc.text(`Customer: ${customerName}`, 10, 20);
    doc.text(`Bill ID: ${billId || "N/A"}`, 10, 30);

    cart.forEach((item, index) => {
      const y = 40 + index * 10;
      doc.text(`${item.name} - ${item.quantity} x ₹${item.price}`, 10, y);
    });

    doc.text(`Total: ₹${total.toFixed(2)}`, 10, 50 + cart.length * 10);
    doc.save(`bill-${billId || "preview"}.pdf`);
  };

  return (
    <div className="min-h-screen bg-[#0a0916] text-white p-6 flex flex-col">
      <h1 className="text-3xl font-bold mb-4">📦 POS Billing</h1>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Scan barcode"
          value={barcode}
          onChange={(e) => setBarcode(e.target.value)}
          autoFocus
          className="bg-[#181624] text-white border border-purple-800 p-3 rounded w-full mb-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />

        <input
          type="text"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="bg-[#181624] text-white border border-purple-800 p-3 rounded w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <div ref={pref}></div>
      </div>

      <div className="overflow-x-auto flex-grow">
        <table className="min-w-full bg-[#161320] shadow-xl rounded">
          <thead className="bg-purple-900 text-white">
            <tr>
              <th className="text-left p-3">Product</th>
              <th className="text-center p-3">Qty</th>
              <th className="text-right p-3">Price</th>
              <th className="text-right p-3">Subtotal</th>
              <th className="text-center p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.id} className="border-b border-purple-800">
                <td className="p-3">{item.name}</td>
                <td className="p-3 text-center flex justify-center items-center gap-2">
                  <button
                    onClick={() => decrementQty(item.id)}
                    className="px-2 py-1 bg-purple-700 text-white rounded hover:bg-purple-600"
                  >
                    -
                  </button>
                  {item.quantity}
                  <button
                    onClick={() => incrementQty(item.id)}
                    className="px-2 py-1 bg-purple-700 text-white rounded hover:bg-purple-600"
                  >
                    +
                  </button>
                </td>
                <td className="p-3 text-right">₹{item.price}</td>
                <td className="p-3 text-right">
                  ₹{item.price * item.quantity}
                </td>
                <td className="p-3 text-center">
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-400 hover:text-red-600"
                  >
                    ❌
                  </button>
                </td>
              </tr>
            ))}
            {cart.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center p-3 text-gray-400">
                  No items yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex justify-between items-center border-t border-purple-800 pt-4">
        <div className="text-2xl font-bold">Total: ₹{total.toFixed(2)}</div>
        <div className="flex gap-4">
          <button
            onClick={handleDownload}
            className="bg-yellow-500 text-black px-6 py-3 rounded hover:bg-yellow-600"
          >
            Download Bill
          </button>
          <button
            onClick={handleCheckout}
            className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700"
          >
            Checkout
          </button>
        </div>
      </div>

      {billId && (
        <div className="mt-4 text-green-400">
          ✅ Bill created! Bill ID: {billId}
        </div>
      )}
    </div>
  );
}

