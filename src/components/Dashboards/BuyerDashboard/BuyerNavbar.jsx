import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { useCart } from "../../../context/CartContext";

const BuyerNavbar = ({ toggleCart, isCartOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [animateNav, setAnimateNav] = useState(false);
  const navigate = useNavigate();
  const { cartItems } = useCart();

  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  const username = user?.name || "User";

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setShowUserMenu(false);
    navigate("/");
  };

  useEffect(() => {
    setTimeout(() => setAnimateNav(true), 100); // delay to trigger animation
  }, []);

  // Calculate total items in cart
  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav
      className={`bg-green-700 text-white fixed top-0 left-0 w-full z-50 transition-transform duration-700 ease-in-out ${
        animateNav ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo and Title */}
        <div className="flex items-center space-x-2">
          <span className="font-bold text-xl">Kisan Kart</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-6 text-white font-medium items-center">
          <Link to="/buyerdashboard" className="hover:text-yellow-300 transition duration-300">
            Home
          </Link>
          <Link to="/buyerdashboard/products" className="hover:text-yellow-300 transition duration-300">
            Products
          </Link>
          <Link to="/buyerdashboard/pastorders" className="hover:text-yellow-300 transition duration-300">
            My Orders
          </Link>

          {/* Cart */}
          <button
            onClick={toggleCart}
            className={`relative hover:text-yellow-300 transition duration-300 ${
              isCartOpen ? 'text-yellow-300' : ''
            }`}
          >
            <FaShoppingCart className="text-xl transform hover:scale-110 transition" />
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </button>

          {/* Profile Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="hover:text-yellow-300 transition"
            >
              <FaUser className="text-xl transform hover:scale-110 transition" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-40 bg-white text-black rounded-md shadow-lg z-50 animate-fadeIn">
                <div className="block px-4 py-2 font-semibold border-b">{username}</div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
          </button>
        </div>
      </div>

      {/* Mobile Links */}
      {isOpen && (
        <div className="md:hidden bg-green-800 px-4 py-3 space-y-2 text-white animate-slideDown">
          <Link to="/buyerdashboard" className="block hover:text-yellow-300">Home</Link>
          <Link to="/buyerdashboard/products" className="block hover:text-yellow-300">Products</Link>
          <Link to="/buyerdashboard/pastorders" className="block hover:text-yellow-300">My Orders</Link>
          <button
            onClick={toggleCart}
            className="block hover:text-yellow-300 relative"
          >
            <FaShoppingCart className="inline mr-2" /> Cart
            {cartItemCount > 0 && (
              <span className="ml-2 bg-red-500 text-white text-xs rounded-full px-2 py-1">
                {cartItemCount}
              </span>
            )}
          </button>
          <button
            onClick={handleLogout}
            className="block hover:text-yellow-300"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default BuyerNavbar;
