import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const showToast = () => {
    toast.warning("Please login or signup", {
      position: "top-right",
      autoClose: 3000,
      pauseOnHover: true,
      closeOnClick: true,
      draggable: true,
    });
  };

  return (
    <nav className="p-4 shadow-md bg-white w-full">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div className="text-green-600 font-bold text-xl">Kisan Kart</div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button
            className="text-gray-700 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 items-center text-gray-700">
          <li className="cursor-pointer hover:text-green-600" onClick={showToast}>Home</li>
          <li className="cursor-pointer hover:text-green-600" onClick={showToast}>Products</li>
          <li className="cursor-pointer hover:text-green-600" onClick={showToast}>For Farmers</li>
          <li className="cursor-pointer hover:text-green-600" onClick={showToast}>About</li>
        </ul>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex gap-2">
          <Link to="/Login">
            <button className="border px-4 py-1 rounded hover:bg-gray-100">Login</button>
          </Link>
          <Link to="/Signup">
            <button className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700">Sign Up</button>
          </Link>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden mt-4 space-y-2 text-center text-gray-700">
          <div className="space-y-2">
            <div className="cursor-pointer" onClick={showToast}>Home</div>
            <div className="cursor-pointer" onClick={showToast}>Products</div>
            <div className="cursor-pointer" onClick={showToast}>For Farmers</div>
            <div className="cursor-pointer" onClick={showToast}>About</div>
          </div>
          <div className="mt-4 space-y-2">
            <Link to="/Login">
              <button className="w-full border px-4 py-1 rounded hover:bg-gray-100">Login</button>
            </Link>
            <Link to="/Signup">
              <button className="w-full bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700">Sign Up</button>
            </Link>
          </div>
        </div>
      )}

      {/* Toast Container */}
      <ToastContainer />
    </nav>
  );
};

export default Navbar;
