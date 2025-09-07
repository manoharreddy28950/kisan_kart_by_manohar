import React, { useState, useEffect, useMemo } from "react";
import { FaShoppingCart, FaCheck } from "react-icons/fa";
import { useCart } from "../../../context/CartContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { db } from "../../../ConfigFire/Config";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import AOS from "aos";
import "aos/dist/aos.css";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [addedProducts, setAddedProducts] = useState(new Set());
  const { addToCart, cartItems, removeFromCart } = useCart();

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const categories = [
    { id: "all", name: "All Products" },
    { id: "vegetables", name: "Vegetables" },
    { id: "fruits", name: "Fruits" },
    { id: "Dairy & Eggs", name: "Dairy & Eggs" },
    { id: "grains", name: "Grains" },
  ];

  const fetchProducts = async () => {
    try {
      setLoading(true);
      console.log("🔄 Starting to fetch products...");
      
      const productsRef = collection(db, "products");
      console.log("📁 Products collection reference:", productsRef);
      
      const q = query(productsRef, orderBy("createdAt", "desc"));
      console.log("🔍 Query created:", q);
      
      const querySnapshot = await getDocs(q);
      console.log("📊 Query snapshot received:", querySnapshot);
      console.log("📄 Number of documents:", querySnapshot.docs.length);
      
      if (querySnapshot.docs.length === 0) {
        console.log("⚠️ No documents found in products collection");
        setProducts([]);
        return;
      }
      
      const fetchedProducts = querySnapshot.docs.map((doc) => {
        const data = doc.data();
        console.log("📋 Document data:", { id: doc.id, ...data });
        return {
          id: doc.id,
          ...data,
          image:
            data.imageUrl ||
            data.image ||
            "/src/assets/vegetables/tomato.avif",
        };
      });
      
      console.log("✅ Processed products:", fetchedProducts);
      setProducts(fetchedProducts);
      
    } catch (error) {
      console.error("❌ Error fetching products:", error);
      console.error("Error details:", {
        message: error.message,
        code: error.code,
        stack: error.stack
      });
      toast.error("Failed to load products. Please try again.");
    } finally {
      setLoading(false);
      console.log("🏁 Fetch products completed");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedProducts((prev) => new Set([...prev, product.id]));
    toast.success(`${product.name} added to cart!`, {
      position: "top-right",
      autoClose: 2000,
    });
  };

  const handleRemoveFromCart = (productId) => {
    removeFromCart(productId);
    setAddedProducts((prev) => {
      const newSet = new Set([...prev]);
      newSet.delete(productId);
      return newSet;
    });
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "all"
          ? true
          : product.category?.toLowerCase() === selectedCategory.toLowerCase();
      return matchesSearch && matchesCategory;
    });
  }, [products, selectedCategory, searchTerm]);

  // Test function to check Firestore read permissions
  const testFirestoreRead = async () => {
    try {
      console.log("🧪 Testing Firestore read permissions...");
      
      // Try to read from products collection
      const productsRef = collection(db, "products");
      const testQuery = query(productsRef, orderBy("createdAt", "desc"));
      const testSnapshot = await getDocs(testQuery);
      
      console.log("✅ Firestore read test successful");
      console.log("📊 Test snapshot:", testSnapshot);
      console.log("📄 Number of documents in test:", testSnapshot.docs.length);
      
      if (testSnapshot.docs.length > 0) {
        const firstDoc = testSnapshot.docs[0];
        console.log("📋 First document data:", firstDoc.data());
      }
      
      toast.success("✅ Firestore read test successful");
      
    } catch (error) {
      console.error("❌ Firestore read test failed:", error);
      toast.error("❌ Firestore read test failed: " + error.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-0">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Heading */}
        <div className="mb-8 text-center" data-aos="fade-down">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Fresh Farm Products
          </h1>
          <p className="text-gray-600">
            Discover fresh, organic products directly from local farmers
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col md:flex-row gap-4" data-aos="fade-up">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg font-medium ${
                  selectedCategory === category.id
                    ? "bg-green-600 text-white"
                    : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => {
            const isAdded = addedProducts.has(product.id);
            const formattedDate = product.createdAt?.toDate
              ? product.createdAt.toDate().toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
              : "N/A";

            return (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition flex flex-col"
                data-aos="zoom-in"
                data-aos-delay={(index % 4) * 100}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-t-lg"
                  onError={(e) =>
                    (e.target.src = "/src/assets/vegetables/tomato.avif")
                  }
                />
                <div className="p-4 flex flex-col justify-between h-full">
                  {/* Top Section */}
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      👨‍🌾 Farmer: {product.farmerName || "Unknown"}
                    </p>
                    <p className="text-gray-600 text-sm">
                      🧺 Unit: {product.unit || "N/A"}
                    </p>
                    <p className="text-gray-600 text-sm">
                      📅 Uploaded: {formattedDate}
                    </p>
                    <p className="text-gray-600 text-sm mt-1">
                      {product.description ||
                        "Fresh organic product from local farms"}
                    </p>
                  </div>

                  {/* Bottom Section */}
                  <div className="flex items-center justify-between">
                    <span className="text-green-600 font-bold text-lg">
                      ₹{product.price}/{product.unit}
                    </span>
                    <button
                      onClick={() =>
                        isAdded
                          ? handleRemoveFromCart(product.id)
                          : handleAddToCart(product)
                      }
                      className={`px-4 py-2 rounded-lg flex items-center gap-2 transition text-sm ${
                        isAdded
                          ? "bg-green-700 text-white"
                          : "bg-green-600 text-white hover:bg-green-700"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <FaCheck /> Remove
                        </>
                      ) : (
                        <>
                          <FaShoppingCart /> Add
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Fallback */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12" data-aos="fade-up">
            <p className="text-gray-500 text-lg">
              {products.length === 0
                ? "No products available at the moment."
                : "No products found matching your criteria."}
            </p>
            {products.length === 0 && (
              <div className="mt-4 space-y-2">
                <button
                  onClick={fetchProducts}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 mr-2"
                >
                  Refresh Products
                </button>
                <button
                  onClick={() => {
                    console.log("🔍 Debug Info:");
                    console.log("Products state:", products);
                    console.log("Loading state:", loading);
                    console.log("DB object:", db);
                    console.log("Collection path:", "products");
                    testFirestoreRead(); // Call the new test function
                  }}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Debug Info
                </button>
              </div>
            )}
          </div>
        )}
      </div>
      <ToastContainer />
    </div>
  );
};

export default ProductList;
