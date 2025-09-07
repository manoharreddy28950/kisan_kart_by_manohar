import React from 'react';
import { useNavigate } from "react-router-dom";

const Dynamicnavbar = () => {
  const navigate = useNavigate();

  // Get user info from localStorage
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/");
  };

  return (
    <nav className="p-4 shadow-lg shadow-gray-400 bg-white z-50">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        {/* Logo */}
        <div className="text-green-600 font-bold text-xl">Kisan Kart</div>

        {/* Welcome Message + Logout Button */}
        <div className="flex items-center gap-4">
          {user?.name && (
            <span className="text-gray-700 font-medium">
              Welcome {user.name}
            </span>
          )}
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-1 rounded cursor-pointer hover:bg-green-700 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Dynamicnavbar;
