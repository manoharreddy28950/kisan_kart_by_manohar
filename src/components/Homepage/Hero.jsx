import React from 'react';
import vegetables from '../../assets/vegetables.jpg';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Hero = () => {
  const handleAuthMessage = () => {
    toast.warning("Please login or signup", {
      position: "top-right",
      autoClose: 3000,
      pauseOnHover: true,
      closeOnClick: true,
      draggable: true,
    });
  };

  return (
    <section className="flex flex-col md:flex-row justify-between items-center px-8 py-12 bg-green-50">
      <div className="max-w-xl">
        <h1 className="text-4xl font-bold text-gray-900">
          Fresh From <span className="text-green-600">Farm</span> To Your <span className="text-green-600">Table</span>
        </h1>
        <p className="mt-4 text-gray-600">
          Connect directly with local farmers and get the freshest produce delivered to your doorstep.
        </p>
        <div className="mt-6 flex gap-4">
          <button
            className="bg-green-600 text-white px-6 py-2 rounded"
            onClick={handleAuthMessage}
          >
            Shop Now
          </button>
          <button
            className="border border-green-600 text-green-600 px-6 py-2 rounded"
            onClick={handleAuthMessage}
          >
            Join as Farmer
          </button>
        </div>
      </div>
      <img
        src={vegetables}
        alt="Fresh Vegetables"
        className="mt-6 md:mt-0 w-80 rounded shadow-lg"
      />
      <ToastContainer />
    </section>
  );
};

export default Hero;
