// import React from 'react';
// import vegetables from '../../assets/vegetables.jpg';
// import fruits from '../../assets/fruits.jpg';
// import grains from '../../assets/grains.avif';
// import dairy from '../../assets/dairy.jpg';
// import organic from '../../assets/oranic.jpg'; 
// import herbs from '../../assets/herbs.jpg';

// const Categories = () => {
//   const categories = [
//     { name: 'Vegetables', items: '1200+', img: vegetables },
//     { name: 'Fruits', items: '800+', img: fruits },
//     { name: 'Grains', items: '500+', img: grains },
//     { name: 'Dairy', items: '300+', img: dairy },
//     { name: 'Organic', items: '600+', img: organic },
//     { name: 'Herbs', items: '200+', img: herbs }
//   ];

//   return (
//     <section className="py-12 bg-gray-50 text-center">
//       <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
//       <p className="text-gray-600 mb-8">
//         Browse through our wide selection of fresh produce, grains, and organic products directly from local farmers.
//       </p>
//       <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 px-4 md:px-20">
//         {categories.map((c, i) => (
//           <div key={i} className="bg-white rounded shadow p-4">
//             <img src={c.img} alt={c.name} className="h-24 w-full object-cover mb-2 rounded" />
//             <h4 className="font-semibold text-sm">{c.name}</h4>
//             <p className="text-xs text-gray-500">{c.items} items</p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Categories;
import React from 'react';
import vegetables from '../../assets/vegetables.jpg';
import fruits from '../../assets/fruits.jpg';
import grains from '../../assets/grains.avif';
import dairy from '../../assets/dairy.jpg';
import organic from '../../assets/oranic.jpg'; 
import herbs from '../../assets/herbs.jpg';

const Categories = () => {
  const categories = [
    { name: 'Vegetables', items: '1200+', img: vegetables },
    { name: 'Fruits', items: '800+', img: fruits },
    { name: 'Grains', items: '500+', img: grains },
    { name: 'Dairy', items: '300+', img: dairy },
    { name: 'Organic', items: '600+', img: organic },
    { name: 'Herbs', items: '200+', img: herbs }
  ];

  return (
    <section className="py-12 bg-gray-50 text-center" id="categories">
      <h2 className="text-2xl font-bold mb-6" data-aos="fade-down">Shop by Category</h2>
      <p className="text-gray-600 mb-8" data-aos="fade-up">
        Browse through our wide selection of fresh produce, grains, and organic products directly from local farmers.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 px-4 md:px-20">
        {categories.map((c, i) => (
          <div
            key={i}
            className="bg-white rounded shadow p-4"
            data-aos="zoom-in"
            data-aos-delay={i * 100} // stagger animation
          >
            <img
              src={c.img}
              alt={c.name}
              className="h-24 w-full object-cover mb-2 rounded"
            />
            <h4 className="font-semibold text-sm">{c.name}</h4>
            <p className="text-xs text-gray-500">{c.items} items</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
