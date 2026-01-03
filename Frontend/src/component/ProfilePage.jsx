import React from "react";
import { useNavigate } from "react-router-dom";

export default function ProfilePage() {
  const navigate = useNavigate();

  return (
    <div className="p-6 space-y-8">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="px-4 py-2 rounded-xl bg-gradient-to-r from-gray-700 to-gray-900 text-white shadow hover:scale-105 transition"
      >
        ← Back
      </button>

      {/* Profile Header */}
      <div className="flex flex-col items-center bg-gradient-to-r from-pink-500 to-blue-500 rounded-2xl shadow-lg p-6 space-y-4">
        <img
          src="https://i.pravatar.cc/120" // replace with your image
          alt="Profile"
          className="w-28 h-28 rounded-full border-4 border-white shadow-md"
        />
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white">John Doe</h2>
          <p className="text-gray-200">Admin</p>
        </div>
      </div>

      {/* Personal Info */}
      <div className="bg-[#1c1c2b] p-6 rounded-2xl shadow-md border border-purple-600 space-y-4">
        <h3 className="text-xl font-semibold text-purple-400">Personal Information</h3>
        <p className="text-gray-300">
          <span className="font-semibold">Phone:</span> +91 98765 43210
        </p>
        <p className="text-gray-300">
          <span className="font-semibold">Email:</span> john.doe@example.com
        </p>
        <button className="mt-4 px-5 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow hover:scale-105 transition">
          Edit Profile
        </button>
      </div>

      {/* Security */}
      <div className="bg-[#1c1c2b] p-6 rounded-2xl shadow-md border border-purple-600 space-y-5">
        <h3 className="text-xl font-semibold text-purple-400">Security</h3>
        <button className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium shadow hover:scale-105 transition">
          Change Password
        </button>
        <button className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-pink-500 text-white font-medium shadow hover:scale-105 transition">
          Enable Two-Factor Authentication (2FA)
        </button>
      </div>
    </div>
  );
}
