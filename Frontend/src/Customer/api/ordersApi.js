import axios from "axios";

const API_URL = "https://localhost:7272/api/orders"; // your backend

// Get all orders for a customer
export const getCustomerOrders = async (customerId) => {
    const res = await axios.get(`${API_URL}/customer/${customerId}`);
    return res.data;
};

// Cancel an order
export const cancelOrder = async (orderId) => {
    const res = await axios.put(`${API_URL}/cancel/${orderId}`);
    return res.data;
};

// Get single order details
export const getOrderDetails = async (orderId) => {
    const res = await axios.get(`${API_URL}/${orderId}`);
    return res.data;
};
