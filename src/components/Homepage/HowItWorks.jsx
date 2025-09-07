// import React from 'react';

// const steps = [
//   {
//     title: 'Farmers List Products',
//     desc: 'Local farmers upload their fresh produce with detailed information and competitive prices.',
//     icon: '👥'
//   },
//   {
//     title: 'Customers Browse & Buy',
//     desc: 'Customers discover and purchase fresh products directly from farmers with transparent pricing.',
//     icon: '🛒'
//   },
//   {
//     title: 'Fresh Delivery',
//     desc: 'Products are delivered fresh from farm to doorstep, ensuring quality and supporting local farmers.',
//     icon: '🚚'
//   }
// ];

// const HowItWorks = () => (
//   <section className="py-12 bg-white text-center">
//     <h2 className="text-2xl font-bold mb-6">How Kisan Kart Works</h2>
//     <p className="text-gray-600 max-w-xl mx-auto mb-10">Our simple process connects farmers directly with customers, ensuring fair prices and fresh produce.</p>
//     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4 md:px-20">
//       {steps.map((s, i) => (
//         <div key={i} className="p-6 border rounded-lg shadow-sm">
//           <div className="text-4xl mb-4">{s.icon}</div>
//           <h3 className="font-bold text-lg">{s.title}</h3>
//           <p className="text-sm text-gray-600 mt-2">{s.desc}</p>
//         </div>
//       ))}
//     </div>
//   </section>
// );

// export default HowItWorks;
import React from 'react';

const steps = [
  {
    title: 'Farmers List Products',
    desc: 'Local farmers upload their fresh produce with detailed information and competitive prices.',
    icon: '👥'
  },
  {
    title: 'Customers Browse & Buy',
    desc: 'Customers discover and purchase fresh products directly from farmers with transparent pricing.',
    icon: '🛒'
  },
  {
    title: 'Fresh Delivery',
    desc: 'Products are delivered fresh from farm to doorstep, ensuring quality and supporting local farmers.',
    icon: '🚚'
  }
];

const HowItWorks = () => (
  <section className="py-12 bg-white text-center">
    <h2 className="text-2xl font-bold mb-6" data-aos="fade-down">
      How Kisan Kart Works
    </h2>
    <p
      className="text-gray-600 max-w-xl mx-auto mb-10"
      data-aos="fade-up"
    >
      Our simple process connects farmers directly with customers, ensuring fair prices and fresh produce.
    </p>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4 md:px-20">
      {steps.map((s, i) => (
        <div
          key={i}
          className="p-6 border rounded-lg shadow-sm"
          data-aos="zoom-in"
          data-aos-delay={i * 100}
        >
          <div className="text-4xl mb-4">{s.icon}</div>
          <h3 className="font-bold text-lg">{s.title}</h3>
          <p className="text-sm text-gray-600 mt-2">{s.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default HowItWorks;
