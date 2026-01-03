import React, { useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import { useEffect } from "react";
import { it } from "date-fns/locale";

export default function BillingPage() {
  const [search, setSearch] = useState("");
  const [bill, setBill] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('https://localhost:7272/api/Product');
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);
  // console.log(products)

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const addProduct = (product) => {
    console.log(product)
    if (bill.find((item) => item.id === product.id)) {
      updateQty(product.id, 1)
      return
    };
    setBill([...bill, { ...product, qty: 1 }]);
    setSearch("");
  };

  const updateQty = (id, change) => {
    setBill(
      bill.map((item) =>
        item.id === id
          ? { ...item, qty: Math.max(1, item.qty + change) }
          : item
      )
    );
  };

  const removeProduct = (id) => {
    setBill(bill.filter((item) => item.id !== id));
  };

  const total = bill.reduce((acc, item) => acc + item.qty * item.unitPrice, 0);

  //-----------------------------

  //Invoice
  const handleDownloadPDF = () => {
    const pdf = new jsPDF();
    pdf.text('Invoice', 20, 20);

    // Add items to PDF
    bill.forEach((item, index) => {
      const yPos = 30 + index * 10;
      pdf.text(
        `Id:${item.id},
                    Item: ${item.name}, 
                    Quantity: ${item.qty}, 
                    Price: ${item.price}`, 20, yPos);
    });

    // Add total amount to PDF
    const totalAmount = total;
    pdf.text(
      `Total Amount: 
                    $${totalAmount.toFixed(2)}`, 20, 180);

    // Save the PDF
    pdf.save('invoice.pdf');
  };

  // Checkout handler
  const handleCheckout = async () => {
    if (!customerName.trim()) {
      alert("Please enter customer name!");
      return;
    }

    if (bill.length === 0) {
      alert("No items in bill!");
      return;
    }

    const salePayload = {
      customerName: customerName.trim(),
      salesDate: (new Date().toISOString()).split("T")[0],
      remarks: "buy a new thingd",
      totalAmount: total,
      items: bill.map((item) => ({
        productId: item.id,
        quantity: item.qty,
        unitPrice: item.unitPrice,
      })),
    };



    try {
      setLoading(true);
      const response = await axios.post(
        "https://localhost:7272/api/Bill",
        salePayload
      );
      alert("Sale recorded successfully!");
      console.log("Sale response:", response.data);

      setBill([]);
      setCustomerName("");
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Error recording sale. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-[#121225] min-h-screen text-white">
      <h2 className="text-2xl font-bold mb-4">Billing Page</h2>

      {/* Customer Name Input */}
      <div className="mb-6">
        <label className="block mb-2 font-semibold">Customer Name</label>
        <input
          type="text"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Enter customer name..."
          className="w-72 p-2 rounded-lg bg-[#1c1c2e] border border-purple-700 focus:outline-none"
        />
      </div>

      {/* Search Dropdown (Always show products) */}
      <div className="relative mb-6 w-72">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onFocus={() => { setShow(true) }}
          onBlur={() => { setShow(false) }}
          placeholder="Search Product..."
          className="w-full p-2 rounded-lg bg-[#1c1c2e] border border-purple-700 focus:outline-none"
        />
        {show && <ul className="absolute w-full bg-[#1c1c2e] mt-1 rounded-lg shadow-lg z-10 max-h-40 overflow-y-auto">
          {(search ? filteredProducts : products).length > 0 ? (
            (search ? filteredProducts : products).map((p) => (
              <li
                key={p.id}
                onMouseDown={() => addProduct(p)}
                className="p-2 hover:bg-purple-700 cursor-pointer"
              >
                {p.name} - ₹{p.unitPrice}
              </li>
            ))
          ) : (
            <li className="p-2 text-gray-400">No products found</li>
          )}
        </ul>}
      </div>

      {/* Bill Table */}
      <table className="w-full text-left bg-[#1c1c2e] rounded-lg shadow">
        <thead className="bg-purple-800 text-white">
          <tr>
            <th className="p-2">Product</th>
            <th className="p-2">Price</th>
            <th className="p-2">Quantity</th>
            <th className="p-2">Subtotal</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {bill.map((item) => (
            <tr key={item.id} className="border-t border-purple-700">
              <td className="p-2">{item.name}</td>
              <td className="p-2">₹{item.unitPrice}</td>
              <td className="p-2 flex items-center space-x-2">
                <button
                  onClick={() => updateQty(item.id, -1)}
                  className="px-2 py-1 bg-purple-700 rounded"
                >
                  –
                </button>
                <span>{item.qty}</span>
                <button
                  onClick={() => updateQty(item.id, 1)}
                  className="px-2 py-1 bg-purple-700 rounded"
                >
                  +
                </button>
              </td>
              <td className="p-2">₹{item.qty * item.unitPrice}</td>
              <td className="p-2">
                <button
                  onClick={() => removeProduct(item.id)}
                  className="px-3 py-1 bg-red-600 rounded"
                >
                  X
                </button>
              </td>
            </tr>
          ))}
          {bill.length === 0 && (
            <tr>
              <td colSpan="5" className="p-4 text-center text-gray-400">
                No products added
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Total & Checkout */}
      <div className="flex justify-between items-center mt-6">
        <h3 className="text-xl font-semibold">
          Total: <span className="text-green-400">₹{total}</span>
        </h3>
        <button
          onClick={handleCheckout}
          disabled={loading}
          className="px-6 py-2 bg-purple-700 hover:bg-purple-900 rounded-lg disabled:opacity-50"
        >
          {loading ? "Processing..." : "Checkout"}
        </button>
      </div>
    </div>
  );
}
