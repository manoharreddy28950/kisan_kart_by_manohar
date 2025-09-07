import React from 'react';
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="
        bg-white shadow-md 
        flex flex-col gap-3 
        p-4 sm:p-6 md:p-8

        w-full          /* mobile */
        sm:w-3/4 sm:mx-auto /* small tablets */
        md:w-1/3 md:mx-0  /* medium tablets/laptops */
        lg:w-full       /* desktops (controlled by parent) */

        h-auto md:h-[109vh] /* full-height from tablets up */
      ">
      <Link to="/FarmerDashboard/Uploadproduct">
        <button className="
          w-full px-4 py-2 
          bg-green-600 text-white font-semibold 
          rounded-lg
          hover:bg-green-700 hover:scale-105 
          transition-all duration-300
        ">
          Upload Products
        </button>
      </Link>

      <Link to="/FarmerDashboard/Myproduct">
        <button className="
          w-full px-4 py-2 
          bg-blue-600 text-white font-semibold 
          rounded-lg
          hover:bg-blue-700 hover:scale-105 
          transition-all duration-300
        ">
          My Products
        </button>
      </Link>
    </div>
  );
}
