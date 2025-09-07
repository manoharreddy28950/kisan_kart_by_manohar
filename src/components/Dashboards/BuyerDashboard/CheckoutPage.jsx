// import React, { useState } from "react";
// import { useCart } from "../../../context/CartContext";
// import { useNavigate } from "react-router-dom";
// import { FaCreditCard, FaMoneyBillWave, FaMobile } from "react-icons/fa";

// const CheckoutPage = () => {
//   const { cartItems, clearCart } = useCart(); // ✅ FIXED
//   const navigate = useNavigate();
//   const [orderPlaced, setOrderPlaced] = useState(false);
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     address: "",
//     city: "",
//     state: "",
//     pincode: "",
//     paymentMethod: "cod",
//     saveAddress: false,
//   });

//   const calculateTotal = () => {
//     return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
//   };

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const order = {
//       items: cartItems,
//       totalAmount: calculateTotal(),
//       customerInfo: formData,
//       date: new Date().toISOString(),
//       status: "confirmed",
//     };

//     const existingOrders = JSON.parse(localStorage.getItem("orders") || "[]");
//     existingOrders.push(order);
//     localStorage.setItem("orders", JSON.stringify(existingOrders));

//     clearCart();
//     setOrderPlaced(true);
//   };

//   const renderSteps = () => (
//     <div className="flex items-center justify-center mb-8">
//       <div className="flex items-center">
//         <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-semibold">
//           1
//         </div>
//         <div className="w-16 h-1 bg-green-600 mx-2"></div>
//         <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-semibold">
//           2
//         </div>
//         <div className="w-16 h-1 bg-green-600 mx-2"></div>
//         <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-semibold">
//           3
//         </div>
//       </div>
//     </div>
//   );

//   if (orderPlaced) {
//     return (
//       <div className="min-h-screen bg-gray-50 pt-20">
//         <div className="max-w-2xl mx-auto px-4 py-8">
//           <div className="bg-white rounded-lg shadow-md p-8 text-center">
//             <div className="text-6xl mb-4">✅</div>
//             <h1 className="text-3xl font-bold text-gray-900 mb-4">
//               Order Placed Successfully!
//             </h1>
//             <p className="text-gray-600 mb-6">
//               Thank you for your order. We'll deliver your fresh products soon!
//             </p>
//             <button
//               onClick={() => navigate("/buyerdashboard")}
//               className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700"
//             >
//               Back to Home
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 pt-20">
//       <div className="max-w-4xl mx-auto px-4 py-8">
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">
//             Checkout
//           </h1>
//           <p className="text-gray-600">
//             Complete your order with delivery and payment details
//           </p>
//         </div>

//         {renderSteps()}

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           {/* Order Summary */}
//           <div className="bg-white rounded-lg shadow-md p-6">
//             <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
//             <div className="space-y-3">
//               {cartItems.map((item) => ( // ✅ FIXED cart -> cartItems
//                 <div
//                   key={item.id}
//                   className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
//                 >
//                   <div className="flex items-center space-x-3">
//                     <img
//                       src={item.image}
//                       alt={item.name}
//                       className="w-12 h-12 object-cover rounded"
//                     />
//                     <div>
//                       <h3 className="font-medium">{item.name}</h3>
//                       <p className="text-sm text-gray-600">
//                         Qty: {item.quantity}
//                       </p>
//                     </div>
//                   </div>
//                   <span className="font-semibold">
//                     ₹{item.price * item.quantity}
//                   </span>
//                 </div>
//               ))}
//             </div>
//             <div className="border-t mt-4 pt-4">
//               <div className="flex justify-between items-center">
//                 <span className="text-lg font-semibold">Total:</span>
//                 <span className="text-xl font-bold text-green-600">
//                   ₹{calculateTotal()}
//                 </span>
//               </div>
//             </div>
//           </div>

//           {/* Checkout Form */}
//           <div className="bg-white rounded-lg shadow-md p-6">
//             <h2 className="text-xl font-semibold mb-4">Delivery Details</h2>
//             <form onSubmit={handleSubmit} className="space-y-4">
//               {/* Form Inputs Here (same as before) */}
//               {/* [Inputs omitted for brevity — already correct] */}
//               {/* Add your form inputs back in this block — unchanged from earlier */}
//               {/* Just keep the cartItems fix above, rest stays as is */}
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CheckoutPage;
import React, { useState } from "react";
import { useCart } from "../../../context/CartContext";
import { useNavigate } from "react-router-dom";

const CheckoutPage = () => {
  const { cartItems, clearCart } = useCart(); // ✅ use correct variable
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    paymentMethod: "cod",
  });

  const calculateTotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const order = {
      items: cartItems,
      totalAmount: calculateTotal(),
      customerInfo: formData,
      date: new Date().toISOString(),
      status: "confirmed",
    };

    // Save to localStorage
    const existingOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    existingOrders.push(order);
    localStorage.setItem("orders", JSON.stringify(existingOrders));

    clearCart();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-lg shadow text-center">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-2xl font-bold mb-2">Order Placed!</h2>
          <p className="text-gray-600 mb-4">Thank you for shopping with us.</p>
          <button
            onClick={() => navigate("/buyerdashboard")}
            className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-6">Checkout</h1>

        {/* Product Images & Price */}
        <div className="space-y-4 mb-6">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b pb-2"
            >
              <div className="flex items-center space-x-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-sm text-gray-600">
                    Qty: {item.quantity}
                  </p>
                </div>
              </div>
              <span className="font-semibold">
                ₹{item.price * item.quantity}
              </span>
            </div>
          ))}
        </div>

        {/* Total Amount */}
        <div className="flex justify-between items-center mb-6">
          <span className="text-lg font-semibold">Total:</span>
          <span className="text-xl font-bold text-green-600">
            ₹{calculateTotal()}
          </span>
        </div>

        {/* Form for Name & Address */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full border px-3 py-2 rounded"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Address</label>
            <textarea
              name="address"
              required
              rows="3"
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              className="w-full border px-3 py-2 rounded"
            />
          </div>

          {/* Cash on Delivery only */}
          <div className="flex items-center bg-gray-100 p-3 rounded">
            <input
              type="radio"
              name="paymentMethod"
              value="cod"
              checked
              readOnly
              className="mr-2"
            />
            <label className="text-sm font-medium">
              Cash on Delivery (COD)
            </label>
          </div>

          {/* Place Order */}
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
          >
            Place Order
          </button>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
