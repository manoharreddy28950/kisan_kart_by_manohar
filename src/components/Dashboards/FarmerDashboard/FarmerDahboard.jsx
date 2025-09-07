import React from 'react';
import Dynamicnavbar from '../Dynamicnavbar';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';

export default function FarmerDashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <Dynamicnavbar />

      {/* Main layout */}
      <div className="flex flex-col lg:flex-row w-full">

        {/* Sidebar */}
        <div className="w-full lg:w-1/4 xl:w-1/5 mt-[5px]">
          <Sidebar />
        </div>

        {/* Main content area */}
        <div className="w-full lg:w-3/4 xl:w-4/5 mt-[5px] p-4 sm:p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
