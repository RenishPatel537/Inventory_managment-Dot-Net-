import React from 'react';
import { Outlet } from 'react-router';
import { Footer } from '../../../component/Footer';
import CustomerHeader from './CustomerHeader';
import CustomerSidebar from './CustomerSidebar';

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      {/* Sidebar */}
      <div className="fixed top-0 left-0 h-full w-64">
        <CustomerSidebar />
      </div>

      <div className="flex flex-col flex-1 ml-64">
        {/* Header */}
        <div className="fixed top-0 left-64 right-0 z-50">
          <CustomerHeader />
        </div>

        {/* Main Content */}
        <main className="flex-1 p-6 mt-16 overflow-y-auto">
          {children} <Outlet />
        </main>

        {/* Footer */}
        <div className="ml-0">
          <Footer />
        </div>
      </div>
    </div>

  );
}
