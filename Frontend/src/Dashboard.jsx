import React, { useEffect, useState } from "react";
import { Card } from "./component/Card";
import axios from "axios";
import api from "./api";

export default function Dashboard() {
  const [stats, setStats] = useState({});
  const [lowStock, setLowStock] = useState([]);
  const [recentTransactions, setRecentTransactions] = useState({ Purchase: [], Sale: [] });
  const [topSelling, setTopSelling] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      const [countRes, stockRes, transactionRes, topRes] = await Promise.all([
        api.get("/Dashboard/count"),
        api.get("/Dashboard/LowStock"),
        api.get("/Dashboard/RecentTransaction"),
        api.get("Dashboard/TopSelling")
      ]);

      setStats(countRes.data);
      setLowStock(stockRes.data);
      setRecentTransactions(transactionRes.data);
      setTopSelling(topRes.data);
    };

    fetchDashboardData();
  }, []);

  // const Card = ({ title, value }) => (
  //   <div className="bg-gradient-to-br from-purple-300 to-purple-500 text-black rounded-xl p-6 shadow-md">
  //     <p className="text-sm font-medium mb-1">{title}</p>
  //     <p className="text-2xl font-bold">{value}</p>
  //   </div>
  // );

  return (
    <div className="space-y-8 text-white">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 z-50">
        <Card title="Total Product" value={stats.totalProduct} />
        <Card title="Total Supplier" value={stats.totalSupplier} />
        <Card title="Total Category" value={stats.totalCategory} />
        <Card title="Total Purchase Count" value={stats.totalPurchaseCount} />
        <Card title="Total Sale Count" value={stats.totalSaleCount} />
        <Card title="Total Purchase" value={`₹${stats.totalPurchase}`} />
        <Card title="Total Sale" value={`₹${stats.totalSale}`} />
      </div>

      {/* Low Stock List */}
      <div>
        <h2 className="text-xl font-semibold mb-3 text-purple-300">Low Stock List</h2>
        <div className="overflow-x-auto rounded-xl p-[2px] bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 shadow-lg">
          <table className="w-full text-left bg-[#1c1c2e] rounded-xl overflow-hidden">
            <thead className="bg-gradient-to-r from-purple-800 to-purple-600 text-white">
              <tr>
                <th className="p-3">Img</th>
                <th className="p-3">Name</th>
                <th className="p-3">Category</th>
                <th className="p-3">Current Stock</th>
                <th className="p-3">Reorder Level</th>
              </tr>
            </thead>
            <tbody>
              {lowStock.map((item, i) => (
                <tr
                  key={i}
                  className="border-t border-purple-700 hover:bg-purple-900/30 transition-colors duration-300"
                >
                  <td className="p-3">
                    <img
                      src={`https://localhost:7272/api/Image/${item.image}`}
                      alt={item.name}
                      className="h-10 w-10 object-cover rounded-lg border border-purple-500/50"
                    />
                  </td>
                  <td className="p-3 text-gray-200">{item.name}</td>
                  <td className="p-3 text-gray-300">{item.categoryname}</td>
                  <td className="p-3 text-yellow-400 font-semibold">{item.currentsock}</td>
                  <td className="p-3 text-red-400 font-semibold">{item.reorderLevel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>


      {/* Recent Transactions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recent Purchases */}
        <div className="bg-gradient-to-br from-purple-500 via-purple-300 to-indigo-500 p-[2px] rounded-xl shadow-lg">
          <div className="bg-[#1c1c2e] rounded-xl p-4 backdrop-blur">
            <h2 className="text-xl font-bold mb-4 text-purple-300 border-b border-purple-500 pb-2">
              Recent Purchases
            </h2>
            <ul className="space-y-3">
              {recentTransactions.purchase?.map((p, i) => (
                <li
                  key={i}
                  className="flex justify-between items-center bg-black bg-opacity-30 p-3 rounded-lg hover:bg-opacity-50 transition"
                >
                  <span className="text-gray-300">Purchase ID: {p.id}</span>
                  <span className="font-semibold text-green-400">₹{p.totalAmount}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Recent Sales */}
        <div className="bg-gradient-to-br from-indigo-500 via-purple-300 to-pink-500 p-[2px] rounded-xl shadow-lg">
          <div className="bg-[#1c1c2e] rounded-xl p-4 backdrop-blur">
            <h2 className="text-xl font-bold mb-4 text-purple-300 border-b border-purple-500 pb-2">
              Recent Sales
            </h2>
            <ul className="space-y-3">
              {recentTransactions.sale?.map((s, i) => (
                <li
                  key={i}
                  className="flex justify-between items-center bg-black bg-opacity-30 p-3 rounded-lg hover:bg-opacity-50 transition"
                >
                  <span className="text-gray-300">Sale ID: {s.id}</span>
                  <span className="font-semibold text-green-400">₹{s.totalAmount}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>


      {/* Top Selling List */}
      <div>
        <h2 className="text-xl font-semibold mb-3 text-purple-300">Top Selling Products</h2>

        <div className="rounded-xl p-[2px] bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 shadow-lg">
          <table className="w-full text-left bg-[#1c1c2e] rounded-xl overflow-hidden">
            <thead className="bg-gradient-to-r from-purple-700 to-purple-900 text-white">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Unit Price</th>
                <th className="p-3">Total Sold</th>
              </tr>
            </thead>
            <tbody>
              {topSelling.map((item, i) => (
                <tr
                  key={i}
                  className="border-t border-purple-700 hover:bg-purple-800/30 transition"
                >
                  <td className="p-3">{item.name}</td>
                  <td className="p-3">₹{item.unitprice}</td>
                  <td className="p-3">{item.totalSelledQuantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
