import { useState } from "react"

export default function ProductFilter({ allProducts, setProducts, onClose }) {
  const [priceRange, setPriceRange] = useState([0, 500])
  const [category, setCategory] = useState("")
  const [availability, setAvailability] = useState("")

  //  Clear filters
  const handleClearFilters = () => {
    setPriceRange([0, 500])
    setCategory("")
    setAvailability("")
    setProducts(allProducts) // ✅ Reset to all products
    onClose()
  }

  const handleApplyFilters = () => {
    let filtered = [...allProducts]
    // console.log(allProducts)
    // console.log(filtered)


    filtered = filtered.filter(
      (p) => p.unitPrice >= priceRange[0] && p.unitPrice <= priceRange[1]
    )

    // console.log("price"+filtered)


    if (category) {
      filtered = filtered.filter((p) => p.category === category)
    }

    // console.log("category"+filtered)


    if (availability === "in-stock") {
      filtered = filtered.filter((p) => p.currentsock > 0)
    } else if (availability === "out-of-stock") {
      filtered = filtered.filter((p) => p.currentsock === 0)
    }

    // console.log("in-out"+filtered)
    setProducts(filtered)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex justify-end z-50">
      {/* Sidebar Filter */}
      <div className="w-80 bg-gray-900 h-full shadow-xl p-6 flex flex-col animate-slide-left">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-purple-400">Filters</h2>
          <button
            className="text-gray-400 hover:text-white transition"
            onClick={onClose}
          >
            ✖
          </button>
        </div>

        {/* Price Range */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Price Range
          </label>
          <input
            type="range"
            min="0"
            max="1000"
            step="50"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([0, Number(e.target.value)])}
            className="w-full accent-purple-500"
          />
          <p className="text-sm text-gray-400 mt-1">
            ₹{priceRange[0]} – ₹{priceRange[1]}
          </p>
        </div>

        {/* Category */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-purple-500"
          >
            <option value="">All</option>
            <option value="electronics">Electronics</option>
            <option value="clothing">Clothing</option>
            <option value="home">Home</option>
          </select>
        </div>

        {/* Availability */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Availability
          </label>
          <div className="space-y-2">
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="availability"
                value="in-stock"
                checked={availability === "in-stock"}
                onChange={(e) => setAvailability(e.target.value)}
                className="accent-purple-500"
              />
              <span className="text-gray-300">In Stock</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="availability"
                value="out-of-stock"
                checked={availability === "out-of-stock"}
                onChange={(e) => setAvailability(e.target.value)}
                className="accent-purple-500"
              />
              <span className="text-gray-300">Out of Stock</span>
            </label>
          </div>
        </div>

         {/* Buttons */}
        <div className="mt-auto flex gap-3">
          <button
            className="w-1/2 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white font-medium transition"
            onClick={handleClearFilters}
          >
            Clear
          </button>
          <button
            className="w-1/2 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 
                       hover:from-purple-700 hover:to-indigo-700 text-white font-semibold 
                       shadow-md transition-transform transform hover:scale-105"
            onClick={handleApplyFilters}
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  )
}
