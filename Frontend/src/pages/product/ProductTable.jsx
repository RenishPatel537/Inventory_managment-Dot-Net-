import { useEffect, useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import toast, { Toaster } from 'react-hot-toast';
import AddProductModal from './AddProductModal';
import ProductForm from './AddProductModal';
import ProductFilter from './ProductFilter';
import { fi, se, tr } from 'date-fns/locale';

export default function ProductTable() {
  const [allProducts, setAllProduct] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);

  //Filter
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [priceRange, setPriceRange] = useState(null);
  const [stockRange, setStockRange] = useState(null);

  const applyFilter = () => {
    setIsFilterOpen(false);
  };

  const filteredProducts =
    !priceRange && !stockRange
      ? products // no filter selected → show all
      : products.filter((p) => {
        const priceOk =
          !priceRange || (p.price >= priceRange.min && p.price <= priceRange.max);
        const stockOk =
          !stockRange || (p.stock >= stockRange.min && p.stock <= stockRange.max);
        return priceOk && stockOk;
      });


  const fetchProducts = async () => {
    try {
      const res = await axios.get('https://localhost:7272/api/Product');
      setProducts(res.data);
      setAllProduct(res.data)
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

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


  const handleAddSuccess = () => {
    fetchProducts(); // Refresh the product list
    setSelectedProduct(null);
    toast.success('Product added successfully!');
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
    setShowModal(false);
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'This will permanently delete the product.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete it!',
    });

    if (result.isConfirmed) {
      try {
        const res = await axios.delete(`https://localhost:7272/api/Product/${id}`);
        if (res.data.msg) {
          toast.error(res.data.msg);
          return;
        }
        setProducts((prev) => prev.filter(p => p.id !== id));
        toast.success('Product deleted!');
      } catch (err) {
        toast.error('Delete failed!');
        console.error(err);
      }
    }
  };

  const handleEdit = (p) => {
    // toast('Edit feature coming soon!');
    setSelectedProduct(p);
    setShowModal(true);
  };

  const handleInfo = (product) => {
    setSelectedProduct(product);
  };

  return (
    <div className="p-6">
      <Toaster toastOptions={{ duration: 2000 }} />
      {/* Search + Filter Bar */}
      <div className="flex items-center justify-between w-full mb-4">
        {/* Search Input */}
        <div className="relative w-1/3">
          <input
            onChange={handleSearch}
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


      <div className='flex items-center justify-between mb-4'>
        <h2 className="text-2xl font-bold text-white">Product List</h2>
        <button
          className='px-4 py-2 rounded-md bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium'
          onClick={() => setShowModal(true)}
        >
          Add Product
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl shadow-lg">
        <table className="min-w-full text-left text-sm text-gray-300 bg-gradient-to-r from-[#4d4dff]/20 to-[#c299ff]/20 backdrop-blur-lg">
          <thead className="uppercase text-xs text-gray-400 border-b border-gray-700">
            <tr>
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Image</th>
              <th className="px-6 py-3">Unit Price</th>
              <th className="px-6 py-3">Stock</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-gray-700 hover:bg-gradient-to-r hover:from-purple-800/30 hover:to-purple-600/20">
                <td className="px-6 py-4">{p.id}</td>
                <td className="px-6 py-4">{p.name}</td>
                <td className="px-6 py-4">
                  <img src={`https://localhost:7272/api/Image/${p.image}`} alt={p.name} className="h-12 w-12 rounded object-cover" />
                </td>
                <td className="px-6 py-4">₹{p.unitPrice}</td>
                <td className="px-6 py-4">{p.currentsock ?? 0}</td>
                <td className="px-6 py-4 flex space-x-2">
                  <button
                    className="px-3 py-1 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs"
                    onClick={() => handleInfo(p)}
                  >
                    Info
                  </button>
                  <button
                    className="px-3 py-1 rounded-md bg-purple-600 hover:bg-purple-700 text-white text-xs"
                    onClick={() => handleEdit(p)}
                  >
                    Edit
                  </button>
                  <button
                    className="px-3 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs"
                    onClick={() => handleDelete(p.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal for Info */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-60 z-50 flex justify-center items-center">
          <div className="bg-[#151627] text-white p-6 rounded-lg shadow-lg w-[90%] md:w-[600px]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Product Info</h3>
              <button
                className="text-xl text-gray-300 hover:text-red-500"
                onClick={() => setSelectedProduct(null)}
              >
                &times;
              </button>
            </div>
            <div className="space-y-2 text-sm">
              <p><strong>Name:</strong> {selectedProduct.name}</p>
              <p><strong>Image:</strong></p>
              <img src={`https://localhost:7272/api/Image/${selectedProduct.image}`} alt={selectedProduct.name} className="h-40 w-full object-contain rounded" />
              <p><strong>Barcode:</strong> {selectedProduct.barcode}</p>
              <p><strong>Reorder Level:</strong> {selectedProduct.reorderLevel}</p>
              <p><strong>Description:</strong> {selectedProduct.description || 'N/A'}</p>
              <p><strong>Created:</strong> {new Date(selectedProduct.createdDate).toLocaleString()}</p>
              <p><strong>Modified:</strong> {new Date(selectedProduct.modifiedDate).toLocaleString()}</p>
            </div>
          </div>
        </div>
      )}

      {/* {ProductFormModal} */}
      {showModal && <ProductForm onClose={handleCloseModal} onAddSuccess={handleAddSuccess} editData={selectedProduct} />}

      {/* Filter Modal */}
      {isFilterOpen && <ProductFilter
        onClose={() => (setIsFilterOpen(false))}
        allProducts={allProducts}
        setProducts={setProducts}
      />}
    </div>
  );
}
