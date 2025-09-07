// // import React from "react";
// // import { useCart } from "../../../context/CartContext";
// // import { FaTrash, FaShoppingCart } from "react-icons/fa";
// // import { useNavigate } from "react-router-dom";

// // const Cart = ({ onClose }) => {
// //   const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
// //   const navigate = useNavigate();

// //   const calculateTotal = () => {
// //     return cart.reduce((total, item) => total + item.price * item.quantity, 0);
// //   };

// //   const handleCheckout = () => {
// //     onClose();
// //     navigate("/buyerdashboard/checkout");
// //   };

// //   const handleClearCart = () => {
// //     clearCart();
// //   };

// //   if (cart.length === 0) {
// //     return (
// //       <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
// //         <div className="bg-white w-full max-w-md h-full shadow-xl">
// //           <div className="flex justify-between items-center p-4 border-b">
// //             <h2 className="text-xl font-semibold">Shopping Cart</h2>
// //             <button
// //               onClick={onClose}
// //               className="text-gray-500 hover:text-gray-700"
// //             >
// //               ✕
// //             </button>
// //           </div>
// //           <div className="flex flex-col items-center justify-center h-64">
// //             <FaShoppingCart className="text-6xl text-gray-300 mb-4" />
// //             <p className="text-gray-500 text-lg mb-4">Your cart is empty</p>
// //             <button
// //               onClick={onClose}
// //               className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
// //             >
// //               Continue Shopping
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
// //       <div className="bg-white w-full max-w-md h-full shadow-xl flex flex-col">
// //         <div className="flex justify-between items-center p-4 border-b">
// //           <h2 className="text-xl font-semibold">Shopping Cart</h2>
// //           <button
// //             onClick={onClose}
// //             className="text-gray-500 hover:text-gray-700"
// //           >
// //             ✕
// //           </button>
// //         </div>

// //         <div className="flex-1 overflow-y-auto p-4">
// //           {cart.map((item) => (
// //             <div
// //               key={item.id}
// //               className="flex items-center space-x-4 p-3 border-b border-gray-200"
// //             >
// //               <img
// //                 src={item.image}
// //                 alt={item.name}
// //                 className="w-16 h-16 object-cover rounded-lg"
// //               />
// //               <div className="flex-1">
// //                 <h3 className="font-medium text-gray-900">{item.name}</h3>
// //                 <p className="text-green-600 font-semibold">₹{item.price}</p>
// //                 <div className="flex items-center space-x-2 mt-2">
// //                   <button
// //                     onClick={() =>
// //                       updateQuantity(item.id, Math.max(1, item.quantity - 1))
// //                     }
// //                     className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-sm"
// //                   >
// //                     -
// //                   </button>
// //                   <span className="w-8 text-center">{item.quantity}</span>
// //                   <button
// //                     onClick={() => updateQuantity(item.id, item.quantity + 1)}
// //                     className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-sm"
// //                   >
// //                     +
// //                   </button>
// //                 </div>
// //               </div>
// //               <div className="text-right">
// //                 <p className="font-semibold text-gray-900">
// //                   ₹{item.price * item.quantity}
// //                 </p>
// //                 <button
// //                   onClick={() => removeFromCart(item.id)}
// //                   className="text-red-500 hover:text-red-700 mt-1"
// //                 >
// //                   <FaTrash className="text-sm" />
// //                 </button>
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         <div className="border-t p-4">
// //           <div className="flex justify-between items-center mb-4">
// //             <span className="text-lg font-semibold">Total:</span>
// //             <span className="text-xl font-bold text-green-600">
// //               ₹{calculateTotal()}
// //             </span>
// //           </div>
// //           <div className="space-y-2">
// //             <button
// //               onClick={handleCheckout}
// //               className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
// //             >
// //               Proceed to Checkout
// //             </button>
// //             <button
// //               onClick={handleClearCart}
// //               className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
// //             >
// //               Clear Cart
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Cart;
// import React from "react";
// import { useCart } from "../../../context/CartContext";
// import { FaTrash, FaShoppingCart } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

// const Cart = ({ onClose }) => {
//   const { cartItems, removeFromCart, updateQuantity, clearCart } = useCart();
//   const navigate = useNavigate();

//   const calculateTotal = () => {
//     return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
//   };

//   const handleCheckout = () => {
//     onClose();
//     navigate("/buyerdashboard/checkout");
//   };

//   const handleClearCart = () => {
//     clearCart();
//   };

//   if (cartItems.length === 0) {
//     return (
//       <div className="h-full flex flex-col">
//         <div className="flex justify-between items-center p-4 border-b">
//           <h2 className="text-xl font-semibold">Shopping Cart</h2>
//           <button
//             onClick={onClose}
//             className="text-gray-500 hover:text-gray-700"
//           >
//             ✕
//           </button>
//         </div>
//         <div className="flex flex-col items-center justify-center flex-1">
//           <FaShoppingCart className="text-6xl text-gray-300 mb-4" />
//           <p className="text-gray-500 text-lg mb-4">Your cart is empty</p>
//           <button
//             onClick={onClose}
//             className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
//           >
//             Continue Shopping
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="h-full flex flex-col">
//       <div className="flex justify-between items-center p-4 border-b">
//         <h2 className="text-xl font-semibold">Shopping Cart</h2>
//         <button
//           onClick={onClose}
//           className="text-gray-500 hover:text-gray-700"
//         >
//           ✕
//         </button>
//       </div>

//       <div className="flex-1 overflow-y-auto p-4">
//         {cartItems.map((item) => (
//           <div
//             key={item.id}
//             className="flex items-center space-x-4 p-3 border-b border-gray-200"
//           >
//             <img
//               src={item.image}
//               alt={item.name}
//               className="w-16 h-16 object-cover rounded-lg"
//             />
//             <div className="flex-1">
//               <h3 className="font-medium text-gray-900">{item.name}</h3>
//               <p className="text-green-600 font-semibold">₹{item.price}</p>
//               <div className="flex items-center space-x-2 mt-2">
//                 <button
//                   onClick={() =>
//                     updateQuantity(item.id, Math.max(1, item.quantity - 1))
//                   }
//                   className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-sm"
//                 >
//                   -
//                 </button>
//                 <span className="w-8 text-center">{item.quantity}</span>
//                 <button
//                   onClick={() => updateQuantity(item.id, item.quantity + 1)}
//                   className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-sm"
//                 >
//                   +
//                 </button>
//               </div>
//             </div>
//             <div className="text-right">
//               <p className="font-semibold text-gray-900">
//                 ₹{item.price * item.quantity}
//               </p>
//               <button
//                 onClick={() => removeFromCart(item.id)}
//                 className="text-red-500 hover:text-red-700 mt-1"
//               >
//                 <FaTrash className="text-sm" />
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="border-t p-4">
//         <div className="flex justify-between items-center mb-4">
//           <span className="text-lg font-semibold">Total:</span>
//           <span className="text-xl font-bold text-green-600">
//             ₹{calculateTotal()}
//           </span>
//         </div>
//         <div className="space-y-2">
//           <button
//             onClick={handleCheckout}
//             className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
//           >
//             Proceed to Checkout
//           </button>
//           <button
//             onClick={handleClearCart}
//             className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
//           >
//             Clear Cart
//           </button>
//         </div>
//       </div>
//     </div> // ✅ This closing tag was missing
//   );
// };

// export default Cart;
import React from "react";
import { useCart } from "../../../context/CartContext";
import { FaTrash, FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Cart = ({ onClose }) => {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const handleCheckout = () => {
    onClose();
    navigate("/buyerdashboard/checkout");
  };

  const handleClearCart = () => {
    clearCart();
  };

  if (cartItems.length === 0) {
    return (
      <div className="h-full flex flex-col" data-aos="zoom-in" data-aos-duration="600">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-semibold">Shopping Cart</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>
        <div className="flex flex-col items-center justify-center flex-1">
          <FaShoppingCart className="text-6xl text-gray-300 mb-4" />
          <p className="text-gray-500 text-lg mb-4">Your cart is empty</p>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col" data-aos="fade-left" data-aos-duration="700">
      <div className="flex justify-between items-center p-4 border-b">
        <h2 className="text-xl font-semibold">Shopping Cart</h2>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {cartItems.map((item, index) => (
          <div
            key={item.id}
            className="flex items-center space-x-4 p-3 border-b border-gray-200"
            data-aos="fade-up"
            data-aos-delay={index * 100}
            data-aos-duration="600"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-16 h-16 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h3 className="font-medium text-gray-900">{item.name}</h3>
              <p className="text-green-600 font-semibold">₹{item.price}</p>
              <div className="flex items-center space-x-2 mt-2">
                <button
                  onClick={() =>
                    updateQuantity(item.id, Math.max(1, item.quantity - 1))
                  }
                  className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-sm"
                >
                  -
                </button>
                <span className="w-8 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-sm"
                >
                  +
                </button>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold text-gray-900">
                ₹{item.price * item.quantity}
              </p>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:text-red-700 mt-1"
              >
                <FaTrash className="text-sm" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t p-4" data-aos="fade-up" data-aos-delay="200">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-semibold">Total:</span>
          <span className="text-xl font-bold text-green-600">
            ₹{calculateTotal()}
          </span>
        </div>
        <div className="space-y-2">
          <button
            onClick={handleCheckout}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
          >
            Proceed to Checkout
          </button>
          <button
            onClick={handleClearCart}
            className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
