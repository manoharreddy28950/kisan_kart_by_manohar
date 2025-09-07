import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import BuyerNavbar from "./BuyerNavbar";
import Cart from "./Cart";

const BuyerDashboard = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <BuyerNavbar toggleCart={toggleCart} isCartOpen={isCartOpen} />
      
      {/* Backdrop for mobile */}
      {isCartOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={toggleCart}
        />
      )}
      
      <div className="pt-16 flex">
        {/* Main Content */}
        <div className={`flex-1 transition-all duration-300 ${isCartOpen ? 'mr-0 md:mr-80' : 'mr-0'}`}>
          <Outlet />
        </div>

        {/* Cart Sidebar */}
        {isCartOpen && (
          <div className="fixed right-0 top-16 w-full md:w-80 h-[calc(100vh-4rem)] bg-white shadow-lg z-40 border-l border-gray-200 transform transition-transform duration-300">
            <Cart onClose={toggleCart} />
          </div>
        )}
      </div>
    </div>
  );
};

export default BuyerDashboard;
