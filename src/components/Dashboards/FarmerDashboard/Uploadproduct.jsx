
// import React, { useState } from 'react';
// import { doc, setDoc, serverTimestamp } from "firebase/firestore";
// import { db, authentication } from "../../../ConfigFire/Config";
// import axios from "axios";
// import { FiUploadCloud } from "react-icons/fi"; // Upload icon

// const LOCAL_STORAGE_USER_KEY = "loggedInUser";

// const categories = [
//   'Vegetables', 'Fruits', 'Dairy & Eggs',
//   'Meat & Poultry', 'Grains & Cereals',
//   'Herbs & Spices', 'Pantry', 'Other'
// ];

// export default function Uploadproduct() {
//   const [form, setForm] = useState({
//     name: '', category: '', price: '', quantity: '', description: ''
//   });
//   const [errors, setErrors] = useState({});
//   const [submitting, setSubmitting] = useState(false);
//   const [selectedFile, setSelectedFile] = useState(null);

//   const loggeduserdetails = JSON.parse(localStorage.getItem(LOCAL_STORAGE_USER_KEY));

//   const handleChange = e => {
//     const { name, value } = e.target;
//     setForm(prev => ({ ...prev, [name]: value }));
//     setErrors(prev => ({ ...prev, [name]: '' }));
//   };

//   const validate = () => {
//     const errs = {};
//     if (!form.name) errs.name = 'Name is required';
//     if (!form.category) errs.category = 'Category is required';
//     if (!form.price || parseFloat(form.price) <= 0) errs.price = 'Enter a valid price';
//     if (!form.quantity || parseInt(form.quantity) <= 0) errs.quantity = 'Enter a valid quantity';
//     return errs;
//   };

//   const uploadImageToCloudinary = async (file) => {
//     const formData = new FormData();
//     formData.append("file", file);
//     formData.append("upload_preset", "first_time_uploading"); // Your unsigned preset

//     const response = await axios.post(
//       "https://api.cloudinary.com/v1_1/dvuhpwm2u/image/upload", // Your Cloudinary cloud name
//       formData
//     );
//     return response.data.secure_url;
//   };

//   const handleSubmit = async e => {
//     e.preventDefault();

//     const valid = validate();
//     if (Object.keys(valid).length) {
//       setErrors(valid);
//       return;
//     }

//     if (!selectedFile) {
//       alert("Please select an image file.");
//       return;
//     }

//     const user = authentication.currentUser;
//     if (!user || !loggeduserdetails || !loggeduserdetails.uid || !loggeduserdetails.role) {
//       return alert('User not authenticated. Please log in again.');
//     }

//     setSubmitting(true);
//     try {
//       const imageUrl = await uploadImageToCloudinary(selectedFile);
//       const productId = `${Date.now()}-${form.name.replace(/\s+/g, '-')}`;

//       const productRef = doc(
//         db,
//         loggeduserdetails.role,
//         loggeduserdetails.uid,
//         'products',
//         productId
//       );

//       await setDoc(productRef, {
//         ...form,
//         price: parseFloat(form.price),
//         quantity: parseInt(form.quantity),
//         imageUrl,
//         createdAt: serverTimestamp(),
//         farmerId: loggeduserdetails.uid,
//         farmerName: loggeduserdetails.name || 'Unknown Farmer'
//       });

//       alert('✅ Product added successfully!');
//       setForm({ name: '', category: '', price: '', quantity: '', description: '' });
//       setSelectedFile(null);
//     } catch (err) {
//       console.error('Error adding product:', err);
//       alert('❌ Error adding product. Please try again.');
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="max-w-3xl mx-auto bg-white p-4 sm:p-6 lg:p-8 rounded-lg shadow-md my-4">
//       <h1 className="text-xl sm:text-2xl font-bold mb-4">Add New Product</h1>
//       <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">

//         {/* Product Name */}
//         <div>
//           <label className="block text-gray-700 mb-1">Product Name *</label>
//           <input
//             name="name"
//             value={form.name}
//             onChange={handleChange}
//             className={`w-full border rounded px-3 py-2 focus:ring-2 ${errors.name ? 'border-red-500 ring-red-200' : 'border-gray-300 ring-blue-200'}`}
//           />
//           {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
//         </div>

//         {/* Category */}
//         <div>
//           <label className="block text-gray-700 mb-1">Category *</label>
//           <select
//             name="category"
//             value={form.category}
//             onChange={handleChange}
//             className={`w-full border rounded px-3 py-2 focus:ring-2 ${errors.category ? 'border-red-500 ring-red-200' : 'border-gray-300 ring-blue-200'}`}
//           >
//             <option value="">Select a category</option>
//             {categories.map(c => <option key={c} value={c}>{c}</option>)}
//           </select>
//           {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
//         </div>

//         {/* Price */}
//         <div>
//           <label className="block text-gray-700 mb-1">Price (₹) *</label>
//           <input
//             name="price"
//             type="number"
//             min="1"
//             value={form.price}
//             onChange={handleChange}
//             className={`w-full border rounded px-3 py-2 focus:ring-2 ${errors.price ? 'border-red-500 ring-red-200' : 'border-gray-300 ring-blue-200'}`}
//           />
//           {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
//         </div>

//         {/* Quantity */}
//         <div>
//           <label className="block text-gray-700 mb-1">Quantity *</label>
//           <input
//             name="quantity"
//             type="number"
//             min="1"
//             value={form.quantity}
//             onChange={handleChange}
//             className={`w-full border rounded px-3 py-2 focus:ring-2 ${errors.quantity ? 'border-red-500 ring-red-200' : 'border-gray-300 ring-blue-200'}`}
//           />
//           {errors.quantity && <p className="text-red-500 text-sm mt-1">{errors.quantity}</p>}
//         </div>

//         {/* Description */}
//         <div className="sm:col-span-2">
//           <label className="block text-gray-700 mb-1">Description</label>
//           <textarea
//             name="description"
//             rows="3"
//             value={form.description}
//             onChange={handleChange}
//             className="w-full border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-200"
//           />
//         </div>

//         {/* Upload Image */}
//         <div className="sm:col-span-2">
//           <label className="block text-gray-700 mb-1 flex items-center gap-2">
//             <FiUploadCloud className="text-green-600" />
//             Upload Product Image *
//           </label>
//           <input
//             type="file"
//             accept="image/*"
//             onChange={(e) => setSelectedFile(e.target.files[0])}
//             className="w-full border-gray-300 rounded px-3 py-2"
//             required
//           />
//         </div>

//         {/* Submit Button */}
//         <div className="sm:col-span-2">
//           <button
//             type="submit"
//             disabled={submitting}
//             className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 transition"
//           >
//             {submitting ? 'Submitting...' : 'Add Product'}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }
// src/components/Dashboards/FarmerDashboard/Uploadproduct.jsx
// import React, { useState } from 'react';
// import { doc, setDoc, serverTimestamp } from "firebase/firestore";
// import { db, authentication } from "../../../ConfigFire/Config";
// import axios from "axios";
// import { FiUploadCloud } from "react-icons/fi";

// const LOCAL_STORAGE_USER_KEY = "loggedInUser";

// const categories = [
//   'Vegetables', 'Fruits', 'Dairy & Eggs',
//   'Meat & Poultry', 'Grains & Cereals',
//   'Herbs & Spices', 'Pantry', 'Other'
// ];

// export default function Uploadproduct() {
//   const [form, setForm] = useState({
//     name: '', category: '', price: '', quantity: '', description: ''
//   });
//   const [errors, setErrors] = useState({});
//   const [submitting, setSubmitting] = useState(false);
//   const [selectedFile, setSelectedFile] = useState(null);

//   const loggeduserdetails = JSON.parse(localStorage.getItem(LOCAL_STORAGE_USER_KEY));

//   const handleChange = e => {
//     const { name, value } = e.target;
//     setForm(prev => ({ ...prev, [name]: value }));
//     setErrors(prev => ({ ...prev, [name]: '' }));
//   };

//   const validate = () => {
//     const errs = {};
//     if (!form.name) errs.name = 'Name is required';
//     if (!form.category) errs.category = 'Category is required';
//     if (!form.price || parseFloat(form.price) <= 0) errs.price = 'Enter a valid price';
//     if (!form.quantity || parseInt(form.quantity) <= 0) errs.quantity = 'Enter a valid quantity';
//     return errs;
//   };

//   const uploadImageToCloudinary = async (file) => {
//     const formData = new FormData();
//     formData.append("file", file);
//     formData.append("upload_preset", "first_time_uploading");

//     const response = await axios.post(
//       "https://api.cloudinary.com/v1_1/dvuhpwm2u/image/upload",
//       formData
//     );
//     return response.data.secure_url;
//   };

//   const handleSubmit = async e => {
//     e.preventDefault();

//     const valid = validate();
//     if (Object.keys(valid).length) {
//       setErrors(valid);
//       return;
//     }

//     if (!selectedFile) {
//       alert("Please select an image file.");
//       return;
//     }

//     const user = authentication.currentUser;
//     if (!user || !loggeduserdetails || !loggeduserdetails.uid || !loggeduserdetails.role) {
//       return alert('User not authenticated. Please log in again.');
//     }

//     setSubmitting(true);
//     try {
//       const imageUrl = await uploadImageToCloudinary(selectedFile);
//       const productId = `${Date.now()}-${form.name.replace(/\s+/g, '-')}`;

//       // MODIFIED: Write to top-level "products" collection
//       await setDoc(doc(db, "products", productId), {
//         name: form.name,
//         category: form.category,
//         price: parseFloat(form.price),
//         quantity: parseInt(form.quantity),
//         description: form.description,
//         imageUrl,
//         createdAt: serverTimestamp(),
//         farmerId: loggeduserdetails.uid,
//         farmerName: loggeduserdetails.name || 'Unknown Farmer',
//         role: loggeduserdetails.role,
//         available: true
//       });

//       alert('✅ Product added successfully!');
//       setForm({ name: '', category: '', price: '', quantity: '', description: '' });
//       setSelectedFile(null);
//     } catch (err) {
//       console.error('Error adding product:', err);
//       alert('❌ Error adding product. Please try again.');
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="max-w-3xl mx-auto bg-white p-4 sm:p-6 lg:p-8 rounded-lg shadow-md my-4">
//       <h1 className="text-xl sm:text-2xl font-bold mb-4">Add New Product</h1>
//       <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">

//         {/* Product Name */}
//         <div>
//           <label className="block text-gray-700 mb-1">Product Name *</label>
//           <input
//             name="name"
//             value={form.name}
//             onChange={handleChange}
//             className={`w-full border rounded px-3 py-2 focus:ring-2 ${errors.name ? 'border-red-500 ring-red-200' : 'border-gray-300 ring-blue-200'}`}
//           />
//           {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
//         </div>

//         {/* Category */}
//         <div>
//           <label className="block text-gray-700 mb-1">Category *</label>
//           <select
//             name="category"
//             value={form.category}
//             onChange={handleChange}
//             className={`w-full border rounded px-3 py-2 focus:ring-2 ${errors.category ? 'border-red-500 ring-red-200' : 'border-gray-300 ring-blue-200'}`}
//           >
//             <option value="">Select a category</option>
//             {categories.map(c => <option key={c} value={c}>{c}</option>)}
//           </select>
//           {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
//         </div>

//         {/* Price */}
//         <div>
//           <label className="block text-gray-700 mb-1">Price (₹) *</label>
//           <input
//             name="price"
//             type="number"
//             min="1"
//             value={form.price}
//             onChange={handleChange}
//             className={`w-full border rounded px-3 py-2 focus:ring-2 ${errors.price ? 'border-red-500 ring-red-200' : 'border-gray-300 ring-blue-200'}`}
//           />
//           {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
//         </div>

//         {/* Quantity */}
//         <div>
//           <label className="block text-gray-700 mb-1">Quantity *</label>
//           <input
//             name="quantity"
//             type="number"
//             min="1"
//             value={form.quantity}
//             onChange={handleChange}
//             className={`w-full border rounded px-3 py-2 focus:ring-2 ${errors.quantity ? 'border-red-500 ring-red-200' : 'border-gray-300 ring-blue-200'}`}
//           />
//           {errors.quantity && <p className="text-red-500 text-sm mt-1">{errors.quantity}</p>}
//         </div>

//         {/* Description */}
//         <div className="sm:col-span-2">
//           <label className="block text-gray-700 mb-1">Description</label>
//           <textarea
//             name="description"
//             rows="3"
//             value={form.description}
//             onChange={handleChange}
//             className="w-full border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-200"
//           />
//         </div>

//         {/* Upload Image */}
//         <div className="sm:col-span-2">
//           <label className="block text-gray-700 mb-1 flex items-center gap-2">
//             <FiUploadCloud className="text-green-600" />
//             Upload Product Image *
//           </label>
//           <input
//             type="file"
//             accept="image/*"
//             onChange={(e) => setSelectedFile(e.target.files[0])}
//             className="w-full border-gray-300 rounded px-3 py-2"
//             required
//           />
//         </div>

//         {/* Submit Button */}
//         <div className="sm:col-span-2">
//           <button
//             type="submit"
//             disabled={submitting}
//             className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 transition"
//           >
//             {submitting ? 'Submitting...' : 'Add Product'}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }
// Uploadproduct.jsx
import React, { useState } from 'react';
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db, authentication } from "../../../ConfigFire/Config";
import axios from "axios";
import { FiUploadCloud } from "react-icons/fi";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const LOCAL_STORAGE_USER_KEY = "loggedInUser";

const categories = [
  'Vegetables', 'Fruits', 'Dairy & Eggs',
  'Meat & Poultry', 'Grains & Cereals',
  'Herbs & Spices', 'Pantry', 'Other'
];

export default function Uploadproduct() {
  const [form, setForm] = useState({
    name: '', category: '', price: '', quantity: '', description: '', unit: ''
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const loggeduserdetails = JSON.parse(localStorage.getItem(LOCAL_STORAGE_USER_KEY));

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = 'Name is required';
    if (!form.category) errs.category = 'Category is required';
    if (!form.price || parseFloat(form.price) <= 0) errs.price = 'Enter a valid price';
    if (!form.quantity || parseInt(form.quantity) <= 0) errs.quantity = 'Enter a valid quantity';
    return errs;
  };

  const uploadImageToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "first_time_uploading");

    const response = await axios.post(
      "https://api.cloudinary.com/v1_1/dvuhpwm2u/image/upload",
      formData
    );
    return response.data.secure_url;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const valid = validate();
    if (Object.keys(valid).length) {
      setErrors(valid);
      return;
    }

    if (!selectedFile) {
      toast.error("❌ Please select an image file.");
      return;
    }

    const user = authentication.currentUser;
    if (!user || !loggeduserdetails || !loggeduserdetails.uid || !loggeduserdetails.role) {
      toast.error("❌ User not authenticated. Please log in again.");
      return;
    }

    setSubmitting(true);
    try {
      const imageUrl = await uploadImageToCloudinary(selectedFile);
      const productId = `${Date.now()}-${form.name.replace(/\s+/g, '-')}`;

      await setDoc(doc(db, "products", productId), {
        name: form.name,
        category: form.category,
        price: parseFloat(form.price),
        quantity: parseInt(form.quantity),
        description: form.description,
        unit: form.unit || "unit",
        imageUrl,
        createdAt: serverTimestamp(),
        farmerId: loggeduserdetails.uid,
        farmerName: loggeduserdetails.name || 'Unknown Farmer',
        role: loggeduserdetails.role,
        available: true
      });

      toast.success("✅ Product added successfully!");
      setForm({ name: '', category: '', price: '', quantity: '', description: '', unit: '' });
      setSelectedFile(null);
    } catch (err) {
      console.error('Error adding product:', err);
      toast.error("❌ Error adding product. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-4 sm:p-6 lg:p-8 rounded-lg shadow-md my-4">
      <ToastContainer position="top-center" autoClose={3000} hideProgressBar newestOnTop />
      <h1 className="text-xl sm:text-2xl font-bold mb-4">Add New Product</h1>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">

        {/* Product Name */}
        <div>
          <label className="block text-gray-700 mb-1">Product Name *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className={`w-full border rounded px-3 py-2 focus:ring-2 ${errors.name ? 'border-red-500 ring-red-200' : 'border-gray-300 ring-blue-200'}`}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        {/* Category */}
        <div>
          <label className="block text-gray-700 mb-1">Category *</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className={`w-full border rounded px-3 py-2 focus:ring-2 ${errors.category ? 'border-red-500 ring-red-200' : 'border-gray-300 ring-blue-200'}`}
          >
            <option value="">Select a category</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
        </div>

        {/* Price */}
        <div>
          <label className="block text-gray-700 mb-1">Price (₹) *</label>
          <input
            name="price"
            type="number"
            min="1"
            value={form.price}
            onChange={handleChange}
            className={`w-full border rounded px-3 py-2 focus:ring-2 ${errors.price ? 'border-red-500 ring-red-200' : 'border-gray-300 ring-blue-200'}`}
          />
          {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
        </div>

        {/* Quantity */}
        <div>
          <label className="block text-gray-700 mb-1">Quantity *</label>
          <input
            name="quantity"
            type="number"
            min="1"
            value={form.quantity}
            onChange={handleChange}
            className={`w-full border rounded px-3 py-2 focus:ring-2 ${errors.quantity ? 'border-red-500 ring-red-200' : 'border-gray-300 ring-blue-200'}`}
          />
          {errors.quantity && <p className="text-red-500 text-sm mt-1">{errors.quantity}</p>}
        </div>

        {/* Unit */}
        <div>
          <label className="block text-gray-700 mb-1">Unit (e.g., kg, dozen)</label>
          <input
            name="unit"
            value={form.unit}
            onChange={handleChange}
            className="w-full border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        {/* Description */}
        <div className="sm:col-span-2">
          <label className="block text-gray-700 mb-1">Description</label>
          <textarea
            name="description"
            rows="3"
            value={form.description}
            onChange={handleChange}
            className="w-full border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        {/* Upload Image */}
        <div className="sm:col-span-2">
          <label className="block text-gray-700 mb-1 flex items-center gap-2">
            <FiUploadCloud className="text-green-600" /> Upload Product Image *
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setSelectedFile(e.target.files[0])}
            className="w-full border-gray-300 rounded px-3 py-2"
            required
          />
        </div>

        {/* Submit Button */}
        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 transition"
          >
            {submitting ? 'Submitting...' : 'Add Product'}
          </button>
        </div>
      </form>
    </div>
  );
}
