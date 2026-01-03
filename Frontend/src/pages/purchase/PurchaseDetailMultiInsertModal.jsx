import { useEffect, useState } from "react";
import { format } from "date-fns";
import axios from "axios";

const products = [
  { id: 1, name: "Pen" },
  { id: 2, name: "Notebook" },
  { id: 3, name: "Eraser" },
];

export default function PurchaseDetailMultiInsertModal({ onClose, items, setItems, onSubmit }) {
  // const [productId, setProductId] = useState("");
  // const [quantity, setQuantity] = useState("");
  // const [price, setPrice] = useState("");
  // const [modifiedDate, setModifiedDate] = useState("");
  const [products, setProducts] = useState([]);
  // const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({
    productid: 0,
    unitcost: 0,
    quantity: 0
  })

  const handleAdd = () => {
    const selectedProduct = products.find(p => p.id.toString() === formData.productid);
    // console.log(selectedProduct)
    // console.log(formData.quantity,formData.unitcost)
    if (!selectedProduct || !formData.quantity || !formData.unitcost) return;

    const newItem = {
      id: new Date(),
      productName: selectedProduct.name,
      productid: formData.productid,
      quantity: formData.quantity,
      unitcost: formData.unitcost
    };
    // console.log(newItem);

    setItems(prev => [...prev, newItem]);
    setFormData({
      productid: 0,
      unitcost: 0,
      quantity: 0
    })
  };

  const handleRemove = (id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const handleSave = () => {
    console.log("Final Data:", items);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  useEffect(() => { fetchProducts() }, [])

  const fetchProducts = async () => {
    try {
      const res = await axios.get("https://localhost:7272/api/Product/dropdown")
      setProducts(res.data);
    } catch (err) {
      console.err("Error fetching products", err);

    }
  }



  return (
    <div className="fixed inset-0 z-50 bg-black/50 bg-opacity-60 flex items-center justify-center">
      <div className="relative w-full max-w-3xl p-6 bg-zinc-900 text-white rounded-2xl shadow-xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white text-2xl hover:text-red-500"
        >
          &times;
        </button>

        <h2 className="text-2xl font-semibold mb-6">Add Purchase Detail</h2>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm mb-1">Product Name</label>
            <select
              value={formData.productid}
              name="productid"
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md bg-zinc-800 border border-zinc-700 text-white"
            >
              <option value="">Select Product</option>
              {products.map(product => (
                <option key={product.id} value={product.id}>{product.name}</option>
              ))}
            </select>
          </div>

          {/* <div>
            <label className="block text-sm mb-1">Created Date</label>
            <input
              type="text"
              disabled
              value={format(new Date(), "yyyy-MM-dd")}
              className="w-full px-3 py-2 rounded-md bg-zinc-800 border border-zinc-700 text-white"
            />
          </div> */}

          {/* <div>
            <label className="block text-sm mb-1">Modified Date</label>
            <input
              type="date"
              value={modifiedDate}
              onChange={(e) => setModifiedDate(e.target.value)}
              className="w-full px-3 py-2 rounded-md bg-zinc-800 border border-zinc-700 text-white"
            />
          </div> */}

          <div>
            <label className="block text-sm mb-1">Quantity</label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md bg-zinc-800 border border-zinc-700 text-white"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Price</label>
            <input
              type="number"
              name="unitcost"
              value={formData.unitcost}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md bg-zinc-800 border border-zinc-700 text-white"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 mb-4">
          <button className="px-4 py-2 rounded-md bg-zinc-700 hover:bg-zinc-600" onClick={onClose}>Cancel</button>
          <button
            onClick={handleAdd}
            className="px-4 py-2 rounded-md bg-blue-700 hover:bg-blue-600"
          >
            Add More
          </button>
          <button
            onClick={onSubmit}
            className="px-4 py-2 rounded-md bg-green-700 hover:bg-green-600"
          >
            Save
          </button>
        </div>

        <div className="bg-zinc-800 p-4 rounded-lg shadow-inner">
          <div className="h-40 overflow-y-auto">
            {items.length === 0 && <p className="text-center text-gray-400">No items added yet.</p>}
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between py-1 border-b border-zinc-700"
              >
                <span className="w-1/3">{item.productName}</span>
                <span className="w-1/3 text-center">{item.quantity}</span>
                <span className="w-1/3 text-center">{item.unitcost}</span>
                <button
                  onClick={() => handleRemove(item.id)}
                  className="text-red-500 hover:text-red-400 ml-2 text-xl"
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
