import React from 'react';

const Footer = () => (
  <footer className="bg-gray-900 text-gray-300 py-10 px-8 md:px-20">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <h3 className="text-green-500 font-bold text-lg mb-2">Kisan Kart</h3>
        <p className="text-sm">Connecting farmers directly with customers, bringing fresh produce from farm to table while supporting local agriculture.</p>
      </div>
      <div>
        <h4 className="font-semibold mb-2">Quick Links</h4>
        <ul className="text-sm space-y-1 ">
          <li>About Us</li>
          <li>How It Works</li>
          <li>For Farmers</li>
          <li>For Buyers</li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-2">Categories</h4>
        <ul className="text-sm space-y-1">
          <li>Vegetables</li>
          <li>Fruits</li>
          <li>Grains</li>
          <li>Dairy Products</li>
          <li>Organic</li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-2">Contact Us</h4>
        <ul className="text-sm space-y-1">
          <li>☎ +91 80745 26706</li>
          <li>✉ support@kisankart.com</li>
          <li>📍 Telangana, India</li>
        </ul>
      </div>
    </div>
    <div className="mt-8 text-center text-sm text-gray-500">
      © 2024 Kisan Kart.
    </div>
  </footer>
);

export default Footer;
