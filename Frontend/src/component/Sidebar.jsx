// Sidebar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export function Sidebar() {
  return (
    <aside className="w-64 bg-gradient-to-b  from-gray-900 via-black to-gray-900 text-gray-200  p-6 flex flex-col min-h-screen shadow-xl">
      <h1 className="text-2xl font-bold mb-8">My App</h1>
      <nav className="flex flex-col gap-4 text-2xl">
        <Link to="/dashboard" className="hover:bg-purple-800 p-2 rounded">Dashboard</Link>
        <Link to="/category" className="hover:bg-purple-800 p-2 rounded">Category</Link>
        <Link to="/product" className="hover:bg-purple-800 p-2 rounded">Product</Link>
        <Link to="/purchase" className="hover:bg-purple-800 p-2 rounded">Purchase</Link>
        <Link to="/sale" className="hover:bg-purple-800 p-2 rounded">Sale</Link>
        <Link to="/settings" className="hover:bg-purple-800 p-2 rounded">Supplires</Link>
      </nav>
    </aside>
  );
}


// bg-gradient-to-b from-gray-900 via-black to-gray-900 text-gray-200