import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';

export default function CustomerHeader() {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  const handleProfile = () => {
    navigate("/profilepage")
  }

  // Close menu on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuRef]);

  return (
    <header className="bg-black/30 backdrop-blur-md px-6 py-4 flex justify-between items-center border-b border-purple-700 shadow-md">
      {/* Logo or Title */}
      <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-red-400 text-transparent bg-clip-text">
        🚀 MyDashboard
      </h2>

      {/* Search Bar */}
      <div className="relative w-1/3">
        <input
          type="text"
          placeholder="Search anything..."
          className="w-full px-4 py-2 rounded-full bg-gray-900 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
        />
        <span className="absolute right-4 top-2.5 text-gray-400 pointer-events-none">🔍</span>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4 relative">
        {/* Notification */}
        <button className="text-xl hover:text-purple-400 transition" title="Notifications">
          🔔
        </button>

        {/* Settings */}
        <button className="text-xl hover:text-purple-400 transition" title="Settings">
          ⚙️
        </button>

        {/* Dark/Light toggle placeholder */}
        <button className="text-xl hover:text-yellow-400 transition" title="Theme">
          🌓
        </button>

        {/* Avatar and Menu */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="w-10 h-10 rounded-full overflow-hidden border-2 border-purple-600 hover:scale-105 transition"
            title="Profile"
          >
            <img
              src="https://c8.alamy.com/comp/2JJAERG/chris-hemsworth-thor-the-dark-world-2013-2JJAERG.jpg"
              alt="User Avatar"
              className="w-full h-full object-cover"
            />
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-2 w-40 bg-gray-900 text-white rounded-lg shadow-lg border border-purple-700 z-100">
              <div className="px-4 py-2 border-b border-purple-600 font-medium  hover:bg-purple-800 transition"><button onClick={handleProfile}>👤 Profile </button></div>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 hover:bg-purple-800 transition"
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
