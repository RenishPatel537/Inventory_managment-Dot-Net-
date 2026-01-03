// App.jsx
import React, { use, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import Dashboard from './DashBoard';
import { Layout } from "./component/Layout";
import { Card } from './component/Card';
import BillingPage from "./BillingPage"
import CategoryTable from './pages/category/CategoryTable';
import ProductTable from './pages/product/ProductTable';
import PurchaseTable from './pages/purchase/PurchaseTable';
import PurchaseDetailMultiInsertModal from './pages/purchase/purchaseDetailMultiInsertModal';
import SaleTable from './sale/SaleTable';
import LoginPage from './pages/login/LoginPage';
import SupplierList from './pages/supplier/SupplierTable';
import ProtectedRoute from './pages/login/ProtectedRoute';
import JQuery from './prctice/JQuery';
import ProfilePage from './component/ProfilePage';
import CustomerLayout from './Customer/components/Layout/CustomerLayout';
import CustomerInventoryList from './Customer/pages/Inventory/CustomerInventoryList';
import CustomerProfile from './Customer/pages/Profile/CustomerProfile';
import InvoicePage from './InvoicePage';
import Cart from './Customer/pages/Requests/Cart';
import { CartProvider } from './Customer/context/CartContext';
import CustomerOrders from './Customer/pages/Requests/MyOrder';

export default function App() {

  const [user, setUser] = useState(null);
  const navigate = useNavigate();



  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        const userName =
          decoded["Name"];
        const role =
          decoded["Role"];

        setUser({ userName, role });
      } catch (err) {
        console.error("Invalid token", err);
        localStorage.removeItem("token");
        setUser(null);
        navigate("/"); // back to login if token is broken
      }
    } else {
      setUser(null);
      navigate("/"); // no token at all → login
    }
  }, [navigate, setUser]);


  return (

    <Routes>
      <Route path='/' element={<LoginPage setUser={setUser} />} />


      {user?.role == "Admin" && <Route element={<Layout />} >
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path='/category' element={<CategoryTable />} />
        {/* <Route path='/category/categoryfrom' element={<CategoryForm />} /> */}
        <Route path="/product" element={<ProductTable />} />
        <Route path='/purchase' element={<PurchaseTable />} />
        <Route path='/purchaseDetail' element={<PurchaseDetailMultiInsertModal />} />
        <Route path='/sale' element={<SaleTable />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<SupplierList />} />
        <Route path='/billing' element={<BillingPage />} />
        <Route path='/jquery' element={<JQuery />} />
        <Route path='profilepage' element={<ProfilePage />} />
        <Route path='invoice' element={<InvoicePage />} />
      </Route>}

      {user?.role === "Customer" && (
        <Route
          element={
            <CartProvider>
              <CustomerLayout />
            </CartProvider>
          }
        >
          <Route path="/" element={<Navigate to="/inventory" />} />
          <Route path="/inventory" element={<CustomerInventoryList />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/customerorders" element={<CustomerOrders />} />
          <Route path="/profile" element={<CustomerProfile />} />
        </Route>
      )}
    </Routes>
  );
}

// function Dashboard() {
//   return (
//     <div className="grid grid-cols-3 gap-6">
//       <Card title="Total Users" value="1,024" />
//       <Card title="Revenue" value="$12,300" />
//       <Card title="Pending Orders" value="76" />
//     </div>
//   );
// }

function Inventory() {
  return <h2>Inventory Page</h2>;
}

function Reports() {
  return <h2>Reports Page</h2>;
}

function Settings() {
  return <h2>Settings Page</h2>;
}
