import React, { useEffect, useState } from "react";
import { getCustomerOrders, cancelOrder, getOrderDetails } from "../../api/ordersApi";

export default function CustomerOrders({ customerId }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await getCustomerOrders(1);
      setOrders(data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (orderId) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;
    await cancelOrder(orderId);
    loadOrders(); // refresh after cancel
  };

  const handleViewDetails = async (orderId) => {
    const details = await getOrderDetails(orderId);
    setSelectedOrder(details);
  };

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>

      {loading ? (
        <p>Loading orders...</p>
      ) : orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="grid gap-4">
          {orders.map((order) => (
            <div
              key={order.orderId}
              className="bg-gray-800 rounded-2xl p-4 shadow-lg flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">Order #{order.orderId}</p>
                <p>Date: {new Date(order.orderDate).toLocaleDateString()}</p>
                <p>Total: ₹{order.totalAmount}</p>
                <p>Status: <span className={`font-bold ${order.status === "Cancelled" ? "text-red-500" : "text-green-400"}`}>{order.status}</span></p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => handleViewDetails(order.orderId)}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700"
                >
                  Details
                </button>
                {order.status !== "Cancelled" && (
                  <button
                    onClick={() => handleCancel(order.orderId)}
                    className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-70 flex items-center justify-center">
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg max-w-lg w-full relative">
            <h2 className="text-xl font-bold mb-4">
              Order #{selectedOrder.orderId}
            </h2>
            <p>Customer: {selectedOrder.fullName}</p>
            <p>Status: {selectedOrder.status}</p>
            <p>Total: ₹{selectedOrder.totalAmount}</p>
            <h3 className="mt-4 mb-2 font-semibold">Items</h3>
            <ul className="space-y-2">
              {selectedOrder.items.map((item, idx) => (
                <li key={idx} className="bg-gray-700 p-2 rounded-lg">
                  {item.productName} × {item.quantity} @ ₹{item.unitPrice}
                  <span className="float-right">₹{item.subTotal}</span>
                </li>
              ))}
            </ul>

            <button
              className="mt-4 px-4 py-2 bg-red-600 rounded-xl hover:bg-red-700"
              onClick={() => setSelectedOrder(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
