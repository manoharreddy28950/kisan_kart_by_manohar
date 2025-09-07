// // import React, { useState, useEffect } from "react";
// // import {
// //   FaUser,
// //   FaShoppingCart,
// //   FaBars,
// //   FaTimes,
// //   FaTruck,
// //   FaShieldAlt,
// //   FaClock,
// // } from "react-icons/fa";
// // import { useNavigate } from "react-router-dom";
// // import { useCart } from "../../../context/CartContext";

// // import image1 from "../../../assets/slide1.jpg";
// // import image2 from "../../../assets/slide2.jpg";
// // import image3 from "../../../assets/slide3.jpg";

// // const backgroundImages = [image1, image2, image3];
// // const quotes = [
// //   "Healthy food, healthy life!",
// //   "Support local farmers, eat fresh.",
// //   "Fresh from the soil to your soul.",
// // ];

// // const Buyerhomepage = () => {
// //   const { cartItems } = useCart();
// // const [showCart, setShowCart] = useState(false);

// //   const [isOpen, setIsOpen] = useState(false);
// //   const [showUserMenu, setShowUserMenu] = useState(false);
// //   const [bgIndex, setBgIndex] = useState(0);
// //   const navigate = useNavigate();

// //   const user = JSON.parse(localStorage.getItem("loggedInUser"));
// //   const username = user?.name || "User";

// //   useEffect(() => {
// //     const interval = setInterval(() => {
// //       setBgIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
// //     }, 4000);
// //     return () => clearInterval(interval);
// //   }, []);

// //   const handleLogout = () => {
// //     localStorage.removeItem("loggedInUser");
// //     setShowUserMenu(false);
// //     navigate("/login");
// //   };

// //   return (
// //     <div className="font-sans">
// //       {/* Navbar */}
// // <nav className="sticky top-0 z-50 bg-white shadow-md flex justify-between items-center p-4">
// //         <div className="flex items-center space-x-2">
// //           <h1 className="text-2xl font-bold text-green-600">Kisan Kart</h1>
// //           <span className="text-sm text-gray-500 mt-1 hidden sm:inline">
// //             Farm to Table
// //           </span>
// //         </div>

// //         {/* Desktop Navigation */}
// //         <div className="hidden md:flex items-center space-x-6">
// //           <a href="#" className="hover:text-green-600">Home</a>
// //           <a href="#" className="hover:text-green-600">Products</a>
// //           <a href="#" className="hover:text-green-600">About</a>
// //           <a href="#" className="hover:text-green-600">Contact</a>
// //           <input
// //             type="text"
// //             placeholder="🔍 carrot"
// //             className="border rounded-full px-4 py-1 outline-none"
// //           />
// //           <FaShoppingCart className="text-xl cursor-pointer" />

// //           {/* User Profile Dropdown */}
// //           <div className="relative">
// //             <FaUser
// //               className="text-xl cursor-pointer"
// //               onClick={() => setShowUserMenu(!showUserMenu)}
// //             />
// //             {showUserMenu && (
// //               <div className="absolute right-0 mt-2 w-40 bg-white shadow-md rounded-md z-30 text-sm">
// //                 <div className="px-4 py-2 border-b">👤 {username}</div>
// //                 <button
// //                   onClick={handleLogout}
// //                   className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
// //                 >
// //                   Logout
// //                 </button>
// //               </div>
// //             )}
// //           </div>
// //         </div>

// //         {/* Mobile Hamburger Menu */}
// //         <div className="md:hidden">
// //           <button onClick={() => setIsOpen(!isOpen)}>
// //             {isOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
// //           </button>
// //         </div>

// //         {/* Mobile Dropdown */}
// //         {isOpen && (
// //           <div className="absolute top-16 left-0 w-full bg-white flex flex-col items-center p-4 space-y-4 shadow-md md:hidden z-10">
// //             <a href="#" className="hover:text-green-600">Home</a>
// //             <a href="#" className="hover:text-green-600">Products</a>
// //             <a href="#" className="hover:text-green-600">About</a>
// //             <a href="#" className="hover:text-green-600">Contact</a>
// //             <input
// //               type="text"
// //               placeholder="🔍"
// //               className="border rounded-full px-4 py-1 outline-none w-full"
// //             />
// //             <div className="flex space-x-4">
// //               <FaUser className="text-xl cursor-pointer" />
// //               <FaShoppingCart className="text-xl cursor-pointer" />
// //             </div>
// //           </div>
// //         )}
// //       </nav>

// //       {/* Hero Section */}
// // <section className="relative w-full h-screen flex items-center justify-center text-white overflow-hidden bg-black pt-24">
// //         {/* Background slideshow */}
// //         {backgroundImages.map((img, index) => (
// //           <div
// //             key={index}
// //             className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
// //               index === bgIndex ? "opacity-100 z-0" : "opacity-0"
// //             }`}
// //             style={{
// //               backgroundImage: `url(${img})`,
// //               backgroundSize: "cover",
// //               backgroundPosition: "center",
// //               backgroundRepeat: "no-repeat",
// //             }}
// //           />
// //         ))}

// //         {/* Overlay */}
// //         <div className="absolute inset-0 bg-black/40 z-0" />

// //         {/* Content */}
// //         <div className="relative z-10 text-center max-w-2xl px-6">
// //           <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
// //             Fresh From <span className="text-green-300">Farm</span> Direct To
// //             Your <span className="text-blue-200">Door</span>
// //           </h2>
// //           <p className="mt-4 text-sm sm:text-base md:text-xl text-gray-200">
// //             {quotes[bgIndex]}
// //           </p>
// //           <div className="flex justify-center mt-6 space-x-4 flex-wrap">
// //             <button className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition">
// //               Shop Now
// //             </button>
// //             <button className="border border-white text-white px-6 py-2 rounded-full hover:bg-white hover:text-green-600 transition">
// //               Learn More
// //             </button>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Features Section */}
// //       <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-center p-6 bg-white text-gray-700">
// //         <div>
// //           <FaTruck className="text-green-600 text-3xl mx-auto" />
// //           <h3 className="font-semibold mt-2">Free Delivery</h3>
// //           <p className="text-sm mt-1">
// //             Free delivery on orders above ₹500. Fast and reliable service.
// //           </p>
// //         </div>
// //         <div>
// //           <FaShieldAlt className="text-green-600 text-3xl mx-auto" />
// //           <h3 className="font-semibold mt-2">Quality Assured</h3>
// //           <p className="text-sm mt-1">
// //             100% organic and fresh products directly from verified farmers.
// //           </p>
// //         </div>
// //         <div>
// //           <FaClock className="text-green-600 text-3xl mx-auto" />
// //           <h3 className="font-semibold mt-2">Same Day Delivery</h3>
// //           <p className="text-sm mt-1">
// //             Order before 12 PM and get same-day delivery in select areas.
// //           </p>
// //         </div>
// //       </section>
// //     </div>
// //   );
// // };

// // export default Buyerhomepage;
// // // Buyerhomepage.jsx
// // // import React, { useState, useEffect } from "react";
// // // import {
// // //   FaUser,
// // //   FaShoppingCart,
// // //   FaBars,
// // //   FaTimes,
// // //   FaTruck,
// // //   FaShieldAlt,
// // //   FaClock,
// // // } from "react-icons/fa";
// // // import { useNavigate } from "react-router-dom";
// // // // ✅ CartContext path fixed here:
// // // import { useCart } from "../../../context/CartContext.jsx";

// // // import image1 from "../../../assets/slide1.jpg";
// // // import image2 from "../../../assets/slide2.jpg";
// // // import image3 from "../../../assets/slide3.jpg";


// // // const backgroundImages = [image1, image2, image3];
// // // const quotes = [
// // //   "Healthy food, healthy life!",
// // //   "Support local farmers, eat fresh.",
// // //   "Fresh from the soil to your soul.",
// // // ];

// // // const Buyerhomepage = ({ setShowCart }) => {
// // //   const [isOpen, setIsOpen] = useState(false);
// // //   const [showUserMenu, setShowUserMenu] = useState(false);
// // //   const [bgIndex, setBgIndex] = useState(0);
// // //   const navigate = useNavigate();

// // //   const user = JSON.parse(localStorage.getItem("loggedInUser"));
// // //   const username = user?.name || "User";

// // //   useEffect(() => {
// // //     const interval = setInterval(() => {
// // //       setBgIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
// // //     }, 4000);
// // //     return () => clearInterval(interval);
// // //   }, []);

// // //   const handleLogout = () => {
// // //     localStorage.removeItem("loggedInUser");
// // //     setShowUserMenu(false);
// // //     navigate("/login");
// // //   };

// // //   return (
// // //     <div className="font-sans">
// // //       {/* Navbar */}
// // //       <nav className="sticky top-0 z-50 bg-white shadow-md flex justify-between items-center p-4">
// // //         <div className="flex items-center space-x-2">
// // //           <h1 className="text-2xl font-bold text-green-600">Kisan Kart</h1>
// // //           <span className="text-sm text-gray-500 mt-1 hidden sm:inline">
// // //             Farm to Table
// // //           </span>
// // //         </div>

// // //         {/* Desktop Nav */}
// // //         <div className="hidden md:flex items-center space-x-6">
// // //           <a href="#" className="hover:text-green-600">Home</a>
// // //           <a href="#" className="hover:text-green-600">Products</a>
// // //           <a href="#" className="hover:text-green-600">About</a>
// // //           <a href="#" className="hover:text-green-600">Contact</a>
// // //           <input
// // //             type="text"
// // //             placeholder="🔍 carrot"
// // //             className="border rounded-full px-4 py-1 outline-none"
// // //           />

// // //           {/* 🛒 Cart Icon with toggle */}
// // //           <FaShoppingCart
// // //             className="text-xl cursor-pointer"
// // //             onClick={() => setShowCart(prev => !prev)}
// // //           />

// // //           {/* 👤 User Dropdown */}
// // //           <div className="relative">
// // //             <FaUser
// // //               className="text-xl cursor-pointer"
// // //               onClick={() => setShowUserMenu(!showUserMenu)}
// // //             />
// // //             {showUserMenu && (
// // //               <div className="absolute right-0 mt-2 w-40 bg-white shadow-md rounded-md z-30 text-sm">
// // //                 <div className="px-4 py-2 border-b">👤 {username}</div>
// // //                 <button
// // //                   onClick={handleLogout}
// // //                   className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
// // //                 >
// // //                   Logout
// // //                 </button>
// // //               </div>
// // //             )}
// // //           </div>
// // //         </div>
// // //       </nav>

// // //       {/* Rest of Buyerhomepage code (slideshow + features) remains unchanged */}
// // //     </div>
// // //   );
// // // };

// // // export default Buyerhomepage;

// // ✅ Buyerhomepage.jsx
// // Path: src/components/Dashboards/BuyerDashboard/Buyerhomepage.jsx

// // ✅ Buyerhomepage.jsx
// // Path: src/components/Dashboards/BuyerDashboard/Buyerhomepage.jsx
// // import React, { useState, useEffect } from "react";
// // import BuyerNavbar from "./BuyerNavbar";
// // import image1 from "../../../assets/slide1.jpg";
// // import image2 from "../../../assets/slide2.jpg";
// // import image3 from "../../../assets/slide3.jpg";

// // const backgroundImages = [image1, image2, image3];
// // const quotes = [
// //   "Healthy food, healthy life!",
// //   "Support local farmers, eat fresh.",
// //   "Fresh from the soil to your soul.",
// // ];

// // const Buyerhomepage = ({ setShowCart }) => {
// //   const [bgIndex, setBgIndex] = useState(0);

// //   useEffect(() => {
// //     const interval = setInterval(() => {
// //       setBgIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
// //     }, 4000);
// //     return () => clearInterval(interval);
// //   }, []);

// //   return (
// //     <div className="font-sans">
// //       <BuyerNavbar setShowCart={setShowCart} />

// //       {/* Hero Section */}
// //       <section className="relative w-full h-screen flex items-center justify-center text-white overflow-hidden bg-black pt-24">
// //         {backgroundImages.map((img, index) => (
// //           <div
// //             key={index}
// //             className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
// //               index === bgIndex ? "opacity-100 z-0" : "opacity-0"
// //             }`}
// //             style={{
// //               backgroundImage: `url(${img})`,
// //               backgroundSize: "cover",
// //               backgroundPosition: "center",
// //               backgroundRepeat: "no-repeat",
// //             }}
// //           />
// //         ))}

// //         <div className="absolute inset-0 bg-black/40 z-0" />

// //         <div className="relative z-10 text-center max-w-2xl px-6">
// //           <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
// //             Fresh From <span className="text-green-300">Farm</span> Direct To
// //             Your <span className="text-blue-200">Door</span>
// //           </h2>
// //           <p className="mt-4 text-sm sm:text-base md:text-xl text-gray-200">
// //             {quotes[bgIndex]}
// //           </p>
// //           <div className="flex justify-center mt-6 space-x-4 flex-wrap">
// //             <button className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition">
// //               Shop Now
// //             </button>
// //             <button className="border border-white text-white px-6 py-2 rounded-full hover:bg-white hover:text-green-600 transition">
// //               Learn More
// //             </button>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Features Section */}
// //       <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-center p-6 bg-white text-gray-700">
// //         <div>
// //           <i className="text-green-600 text-3xl fa fa-truck mx-auto"></i>
// //           <h3 className="font-semibold mt-2">Free Delivery</h3>
// //           <p className="text-sm mt-1">Free delivery on orders above ₹500.</p>
// //         </div>
// //         <div>
// //           <i className="text-green-600 text-3xl fa fa-shield mx-auto"></i>
// //           <h3 className="font-semibold mt-2">Quality Assured</h3>
// //           <p className="text-sm mt-1">100% organic and fresh products.</p>
// //         </div>
// //         <div>
// //           <i className="text-green-600 text-3xl fa fa-clock mx-auto"></i>
// //           <h3 className="font-semibold mt-2">Same Day Delivery</h3>
// //           <p className="text-sm mt-1">Order before 12 PM for same-day delivery.</p>
// //         </div>
// //       </section>
// //     </div>
// //   );
// // };

// // export default Buyerhomepage;// ✅ Buyerhomepage.jsx
// // Path: src/components/Dashboards/BuyerDashboard/Buyerhomepage.jsx
// // import React, { useState, useEffect } from "react";
// // import BuyerNavbar from "./BuyerNavbar";
// // import image1 from "../../../assets/slide1.jpg";
// // import image2 from "../../../assets/slide2.jpg";
// // import image3 from "../../../assets/slide3.jpg";
// // import Cart from "./Cart";

// // const backgroundImages = [image1, image2, image3];
// // const quotes = [
// //   "Healthy food, healthy life!",
// //   "Support local farmers, eat fresh.",
// //   "Fresh from the soil to your soul.",
// // ];

// // const Buyerhomepage = () => {
// //   const [bgIndex, setBgIndex] = useState(0);
// //   const [showCart, setShowCart] = useState(false);

// //   useEffect(() => {
// //     const interval = setInterval(() => {
// //       setBgIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
// //     }, 4000);
// //     return () => clearInterval(interval);
// //   }, []);

// //   const toggleCart = () => setShowCart((prev) => !prev);

// //   return (
// //     <div className="font-sans relative">
// //       {/* <BuyerNavbar toggleCart={toggleCart} isCartOpen={showCart} /> */}

// //       {showCart && (
// //         <div className="absolute right-0 top-[70px] bg-white shadow-lg z-40 w-full md:w-80 h-[calc(100vh-70px)] overflow-y-auto">
// //           <Cart />
// //         </div>
// //       )}

// // <section className="relative w-full h-screen flex items-center justify-center text-white overflow-hidden bg-black pt-0">
// //         {backgroundImages.map((img, index) => (
// //           <div
// //             key={index}
// //             className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
// //               index === bgIndex ? "opacity-100 z-0" : "opacity-0"
// //             }`}
// //             style={{
// //               backgroundImage: `url(${img})`,
// //               backgroundSize: "cover",
// //               backgroundPosition: "center",
// //               backgroundRepeat: "no-repeat",
// //             }}
// //           />
// //         ))}

// //         <div className="absolute inset-0 bg-black/40 z-0" />

// //         <div className="relative z-10 text-center max-w-2xl px-6">
// //           <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
// //             Fresh From <span className="text-green-300">Farm</span> Direct To
// //             Your <span className="text-blue-200">Door</span>
// //           </h2>
// //           <p className="mt-4 text-sm sm:text-base md:text-xl text-gray-200">
// //             {quotes[bgIndex]}
// //           </p>
// //           <div className="flex justify-center mt-6 space-x-4 flex-wrap">
// //             <button className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition">
// //               Shop Now
// //             </button>
// //             <button className="border border-white text-white px-6 py-2 rounded-full hover:bg-white hover:text-green-600 transition">
// //               Learn More
// //             </button>
// //           </div>
// //         </div>
// //       </section>

// //       <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-center p-6 bg-white text-gray-700">
// //         <div>
// //           <i className="text-green-600 text-3xl fa fa-truck mx-auto"></i>
// //           <h3 className="font-semibold mt-2">Free Delivery</h3>
// //           <p className="text-sm mt-1">Free delivery on orders above ₹500.</p>
// //         </div>
// //         <div>
// //           <i className="text-green-600 text-3xl fa fa-shield mx-auto"></i>
// //           <h3 className="font-semibold mt-2">Quality Assured</h3>
// //           <p className="text-sm mt-1">100% organic and fresh products.</p>
// //         </div>
// //         <div>
// //           <i className="text-green-600 text-3xl fa fa-clock mx-auto"></i>
// //           <h3 className="font-semibold mt-2">Same Day Delivery</h3>
// //           <p className="text-sm mt-1">Order before 12 PM for same-day delivery.</p>
// //         </div>
// //       </section>
// //     </div>
// //   );
// // };

// // export default Buyerhomepage;
// // BuyerHomeSection.jsx
// import React, { useState, useEffect } from "react";
// import image1 from "../../../assets/slide1.jpg";
// import image2 from "../../../assets/slide2.jpg";
// import image3 from "../../../assets/slide3.jpg";
// import ProductList from "./ProductList"; // your featured products component
// import Sampleproducts from "./Sampleproducts";

// const backgroundImages = [image1, image2, image3];
// const quotes = [
//   "Healthy food, healthy life!",
//   "Support local farmers, eat fresh.",
//   "Fresh from the soil to your soul.",
// ];

// const Buyerhomepage = () => {
//   const [bgIndex, setBgIndex] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setBgIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="font-sans">
//       {/* Hero Section */}
//       <section className="relative w-full h-screen flex items-center justify-center text-white overflow-hidden bg-black pt-0">
//         {backgroundImages.map((img, index) => (
//           <div
//             key={index}
//             className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
//               index === bgIndex ? "opacity-100 z-0" : "opacity-0"
//             }`}
//             style={{
//               backgroundImage: `url(${img})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//               backgroundRepeat: "no-repeat",
//             }}
//           />
//         ))}
//         <div className="absolute inset-0 bg-black/40 z-0" />
//         <div className="relative z-10 text-center max-w-2xl px-6">
//           <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
//             Fresh From <span className="text-green-300">Farm</span> Direct To
//             Your <span className="text-blue-200">Door</span>
//           </h2>
//           <p className="mt-4 text-sm sm:text-base md:text-xl text-gray-200">
//             {quotes[bgIndex]}
//           </p>
//           <div className="flex justify-center mt-6 space-x-4 flex-wrap">
//             <button className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition">
//               Shop Now
//             </button>
//             <button className="border border-white text-white px-6 py-2 rounded-full hover:bg-white hover:text-green-600 transition">
//               Learn More
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Features */}
//       <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-center p-6 bg-white text-gray-700">
//         <div>
//           <i className="text-green-600 text-3xl fa fa-truck mx-auto"></i>
//           <h3 className="font-semibold mt-2">Free Delivery</h3>
//           <p className="text-sm mt-1">Free delivery on orders above ₹500.</p>
//         </div>
//         <div>
//           <i className="text-green-600 text-3xl fa fa-shield mx-auto"></i>
//           <h3 className="font-semibold mt-2">Quality Assured</h3>
//           <p className="text-sm mt-1">100% organic and fresh products.</p>
//         </div>
//         <div>
//           <i className="text-green-600 text-3xl fa fa-clock mx-auto"></i>
//           <h3 className="font-semibold mt-2">Same Day Delivery</h3>
//           <p className="text-sm mt-1">Order before 12 PM for same-day delivery.</p>
//         </div>
//       </section>

//       {/* Featured Products */}
//       <Sampleproducts/>
//     </div>
//   );
// };

// export default Buyerhomepage;
// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom"; // 🔁 import this
// import image1 from "../../../assets/slide1.jpg";
// import image2 from "../../../assets/slide2.jpg";
// import image3 from "../../../assets/slide3.jpg";
// import Sampleproducts from "./Sampleproducts";

// const backgroundImages = [image1, image2, image3];
// const quotes = [
//   "Healthy food, healthy life!",
//   "Support local farmers, eat fresh.",
//   "Fresh from the soil to your soul.",
// ];

// const Buyerhomepage = () => {
//   const [bgIndex, setBgIndex] = useState(0);
//   const navigate = useNavigate(); // 🔁 navigation function

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setBgIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="font-sans">
//       {/* Hero Section */}
//       <section className="relative w-full h-screen flex items-center justify-center text-white overflow-hidden bg-black pt-0">
//         {backgroundImages.map((img, index) => (
//           <div
//             key={index}
//             className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
//               index === bgIndex ? "opacity-100 z-0" : "opacity-0"
//             }`}
//             style={{
//               backgroundImage: `url(${img})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//               backgroundRepeat: "no-repeat",
//             }}
//           />
//         ))}
//         <div className="absolute inset-0 bg-black/40 z-0" />
//         <div className="relative z-10 text-center max-w-2xl px-6">
//           <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
//             Fresh From <span className="text-green-300">Farm</span> Direct To
//             Your <span className="text-blue-200">Door</span>
//           </h2>
//           <p className="mt-4 text-sm sm:text-base md:text-xl text-gray-200">
//             {quotes[bgIndex]}
//           </p>
//           <div className="flex justify-center mt-6 space-x-4 flex-wrap">
//             <button
//               className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition"
//               onClick={() => navigate("/buyerdashboard/products")}
//             >
//               Shop Now
//             </button>
//             <button className="border border-white text-white px-6 py-2 rounded-full hover:bg-white hover:text-green-600 transition">
//               Learn More
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-center p-6 bg-white text-gray-700">
//         <div>
//           <i className="text-green-600 text-3xl fa fa-truck mx-auto"></i>
//           <h3 className="font-semibold mt-2">Free Delivery</h3>
//           <p className="text-sm mt-1">Free delivery on orders above ₹500.</p>
//         </div>
//         <div>
//           <i className="text-green-600 text-3xl fa fa-shield mx-auto"></i>
//           <h3 className="font-semibold mt-2">Quality Assured</h3>
//           <p className="text-sm mt-1">100% organic and fresh products.</p>
//         </div>
//         <div>
//           <i className="text-green-600 text-3xl fa fa-clock mx-auto"></i>
//           <h3 className="font-semibold mt-2">Same Day Delivery</h3>
//           <p className="text-sm mt-1">Order before 12 PM for same-day delivery.</p>
//         </div>
//       </section>

//       {/* Featured Products */}
//       <Sampleproducts />
//     </div>
//   );
// };

// export default Buyerhomepage;
// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { FaTruck, FaShieldAlt, FaClock, FaTags } from "react-icons/fa";

// import image1 from "../../../assets/slide1.jpg";
// import image2 from "../../../assets/slide2.jpg";
// import image3 from "../../../assets/slide3.jpg";

// import Sampleproducts from "./Sampleproducts";
// import ProductList from "./ProductList";

// const backgroundImages = [image1, image2, image3];
// const quotes = [
//   "Healthy food, healthy life!",
//   "Support local farmers, eat fresh.",
//   "Fresh from the soil to your soul.",
// ];

// const features = [
//   {
//     title: "Free Delivery",
//     desc: "Free delivery on orders above ₹500.",
//     icon: <FaTruck className="text-green-600 text-4xl mx-auto" />,
//   },
//   {
//     title: "Quality Assured",
//     desc: "100% organic and fresh products.",
//     icon: <FaShieldAlt className="text-green-600 text-4xl mx-auto" />,
//   },
//   {
//     title: "Same Day Delivery",
//     desc: "Order before 12 PM for same-day delivery.",
//     icon: <FaClock className="text-green-600 text-4xl mx-auto" />,
//   },
//   {
//     title: "Fair Pricing",
//     desc: "Best prices for both farmers and customers.",
//     icon: <FaTags className="text-green-600 text-4xl mx-auto" />,
//   },
// ];

// const Buyerhomepage = () => {
//   const [bgIndex, setBgIndex] = useState(0);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setBgIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="font-sans -mt-4">
//       {/* Hero Section */}
//       <section className="relative w-full h-screen flex items-center justify-center text-white overflow-hidden bg-black pt-0">
//         {backgroundImages.map((img, index) => (
//           <div
//             key={index}
//             className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
//               index === bgIndex ? "opacity-100 z-0" : "opacity-0"
//             }`}
//             style={{
//               backgroundImage: `url(${img})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//               backgroundRepeat: "no-repeat",
//             }}
//           />
//         ))}
//         <div className="absolute inset-0 bg-black/40 z-0" />
//         <div className="relative z-10 text-center max-w-2xl px-6">
//           <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
//             Fresh From <span className="text-green-300">Farm</span> Direct To
//             Your <span className="text-blue-200">Door</span>
//           </h2>
//           <p className="mt-4 text-sm sm:text-base md:text-xl text-gray-200">
//             {quotes[bgIndex]}
//           </p>
//           <div className="flex justify-center mt-6 space-x-4 flex-wrap">
//             <button
//               className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition"
//               onClick={() => navigate("/buyerdashboard/products")}
//             >
//               Shop Now
//             </button>
//             <button className="border border-white text-white px-6 py-2 rounded-full hover:bg-white hover:text-green-600 transition">
//               Learn More
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="bg-white py-12 px-4 sm:px-6 lg:px-16">
//         <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 text-gray-800">
//           Why Choose Kisan Kart?
//         </h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
//           {features.map((feature, index) => (
//             <div
//               key={index}
//               className="bg-white border border-gray-200 shadow-md rounded-xl p-6 text-center hover:shadow-lg transition"
//             >
//               <div className="mb-4">{feature.icon}</div>
//               <h3 className="text-lg font-semibold text-green-700">{feature.title}</h3>
//               <p className="text-sm text-gray-600 mt-2">{feature.desc}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Sample Products Section */}
//       <Sampleproducts />
//       <ProductList />
      
//     </div>
//   );
// };

// export default Buyerhomepage;
// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { FaTruck, FaShieldAlt, FaClock, FaTags } from "react-icons/fa";

// import image1 from "../../../assets/slide1.jpg";
// import image2 from "../../../assets/slide2.jpg";
// import image3 from "../../../assets/slide3.jpg";

// import Sampleproducts from "./Sampleproducts";
// import ProductList from "./ProductList";
// import Howitworks from "./Howitworls";
// import Footer from "../../Homepage/Footer";

// const backgroundImages = [image1, image2, image3];
// const quotes = [
//   "Healthy food, healthy life!",
//   "Support local farmers, eat fresh.",
//   "Fresh from the soil to your soul.",
// ];

// const features = [
//   {
//     title: "Free Delivery",
//     desc: "Free delivery on orders above ₹500.",
//     icon: <FaTruck className="text-green-600 text-4xl mx-auto" />,
//   },
//   {
//     title: "Quality Assured",
//     desc: "100% organic and fresh products.",
//     icon: <FaShieldAlt className="text-green-600 text-4xl mx-auto" />,
//   },
//   {
//     title: "Same Day Delivery",
//     desc: "Order before 12 PM for same-day delivery.",
//     icon: <FaClock className="text-green-600 text-4xl mx-auto" />,
//   },
//   {
//     title: "Fair Pricing",
//     desc: "Best prices for both farmers and customers.",
//     icon: <FaTags className="text-green-600 text-4xl mx-auto" />,
//   },
// ];

// const Buyerhomepage = () => {
//   const [bgIndex, setBgIndex] = useState(0);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setBgIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="font-sans -mt-4">
//       {/* Hero Section */}
//       <section className="relative w-full h-screen flex items-center justify-center text-white overflow-hidden bg-black pt-0">
//         {backgroundImages.map((img, index) => (
//           <div
//             key={index}
//             className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
//               index === bgIndex ? "opacity-100 z-0" : "opacity-0"
//             }`}
//             style={{
//               backgroundImage: `url(${img})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//               backgroundRepeat: "no-repeat",
//             }}
//           />
//         ))}
//         <div className="absolute inset-0 bg-black/40 z-0" />
//         <div className="relative z-10 text-center max-w-2xl px-6">
//           <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
//             Fresh From <span className="text-green-300">Farm</span> Direct To
//             Your <span className="text-blue-200">Door</span>
//           </h2>
//           <p className="mt-4 text-sm sm:text-base md:text-xl text-gray-200">
//             {quotes[bgIndex]}
//           </p>
//           <div className="flex justify-center mt-6 space-x-4 flex-wrap">
//             <button
//               className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition"
//               onClick={() => navigate("/buyerdashboard/products")}
//             >
//               Shop Now
//             </button>
//             <button className="border border-white text-white px-6 py-2 rounded-full hover:bg-white hover:text-green-600 transition">
//               Learn More
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="bg-white py-12 px-4 sm:px-6 lg:px-16">
//         <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 text-gray-800">
//           Why Choose Kisan Kart?
//         </h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
//           {features.map((feature, index) => (
//             <div
//               key={index}
//               className="bg-white border border-gray-200 shadow-md rounded-xl p-6 text-center hover:shadow-lg transition"
//             >
//               <div className="mb-4">{feature.icon}</div>
//               <h3 className="text-lg font-semibold text-green-700">
//                 {feature.title}
//               </h3>
//               <p className="text-sm text-gray-600 mt-2">{feature.desc}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Sample Products Section */}
//       <Sampleproducts />
   

//       {/* View All Products Button */}
//       <div className="text-center my-12">
//         <button
//           onClick={() => navigate("/buyerdashboard/products")}
//           className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded-full shadow-lg text-lg flex items-center justify-center mx-auto transition"
//         >
//           View All Products <span className="ml-2 text-xl">→</span>
//         </button>
//       </div>
//       <Howitworks />
//       <Footer />
//     </div>
//   );
// };

// export default Buyerhomepage;
// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { FaTruck, FaShieldAlt, FaClock, FaTags } from "react-icons/fa";

// import image1 from "../../../assets/slide1.jpg";
// import image2 from "../../../assets/slide2.jpg";
// import image3 from "../../../assets/slide3.jpg";

// import Sampleproducts from "./Sampleproducts";
// import ProductList from "./ProductList";
// import Howitworks from "./Howitworls";
// import Footer from "../../Homepage/Footer";

// const backgroundImages = [image1, image2, image3];
// const quotes = [
//   "Healthy food, healthy life!",
//   "Support local farmers, eat fresh.",
//   "Fresh from the soil to your soul.",
// ];

// const features = [
//   {
//     title: "Free Delivery",
//     desc: "Free delivery on orders above ₹500.",
//     icon: <FaTruck className="text-green-600 text-4xl mx-auto" />,
//   },
//   {
//     title: "Quality Assured",
//     desc: "100% organic and fresh products.",
//     icon: <FaShieldAlt className="text-green-600 text-4xl mx-auto" />,
//   },
//   {
//     title: "Same Day Delivery",
//     desc: "Order before 12 PM for same-day delivery.",
//     icon: <FaClock className="text-green-600 text-4xl mx-auto" />,
//   },
//   {
//     title: "Fair Pricing",
//     desc: "Best prices for both farmers and customers.",
//     icon: <FaTags className="text-green-600 text-4xl mx-auto" />,
//   },
// ];

// const Buyerhomepage = () => {
//   const [bgIndex, setBgIndex] = useState(0);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setBgIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="font-sans -mt-4">
//       {/* Hero Section */}
//       <section className="relative w-full h-screen flex items-center justify-center text-white overflow-hidden bg-black pt-0">
//         {backgroundImages.map((img, index) => (
//           <div
//             key={index}
//             className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
//               index === bgIndex ? "opacity-100 z-0" : "opacity-0"
//             }`}
//             style={{
//               backgroundImage: `url(${img})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//               backgroundRepeat: "no-repeat",
//             }}
//           />
//         ))}
//         <div className="absolute inset-0 bg-black/40 z-0" />
//         <div className="relative z-10 text-center max-w-2xl px-6">
//           <h2
//             className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight"
//             data-aos="fade-down"
//           >
//             Fresh From <span className="text-green-300">Farm</span> Direct To
//             Your <span className="text-blue-200">Door</span>
//           </h2>
//           <p
//             className="mt-4 text-sm sm:text-base md:text-xl text-gray-200"
//             data-aos="fade-up"
//             data-aos-delay="200"
//           >
//             {quotes[bgIndex]}
//           </p>
//           <div
//             className="flex justify-center mt-6 space-x-4 flex-wrap"
//             data-aos="zoom-in"
//             data-aos-delay="400"
//           >
//             <button
//               className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition"
//               onClick={() => navigate("/buyerdashboard/products")}
//             >
//               Shop Now
//             </button>
//             <button className="border border-white text-white px-6 py-2 rounded-full hover:bg-white hover:text-green-600 transition">
//               Learn More
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section
//         className="bg-white py-12 px-4 sm:px-6 lg:px-16"
//         data-aos="fade-up"
//       >
//         <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 text-gray-800">
//           Why Choose Kisan Kart?
//         </h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
//           {features.map((feature, index) => (
//             <div
//               key={index}
//               className="bg-white border border-gray-200 shadow-md rounded-xl p-6 text-center hover:shadow-lg transition"
//               data-aos="zoom-in"
//               data-aos-delay={index * 100}
//             >
//               <div className="mb-4">{feature.icon}</div>
//               <h3 className="text-lg font-semibold text-green-700">
//                 {feature.title}
//               </h3>
//               <p className="text-sm text-gray-600 mt-2">{feature.desc}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Sample Products Section */}
//       <div data-aos="fade-up">
//         <Sampleproducts />
//       </div>

//       {/* View All Products Button */}
//       <div className="text-center my-12" data-aos="zoom-in-up">
//         <button
//           onClick={() => navigate("/buyerdashboard/products")}
//           className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded-full shadow-lg text-lg flex items-center justify-center mx-auto transition"
//         >
//           View All Products <span className="ml-2 text-xl">→</span>
//         </button>
//       </div>

//       {/* How It Works Section */}
//       <div data-aos="fade-up">
//         <Howitworks />
//       </div>

//       {/* Footer */}
//       <Footer />
//     </div>
//   );
// };

// export default Buyerhomepage;
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaTruck, FaShieldAlt, FaClock, FaTags } from "react-icons/fa";

import image1 from "../../../assets/slide1.jpg";
import image2 from "../../../assets/slide2.jpg";
import image3 from "../../../assets/slide3.jpg";

import Sampleproducts from "./Sampleproducts";
import ProductList from "./ProductList";
import Howitworks from "./Howitworls";
import Footer from "../../Homepage/Footer";

const backgroundImages = [image1, image2, image3];
const quotes = [
  "Healthy food, healthy life!",
  "Support local farmers, eat fresh.",
  "Fresh from the soil to your soul.",
];

const features = [
  {
    title: "Free Delivery",
    desc: "Free delivery on orders above ₹500.",
    icon: <FaTruck className="text-green-600 text-4xl mx-auto" />,
  },
  {
    title: "Quality Assured",
    desc: "100% organic and fresh products.",
    icon: <FaShieldAlt className="text-green-600 text-4xl mx-auto" />,
  },
  {
    title: "Same Day Delivery",
    desc: "Order before 12 PM for same-day delivery.",
    icon: <FaClock className="text-green-600 text-4xl mx-auto" />,
  },
  {
    title: "Fair Pricing",
    desc: "Best prices for both farmers and customers.",
    icon: <FaTags className="text-green-600 text-4xl mx-auto" />,
  },
];

const Buyerhomepage = () => {
  const [bgIndex, setBgIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="font-sans -mt-4">
      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center text-white overflow-hidden bg-black pt-0">
        {backgroundImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              index === bgIndex ? "opacity-100 z-0" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url(${img})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          />
        ))}
        <div className="absolute inset-0 bg-black/40 z-0" />
        <div className="relative z-10 text-center max-w-2xl px-6">
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight"
            data-aos="fade-down"
            data-aos-duration="1000"
          >
            Fresh From <span className="text-green-300">Farm</span> Direct To
            Your <span className="text-blue-200">Door</span>
          </h2>
          <p
            className="mt-4 text-sm sm:text-base md:text-xl text-gray-200"
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="1000"
          >
            {quotes[bgIndex]}
          </p>
          <div
            className="flex justify-center mt-6 space-x-4 flex-wrap"
            data-aos="zoom-in"
            data-aos-delay="400"
            data-aos-duration="1000"
          >
            <button
              className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition"
              onClick={() => navigate("/buyerdashboard/products")}
            >
              Shop Now
            </button>
            <button className="border border-white text-white px-6 py-2 rounded-full hover:bg-white hover:text-green-600 transition">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        className="bg-white py-12 px-4 sm:px-6 lg:px-16"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-offset="200"
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 text-gray-800">
          Why Choose Kisan Kart?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 shadow-md rounded-xl p-6 text-center hover:shadow-lg transition"
              data-aos="zoom-in"
              data-aos-delay={index * 100}
              data-aos-duration="900"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-green-700">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 mt-2">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sample Products Section */}
      <div data-aos="fade-up" data-aos-duration="1000" data-aos-offset="200">
        <Sampleproducts />
      </div>

      {/* View All Products Button */}
      <div
        className="text-center my-12"
        data-aos="zoom-in-up"
        data-aos-duration="1000"
        data-aos-offset="200"
      >
        <button
          onClick={() => navigate("/buyerdashboard/products")}
          className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded-full shadow-lg text-lg flex items-center justify-center mx-auto transition"
        >
          View All Products <span className="ml-2 text-xl">→</span>
        </button>
      </div>

      {/* How It Works Section */}
      <div data-aos="fade-up" data-aos-duration="1000" data-aos-offset="200">
        <Howitworks />
      </div>

      {/* Footer */}
      <div data-aos="fade-up" data-aos-duration="1000" data-aos-offset="100">
        <Footer />
      </div>
    </div>
  );
};

export default Buyerhomepage;
