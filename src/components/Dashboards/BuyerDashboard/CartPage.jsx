// import React from "react";
// import Cart from "./Cart";
// import { ToastContainer } from "react-toastify";

// const CartPage = () => {
//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <h2 className="text-3xl font-bold mb-6 text-center">🛒 Your Shopping Cart</h2>
//       <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-lg">
//         <Cart />
//       </div>
//       <ToastContainer position="top-right" autoClose={2000} />
//     </div>
//   );
// };

// export default CartPage;
// src/components/Dashboards/BuyerDashboard/CartPage.jsx
import React from "react";
import Cart from "./Cart";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { CartProvider } from "../../../context/CartContext";

const CartPage = () => {
  return (
    <CartProvider>
      <div className="p-6 bg-gray-50 min-h-screen">
        <h2 className="text-2xl font-bold mb-6 text-center text-green-700">🛒 Your Cart</h2>
        <Cart />
        <ToastContainer />
      </div>
    </CartProvider>
  );
};

export default CartPage;
