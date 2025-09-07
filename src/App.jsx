// // import React from 'react';
// // import { BrowserRouter, Routes, Route } from 'react-router-dom';

// // import Homepage from './components/Homepage/Homepage';
// // import Login from './components/Navbar/Login';
// // import Signup from './components/Navbar/Signup';


// // import FarmerDahboard from './components/Dashboards/FarmerDashboard/FarmerDahboard';
// // import Uploadproduct from './components/Dashboards/FarmerDashboard/Uploadproduct';
// // import Myproduct from './components/Dashboards/FarmerDashboard/Myproduct';




// // import BuyerDashboard from './components/Dashboards/BuyerDashboard/BuyerDashboard';
// // import Buyerhomepage from './components/Dashboards/BuyerDashboard/Buyerhomepage';
// // import ProductList from './components/Dashboards/BuyerDashboard/ProductList';
// // import CheckoutPage from './components/Dashboards/BuyerDashboard/CheckoutPage';
// // import OrderConfirmation from './components/Dashboards/BuyerDashboard/OrderConfirmation';
// // import PastOrders from './components/Dashboards/BuyerDashboard/PastOrders';
// // import Profile from './components/Dashboards/BuyerDashboard/Profile';
// // // Placeholder Contact component

// // const Contact = () => <div>Contact Page</div>;
// // function App() {
// //   return (
// //     <div className="bg-white text-gray-800">
// //       <BrowserRouter>
// //         <Routes>
// //           {/* Public Routes */}
// //           <Route path="/" element={<Homepage />} />
// //           <Route path="/login" element={<Login />} />
// //           <Route path="/signup" element={<Signup />} />


// //            {/* Farmer Dashboard with nested routing */}
// //         <Route path="/farmerdashboard" element={<FarmerDahboard />}>
// //           <Route path="uploadproduct" element={<Uploadproduct />} />
// //           <Route path="myproduct" element={<Myproduct />} />
// //         </Route>


// //          {/* Buyer Dashboard layout with static navbar and nested pages */}
// //         <Route path="/buyerdashboard/*" element={<BuyerDashboard />}>
// //           <Route index element={<Buyerhomepage />} />
// //           <Route path="products" element={<ProductList />} />
// //           <Route path="checkout" element={<CheckoutPage />} />
// //           <Route path="pastorders" element={<PastOrders />} />
// //           <Route path="contact" element={<Contact />} />
// //           <Route path="profile" element={<Profile />} />
// //           {/* Add more buyer pages here */}
// //         </Route>
// //         <Route path="/home" element={<Homepage />} />
  



         
          
// //         </Routes>
// //       </BrowserRouter>
// //     </div>
// //   );
// // }

// // export default App;
// import React from 'react';
// import { Routes, Route } from 'react-router-dom';

// import Homepage from './components/Homepage/Homepage';
// import Login from './components/Navbar/Login';
// import Signup from './components/Navbar/Signup';

// import FarmerDahboard from './components/Dashboards/FarmerDashboard/FarmerDahboard';
// import Uploadproduct from './components/Dashboards/FarmerDashboard/Uploadproduct';
// import Myproduct from './components/Dashboards/FarmerDashboard/Myproduct';

// import BuyerDashboard from './components/Dashboards/BuyerDashboard/BuyerDashboard';
// import Buyerhomepage from './components/Dashboards/BuyerDashboard/Buyerhomepage';
// import ProductList from './components/Dashboards/BuyerDashboard/ProductList';
// import CheckoutPage from './components/Dashboards/BuyerDashboard/CheckoutPage';
// import OrderConfirmation from './components/Dashboards/BuyerDashboard/OrderConfirmation';
// import PastOrders from './components/Dashboards/BuyerDashboard/PastOrders';
// import Profile from './components/Dashboards/BuyerDashboard/Profile';
// // Placeholder Contact component
// const Contact = () => <div>Contact Page</div>;

// function App() {
//   return (
//     <div className="bg-white text-gray-800">
//       <Routes>
//         {/* Public Routes */}
//         <Route path="/" element={<Homepage />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />

//         {/* Farmer Dashboard with nested routing */}
//         <Route path="/farmerdashboard" element={<FarmerDahboard />}>
//           <Route path="uploadproduct" element={<Uploadproduct />} />
//           <Route path="myproduct" element={<Myproduct />} />
//         </Route>

//         {/* Buyer Dashboard layout with static navbar and nested pages */}
//         <Route path="/buyerdashboard/*" element={<BuyerDashboard />}>
//           <Route index element={<Buyerhomepage />} />
//           <Route path="products" element={<ProductList />} />
//           <Route path="checkout" element={<CheckoutPage />} />
//           <Route path="pastorders" element={<PastOrders />} />
//           <Route path="contact" element={<Contact />} />
//           <Route path="profile" element={<Profile />} />
//           {/* Add more buyer pages here */}
//         </Route>
//         <Route path="/home" element={<Homepage />} />
//       </Routes>
//     </div>
//   );
// }

// export default App;
import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';

import Homepage from './components/Homepage/Homepage';
import Login from './components/Navbar/Login';
import Signup from './components/Navbar/Signup';

import FarmerDahboard from './components/Dashboards/FarmerDashboard/FarmerDahboard';
import Uploadproduct from './components/Dashboards/FarmerDashboard/Uploadproduct';
import Myproduct from './components/Dashboards/FarmerDashboard/Myproduct';

import BuyerDashboard from './components/Dashboards/BuyerDashboard/BuyerDashboard';
import Buyerhomepage from './components/Dashboards/BuyerDashboard/Buyerhomepage';
import ProductList from './components/Dashboards/BuyerDashboard/ProductList';
import CheckoutPage from './components/Dashboards/BuyerDashboard/CheckoutPage';
import OrderConfirmation from './components/Dashboards/BuyerDashboard/OrderConfirmation';
import PastOrders from './components/Dashboards/BuyerDashboard/PastOrders';
import Profile from './components/Dashboards/BuyerDashboard/Profile';

// Placeholder Contact component
const Contact = () => <div data-aos="fade-up">Contact Page</div>;

function App() {
  // ✅ Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

  return (
    <div className="bg-white text-gray-800">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Farmer Dashboard with nested routing */}
        <Route path="/farmerdashboard" element={<FarmerDahboard />}>
          <Route path="uploadproduct" element={<Uploadproduct />} />
          <Route path="myproduct" element={<Myproduct />} />
        </Route>

        {/* Buyer Dashboard layout with static navbar and nested pages */}
        <Route path="/buyerdashboard/*" element={<BuyerDashboard />}>
          <Route index element={<Buyerhomepage />} />
          <Route path="products" element={<ProductList />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="pastorders" element={<PastOrders />} />
          <Route path="contact" element={<Contact />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        <Route path="/home" element={<Homepage />} />
      </Routes>
    </div>
  );
}

export default App;


