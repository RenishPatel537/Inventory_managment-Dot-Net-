import { useCart } from "../../context/CartContext";
import toast, { Toaster } from 'react-hot-toast';


export default function ProductCard({ product }) {
    const { id, name, unitprice, discount, currentsock, image, description } = product;

    const finalPrice = discount > 0 ? unitprice - (unitprice * discount / 100) : unitprice;
    const isOutOfStock = currentsock === 0;

    const { onAddCart } = useCart();

    return (
        <div className={`
            p-6 rounded-2xl shadow-xl transition-all duration-300
            transform hover:scale-[1.02]
            ${isOutOfStock ? 'bg-gray-800 opacity-60' : 'bg-[#1A1A38] hover:border-[#6D28D9] hover:shadow-2xl hover:shadow-[#6D28D9]/40 border-2 border-transparent'}
        `}>
            {/* Product Image and Discount Badge */}
            <div className="relative mb-4">
                <img src={`https://localhost:7272/api/Image/${image}`} alt={name} className="w-full h-48 object-cover rounded-xl" />
                {discount > 0 && (
                    <span className="absolute top-4 left-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                        -{discount}% OFF
                    </span>
                )}
            </div>

            {/* Product Details */}
            <h3 className="text-xl font-bold mb-1 truncate">{name}</h3>
            <p className="text-sm text-gray-400 mb-2 truncate">{description}</p>

            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                    <p className="text-2xl font-bold text-[#818CF8]">₹{finalPrice.toLocaleString()}</p>
                    {discount > 0 && (
                        <p className="text-sm line-through text-gray-500">₹{unitprice.toLocaleString()}</p>
                    )}
                </div>
            </div>

            {/* Stock Status and Buttons */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <p className={`text-sm font-semibold ${isOutOfStock ? 'text-red-500' : 'text-green-500'}`}>
                    {isOutOfStock ? 'Out of Stock' : `In Stock (${currentsock})`}
                </p>
                <div className="flex gap-2 w-full md:w-auto">
                    <button
                        className={`w-full py-3 rounded-xl text-sm font-medium transition-colors duration-300
                            ${isOutOfStock ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700'}
                        `}
                        disabled={isOutOfStock}
                        onClick={() => {
                            try{
                            onAddCart(product, 1)
                            toast.success("product add successfull")
                            }catch(err){
                                console.log(err)
                                toast.error("Error in add to cart")
                            }
                        }}
                    >
                        {isOutOfStock ? 'Notify Me' : 'Add to Cart'}
                    </button>
                    <button className="w-full py-3 bg-gray-700 hover:bg-gray-600 rounded-xl text-sm font-medium transition-colors duration-300">
                        Details
                    </button>
                </div>
            </div>
        </div>
    );
};