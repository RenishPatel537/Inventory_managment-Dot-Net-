import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

export default function LoginPage({ setUser }) {
  const [formData, setFormData] = useState({
    userName: "",
    passwordHash: "",
  });

  const [register, setRegister] = useState(false);
  const [formDataRegis, setFormDataRegis] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    userName: "",
    passwordHash: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  // 🔹 Input change handler
  const handleChange = (e) => {
    if (register) {
      setFormDataRegis((prev) => ({
        ...prev,
        [e.target.name]: e.target.value,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [e.target.name]: e.target.value,
      }));
    }
  };

  // 🔹 Login Submit
  const handleSubmitLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("https://localhost:7272/api/Login", formData);
      const token = res.data.token;

      localStorage.setItem("token", token);

      const decoded = jwtDecode(token);

      console.log(decoded)

      const userName = decoded["unique_name"] || decoded["name"];
      const role = decoded["Role"];
      const customerId = decoded["customerId"] || null;

      setUser({ userName, role, customerId });

      if (role === "Admin") {
        navigate("/dashboard");
      } else if (role === "Customer") {
        console.log("hi customer")
        navigate("/inventory"); // show products/cart/orders
      } else {
        throw new Error("Invalid Credential");
      }
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  // 🔹 Register Submit
  const handleSubmitRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axios.post("https://localhost:7272/api/Login/register", formDataRegis);
      alert("Registered successfully! Please log in.");
      setRegister(false); // Switch to login form
    } catch (err) {
      setError("Error registering customer");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-gray-800 p-8 rounded-xl shadow-md w-full max-w-sm">
        <h2 className="text-white text-2xl font-bold mb-6 text-center">
          {register ? "Register" : "Login"}
        </h2>

        {error && (
          <div className="bg-red-500 text-white p-2 mb-4 rounded">{error}</div>
        )}

        {!register ? (
          // 🔹 Login Form
          <form onSubmit={handleSubmitLogin}>
            <div className="mb-4">
              <label className="text-gray-300 block mb-1">UserName</label>
              <input
                type="text"
                name="userName"
                value={formData.userName}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 rounded bg-gray-700 text-white"
              />
            </div>

            <div className="mb-6">
              <label className="text-gray-300 block mb-1">Password</label>
              <input
                type="password"
                name="passwordHash"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 rounded bg-gray-700 text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition"
            >
              Login
            </button>
          </form>
        ) : (
          // 🔹 Register Form
          <form onSubmit={handleSubmitRegister}>
            <div className="mb-4">
              <label className="text-gray-300 block mb-1">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formDataRegis.fullName}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 rounded bg-gray-700 text-white"
              />
            </div>

            <div className="mb-4">
              <label className="text-gray-300 block mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formDataRegis.email}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 rounded bg-gray-700 text-white"
              />
            </div>

            <div className="mb-4">
              <label className="text-gray-300 block mb-1">Phone</label>
              <input
                type="text"
                name="phone"
                value={formDataRegis.phone}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 rounded bg-gray-700 text-white"
              />
            </div>

            <div className="mb-4">
              <label className="text-gray-300 block mb-1">Address</label>
              <input
                type="text"
                name="address"
                value={formDataRegis.address}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 rounded bg-gray-700 text-white"
              />
            </div>

            <div className="mb-4">
              <label className="text-gray-300 block mb-1">UserName</label>
              <input
                type="text"
                name="userName"
                value={formDataRegis.userName}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 rounded bg-gray-700 text-white"
              />
            </div>

            <div className="mb-6">
              <label className="text-gray-300 block mb-1">Password</label>
              <input
                type="password"
                name="passwordHash"
                value={formDataRegis.password}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 rounded bg-gray-700 text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded transition"
            >
              Register
            </button>
          </form>
        )}

        {/* 🔹 Toggle */}
        <p className="text-gray-400 text-sm mt-4 text-center">
          {register ? "Already have an account?" : "Don't have an account?"}{" "}
          <button
            onClick={() => setRegister(!register)}
            className="text-blue-400 hover:underline"
          >
            {register ? "Login" : "Register"}
          </button>
        </p>
      </div>
    </div>
  );
}
