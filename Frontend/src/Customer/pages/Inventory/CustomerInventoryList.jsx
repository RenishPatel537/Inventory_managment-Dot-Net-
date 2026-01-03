import { useState, useEffect } from "react";
import axios from "axios";
import toast, { Toaster } from 'react-hot-toast';
import ProductCard from "../../components/UI/ProductCard";

export default function CustomerInventoryList() {
  const [allProducts, setAllProduct] = useState([]);
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('https://localhost:7272/api/Product/ProductForCustomer');
      setProducts(res.data);
      setAllProduct(res.data)
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value;

    if (value.trim() === "") {
      setProducts(allProducts);
    }
    else {
      const filtered = allProducts.filter((p) => {
        return p.name ? p.name.toLowerCase().includes(value.toLowerCase()) : false
      })
      setProducts(filtered);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-[#0d0c1e] text-gray-200 flex flex-col items-center p-8 font-sans">
      <Toaster toastOptions={{ duration: 2000, }} />
      <header className="w-full max-w-7xl flex justify-between items-center py-6 mb-8 border-b-2 border-gray-700">
        <h1 className="text-4xl font-extrabold text-[#6D28D9]">My Store</h1>
        <div className="relative">
          <input
            onChange={handleSearch}
            type="text"
            placeholder="Search for products..."
            className="bg-[#1A1A38] text-white py-2 pl-4 pr-10 rounded-full border border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
          </svg>
        </div>
      </header>

      <main className="w-full max-w-7xl">
        <h2 className="text-3xl font-bold mb-8 text-center md:text-left">Product Showcase</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    </div>
  );
}
