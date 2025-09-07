// import React from "react";
// import tomatoImg from "../../../assets/vegetables/tomato.avif";
// import spinachImg from "../../../assets/vegetables/spinach.jpg";
// import eggsImg from "../../../assets/diary/eggs.jpg"; // fallback image
// import milkImg from "../../../assets/dairy.jpg"; // fallback image
// import { useNavigate } from "react-router-dom";

// const sampleProducts = [
//   {
//     id: 1,
//     name: "Organic Tomatoes",
//     image: tomatoImg,
//     price: 40,
//     unit: "kg",
//     rating: 4.8,
//   },
//   {
//     id: 2,
//     name: "Fresh Spinach",
//     image: spinachImg,
//     price: 30,
//     unit: "bundle",
//     rating: 4.9,
//   },
//   {
//     id: 3,
//     name: "Farm Eggs",
//     image: eggsImg,
//     price: 80,
//     unit: "dozen",
//     rating: 4.7,
//   },
//   {
//     id: 4,
//     name: "Organic Milk",
//     image: milkImg,
//     price: 60,
//     unit: "liter",
//     rating: 4.8,
//   },
// ];

// const Sampleproducts = () => {
//   const navigate = useNavigate();
//   return (
//     <section className="bg-gradient-to-b from-[#e6fff0] to-[#f8ffff] px-4 py-8">
//       <div className="text-center mb-6">
//         <h2 className="text-3xl font-bold text-gray-800">Featured Products</h2>
//         <p className="text-gray-600 mt-2">
//           Discover our most popular fresh produce, loved by customers nationwide
//         </p>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
//         {sampleProducts.map((product) => (
//           <div
//             key={product.id}
//             className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all"
//           >
//             <img
//               src={product.image}
//               alt={product.name}
//               className="w-full h-48 object-cover"
//             />
//             <div className="p-4">
//               <h3 className="text-lg font-semibold">{product.name}</h3>
//               <p className="text-green-600 font-bold mt-1">
//                 ₹{product.price}/{product.unit}
//               </p>
//               <div className="flex items-center mt-2 space-x-2">
//                 <span className="text-yellow-500 text-sm">⭐ {product.rating}</span>
//               </div>
//               <button className="w-full mt-3 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"  onClick={() => navigate("/buyerdashboard/products")}>
//                 🛒 Add to Cart
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Sampleproducts;
import React from "react";
import tomatoImg from "../../../assets/vegetables/tomato.avif";
import spinachImg from "../../../assets/vegetables/spinach.jpg";
import eggsImg from "../../../assets/diary/eggs.jpg"; // fallback image
import milkImg from "../../../assets/dairy.jpg"; // fallback image
import { useNavigate } from "react-router-dom";

const sampleProducts = [
  {
    id: 1,
    name: "Organic Tomatoes",
    image: tomatoImg,
    price: 40,
    unit: "kg",
    rating: 4.8,
  },
  {
    id: 2,
    name: "Fresh Spinach",
    image: spinachImg,
    price: 30,
    unit: "bundle",
    rating: 4.9,
  },
  {
    id: 3,
    name: "Farm Eggs",
    image: eggsImg,
    price: 80,
    unit: "dozen",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Organic Milk",
    image: milkImg,
    price: 60,
    unit: "liter",
    rating: 4.8,
  },
];

const Sampleproducts = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-gradient-to-b from-[#e6fff0] to-[#f8ffff] px-4 py-8">
      <div className="text-center mb-6" data-aos="fade-down">
        <h2 className="text-3xl font-bold text-gray-800">Featured Products</h2>
        <p className="text-gray-600 mt-2">
          Discover our most popular fresh produce, loved by customers nationwide
        </p>
      </div>

      <div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        {sampleProducts.map((product, index) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all"
            data-aos="zoom-in"
            data-aos-delay={index * 100}
            data-aos-duration="800"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="text-green-600 font-bold mt-1">
                ₹{product.price}/{product.unit}
              </p>
              <div className="flex items-center mt-2 space-x-2">
                <span className="text-yellow-500 text-sm">⭐ {product.rating}</span>
              </div>
              <button
                className="w-full mt-3 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                onClick={() => navigate("/buyerdashboard/products")}
              >
                🛒 Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Sampleproducts;
