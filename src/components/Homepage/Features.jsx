// import React from 'react';

// const features = [
//   {
//     title: "100% Fresh & Organic",
//     desc: "Direct from farms with no preservatives or chemicals",
//     icon: "🌱"
//   },
//   {
//     title: "Same Day Delivery",
//     desc: "Quick delivery to ensure maximum freshness",
//     icon: "⏰"
//   },
//   {
//     title: "Fair Pricing",
//     desc: "Best prices for both farmers and customers",
//     icon: "💵"
//   },
//   {
//     title: "Quality Guaranteed",
//     desc: "Quality checked products with money-back guarantee",
//     icon: "🛡️"
//   }
// ];

// const Features = () => (
//   <section className="py-12 bg-white text-center">
//     <h2 className="text-2xl font-bold mb-6">Why Choose Kisan Kart?</h2>
//     <p className="text-gray-600 max-w-xl mx-auto mb-10">We're committed to bringing you the freshest produce while supporting local farmers and sustainable agriculture.</p>
//     <div className="grid grid-cols-1 md:grid-cols-4 gap-6 px-4 md:px-20">
//       {features.map((f, i) => (
//         <div key={i} className="p-6 border rounded-lg shadow-sm">
//           <div className="text-4xl mb-4">{f.icon}</div>
//           <h3 className="font-bold text-lg">{f.title}</h3>
//           <p className="text-sm text-gray-600 mt-2">{f.desc}</p>
//         </div>
//       ))}
//     </div>
//   </section>
// );

// export default Features;
import React from 'react';

const features = [
  {
    title: "100% Fresh & Organic",
    desc: "Direct from farms with no preservatives or chemicals",
    icon: "🌱"
  },
  {
    title: "Same Day Delivery",
    desc: "Quick delivery to ensure maximum freshness",
    icon: "⏰"
  },
  {
    title: "Fair Pricing",
    desc: "Best prices for both farmers and customers",
    icon: "💵"
  },
  {
    title: "Quality Guaranteed",
    desc: "Quality checked products with money-back guarantee",
    icon: "🛡️"
  }
];

const Features = () => (
  <section className="py-12 bg-white text-center">
    <h2 className="text-2xl font-bold mb-6" data-aos="fade-down">
      Why Choose Kisan Kart?
    </h2>
    <p className="text-gray-600 max-w-xl mx-auto mb-10" data-aos="fade-up">
      We're committed to bringing you the freshest produce while supporting local farmers and sustainable agriculture.
    </p>

    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 px-4 md:px-20">
      {features.map((f, i) => (
        <div
          key={i}
          className="p-6 border rounded-lg shadow-sm"
          data-aos="zoom-in"
          data-aos-delay={i * 100}
        >
          <div className="text-4xl mb-4">{f.icon}</div>
          <h3 className="font-bold text-lg">{f.title}</h3>
          <p className="text-sm text-gray-600 mt-2">{f.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Features;
