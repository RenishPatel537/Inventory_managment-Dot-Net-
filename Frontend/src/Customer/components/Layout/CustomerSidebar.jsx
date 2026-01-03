// CustomerSidebar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function CustomerSidebar() {
  return (
    <aside className="w-64 bg-gradient-to-b  from-gray-900 via-black to-gray-900 text-gray-200  p-6 flex flex-col min-h-screen shadow-xl">
      <h1 className="text-2xl font-bold mb-8">My App</h1>
      <nav className="flex flex-col gap-4 text-2xl">
         <Link to="/inventory" className="block p-2 rounded-lg hover:bg-purple-800">
                    📦 Inventory
                </Link>
                <Link to="/customerorders" className="block p-2 rounded-lg hover:bg-purple-800">
                    🛒 My order
                </Link>
                <Link to="/cart" className="block p-2 rounded-lg hover:bg-purple-800">
                    📑 Cart
                </Link>
      </nav>
    </aside>
  );
}


// bg-gradient-to-b from-gray-900 via-black to-gray-900 text-gray-200