// // src/components/Dashboards/BuyerDashboard/OrderConfirmation.jsx
// import React from "react";
// import { useNavigate } from "react-router-dom";

// const OrderConfirmation = () => {
//   const navigate = useNavigate();

//   return (
//     <div>
//       {/* Success banner below navbar */}
//       <div className="bg-green-100 border-b-2 border-green-500 text-green-800 text-center py-4 text-xl font-semibold shadow">
//         🎉 Your order is placed successfully!
//       </div>
//       <div className="flex flex-col items-center justify-center min-h-[50vh] py-16 px-6">
//         <h2 className="text-2xl font-bold text-green-600 mb-4">
//           Thank you for your purchase!
//         </h2>
//         <p className="text-gray-700 mb-6 text-lg">
//           Your order has been placed successfully.
//         </p>
//         <button
//           onClick={() => navigate("/buyerdashboard")}
//           className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded text-lg font-semibold shadow"
//         >
//           Back to Home
//         </button>
//       </div>
//     </div>
//   );
// };

// export default OrderConfirmation;
import React from "react";
import { useNavigate } from "react-router-dom";

const OrderConfirmation = () => {
  const navigate = useNavigate();

  return (
    <div>
      {/* Success banner below navbar */}
      <div
        className="bg-green-100 border-b-2 border-green-500 text-green-800 text-center py-4 text-xl font-semibold shadow"
        data-aos="fade-down"
      >
        🎉 Your order is placed successfully!
      </div>

      <div
        className="flex flex-col items-center justify-center min-h-[50vh] py-16 px-6"
        data-aos="zoom-in"
        data-aos-delay="200"
      >
        <h2 className="text-2xl font-bold text-green-600 mb-4">
          Thank you for your purchase!
        </h2>
        <p className="text-gray-700 mb-6 text-lg">
          Your order has been placed successfully.
        </p>
        <button
          onClick={() => navigate("/buyerdashboard")}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded text-lg font-semibold shadow"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmation;
