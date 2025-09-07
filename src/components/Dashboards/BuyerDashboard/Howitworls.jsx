// import React from "react";
// import {
//   FaSearch,
//   FaShoppingCart,
//   FaTruck,
//   FaStar,
// } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";


// const steps = [
//   {
//     icon: <FaSearch size={30} className="text-green-500" />,
//     title: "Browse & Search",
//     desc: "Explore our wide range of fresh produce from verified local farmers.",
//     step: "01",
//   },
//   {
//     icon: <FaShoppingCart size={30} className="text-green-500" />,
//     title: "Select & Order",
//     desc: "Choose your favorite items and place your order with just a few clicks.",
//     step: "02",
//   },
//   {
//     icon: <FaTruck size={30} className="text-green-500" />,
//     title: "Fast Delivery",
//     desc: "Get your fresh produce delivered directly to your doorstep within 24 hours.",
//     step: "03",
//   },
//   {
//     icon: <FaStar size={30} className="text-green-500" />,
//     title: "Enjoy & Review",
//     desc: "Enjoy farm-fresh quality and help others by sharing your experience.",
//     step: "04",
//   },
// ];

// const HowItWorks = () => {
//     const navigate = useNavigate();
//   return (
//     <div className="bg-green-50 py-10 px-4 md:px-16 text-center">
//       <h2 className="text-3xl md:text-4xl font-semibold mb-2">How KisanKart Works</h2>
//       <p className="text-gray-600 mb-10">
//         Simple steps to get fresh produce from farm to your table
//       </p>

//       {/* Steps */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10">
//         {steps.map((item, index) => (
//           <div
//             key={index}
//             className="bg-white shadow-md rounded-xl p-6 text-center relative"
//           >
//             <div className="flex justify-center mb-4">{item.icon}</div>
//             <h3 className="text-lg font-semibold">{item.title}</h3>
//             <p className="text-sm text-gray-600 mt-2">{item.desc}</p>
//             <div className="absolute top-2 right-4 text-sm font-bold text-green-500 bg-green-100 px-2 py-0.5 rounded-full">
//               {item.step}
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Call to Action */}
//       <div className="bg-green-100 p-6 rounded-lg mb-10">
//         <h3 className="text-xl font-semibold mb-2">
//           Ready to experience farm-fresh quality?
//         </h3>
//         <p className="text-gray-600 mb-4">
//           Join thousands of satisfied customers who choose KisanKart for their daily fresh produce needs
//         </p>
//         <div className="flex flex-col sm:flex-row gap-4 justify-center">
//           <button 
//           onClick={() => navigate("/buyerdashboard/products")}
//           className="bg-orange-500 hover:bg-orange-700 text-white px-6 py-2 rounded">
//             Start Shopping Now
//           </button>
//           <button className="border border-green-600 text-green-700 px-6 py-2 rounded hover:bg-green-200">
//             For Farmers - Join Us
//           </button>
//         </div>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-white bg-green-600 py-8 rounded-lg">
//         <div>
//           <h4 className="text-xl font-bold">500+</h4>
//           <p className="text-sm">Active Farmers</p>
//         </div>
//         <div>
//           <h4 className="text-xl font-bold">10,000+</h4>
//           <p className="text-sm">Happy Customers</p>
//         </div>
//         <div>
//           <h4 className="text-xl font-bold">50+</h4>
//           <p className="text-sm">Cities Covered</p>
//         </div>
//         <div>
//           <h4 className="text-xl font-bold">24/7</h4>
//           <p className="text-sm">Fresh Delivery</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HowItWorks;
import React from "react";
import {
  FaSearch,
  FaShoppingCart,
  FaTruck,
  FaStar,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const steps = [
  {
    icon: <FaSearch size={30} className="text-green-500" />,
    title: "Browse & Search",
    desc: "Explore our wide range of fresh produce from verified local farmers.",
    step: "01",
  },
  {
    icon: <FaShoppingCart size={30} className="text-green-500" />,
    title: "Select & Order",
    desc: "Choose your favorite items and place your order with just a few clicks.",
    step: "02",
  },
  {
    icon: <FaTruck size={30} className="text-green-500" />,
    title: "Fast Delivery",
    desc: "Get your fresh produce delivered directly to your doorstep within 24 hours.",
    step: "03",
  },
  {
    icon: <FaStar size={30} className="text-green-500" />,
    title: "Enjoy & Review",
    desc: "Enjoy farm-fresh quality and help others by sharing your experience.",
    step: "04",
  },
];

const HowItWorks = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-green-50 py-10 px-4 md:px-16 text-center">
      {/* Heading */}
      <h2
        className="text-3xl md:text-4xl font-semibold mb-2"
        data-aos="fade-down"
      >
        How KisanKart Works
      </h2>
      <p className="text-gray-600 mb-10" data-aos="fade-up">
        Simple steps to get fresh produce from farm to your table
      </p>

      {/* Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10">
        {steps.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-xl p-6 text-center relative"
            data-aos="zoom-in"
            data-aos-delay={index * 100}
          >
            <div className="flex justify-center mb-4">{item.icon}</div>
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="text-sm text-gray-600 mt-2">{item.desc}</p>
            <div className="absolute top-2 right-4 text-sm font-bold text-green-500 bg-green-100 px-2 py-0.5 rounded-full">
              {item.step}
            </div>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div
        className="bg-green-100 p-6 rounded-lg mb-10"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <h3 className="text-xl font-semibold mb-2">
          Ready to experience farm-fresh quality?
        </h3>
        <p className="text-gray-600 mb-4">
          Join thousands of satisfied customers who choose KisanKart for their daily fresh produce needs
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => navigate("/buyerdashboard/products")}
            className="bg-orange-500 hover:bg-orange-700 text-white px-6 py-2 rounded"
          >
            Start Shopping Now
          </button>
          <button className="border border-green-600 text-green-700 px-6 py-2 rounded hover:bg-green-200">
            For Farmers - Join Us
          </button>
        </div>
      </div>

      {/* Stats */}
      <div
        className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-white bg-green-600 py-8 rounded-lg"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        <div>
          <h4 className="text-xl font-bold">500+</h4>
          <p className="text-sm">Active Farmers</p>
        </div>
        <div>
          <h4 className="text-xl font-bold">10,000+</h4>
          <p className="text-sm">Happy Customers</p>
        </div>
        <div>
          <h4 className="text-xl font-bold">50+</h4>
          <p className="text-sm">Cities Covered</p>
        </div>
        <div>
          <h4 className="text-xl font-bold">24/7</h4>
          <p className="text-sm">Fresh Delivery</p>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;

