import { useCart } from "../../context/CartContext";
import axios from "axios";

export default function Cart() {
  const { cart, onRemoveCart, updateCartQuantity, clearCart } = useCart();

  const handleCheckout = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first!");
      return;
    }

    try {
      // Extract customerId from JWT token
      const decoded = JSON.parse(atob(token.split(".")[1]));
      const customerId = decoded.customerId;

      const orderData = {
        customerId: 1,
        items : cart.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
          unitPrice: item.unitprice,
        })),
        remarks: "buy a new thing"
      };

      await axios.post("https://localhost:7272/api/Orders/checkout", orderData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Order placed successfully!");
      clearCart();
    } catch (err) {
      console.error(err);
      alert("Error placing order");
    }
  };

  const total = cart.reduce(
    (sum, item) => sum + item.unitprice * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h2 className="text-2xl font-bold mb-6">Your Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-400">Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center bg-gray-800 p-4 rounded-lg"
            >
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-gray-400 text-sm">
                  Price: Rs{item.unitprice}
                </p>
                <p className="text-gray-400 text-sm">
                  Quantity: {item.quantity}
                </p>
                <p className="text-lg font-bold mt-1">
                  Subtotal: Rs{item.unitprice * item.quantity}
                </p>
              </div>

              <div className="flex items-center gap-3 ml-4">
                {/* Quantity controls */}
                <div className="flex items-center gap-2 bg-gray-700 rounded px-2 py-1">
                  <button
                    onClick={() => updateCartQuantity(item.id, -1)}
                    className="bg-gray-600 hover:bg-gray-500 text-white px-2 py-1 rounded"
                  >
                    −
                  </button>
                  <span className="px-3">{item.quantity}</span>
                  <button
                    onClick={() => updateCartQuantity(item.id, +1)}
                    className="bg-gray-600 hover:bg-gray-500 text-white px-2 py-1 rounded"
                  >
                    +
                  </button>
                </div>

                {/* Remove button */}
                <button
                  onClick={() => onRemoveCart(item.id)}
                  className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center mt-6">
            <h3 className="text-xl font-bold">Total: Rs{total}</h3>
            <button
              onClick={handleCheckout}
              className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg font-semibold"
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
