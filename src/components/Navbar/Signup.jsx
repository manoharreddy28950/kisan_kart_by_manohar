import React, { useState, useEffect } from "react";
import { createUserWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";
import { doc, setDoc, deleteDoc } from "firebase/firestore";
import { authentication, db } from "../../ConfigFire/Config";
import { useNavigate, useLocation } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Signup = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    role: ""
  });

  // Monitor authentication state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(authentication, (user) => {
      console.log("Auth state changed:", user ? user.uid : "No user");
    });

    // Log current location
    console.log("Current location:", location.pathname);

    return () => unsubscribe();
  }, [location]);

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Signup submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { fullName, email, password, role } = formData;

    if (!fullName || !email || !password || !role) {
      toast.error("⚠️ Please fill all fields");
      return;
    }

    try {
      console.log("Starting signup process...");
      
      // Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        authentication,
        email,
        password
      );

      const { user } = userCredential;
      console.log("User created successfully:", user.uid);

      // Save extra details in Firestore under "userProfiles" collection
      try {
        await setDoc(doc(db, "userProfiles", user.uid), {
          fullName,
          email,
          role,
          uid: user.uid,
          createdAt: new Date()
        });
        console.log("User data saved to Firestore");
      } catch (firestoreError) {
        console.error("Firestore write error:", firestoreError);
        
        // Try alternative collection name
        try {
          await setDoc(doc(db, "profiles", user.uid), {
            fullName,
            email,
            role,
            uid: user.uid,
            createdAt: new Date()
          });
          console.log("User data saved to alternative collection");
        } catch (altError) {
          console.error("Alternative collection also failed:", altError);
          // Continue with signup even if Firestore write fails
          toast.warning("⚠️ Account created but profile data couldn't be saved");
        }
      }

      toast.success("✅ Signup successful");

      // Reset form
      setFormData({ fullName: "", email: "", password: "", role: "" });

      // Sign out the user to ensure clean state for login
      try {
        await signOut(authentication);
        console.log("User signed out successfully");
        
        // Verify user is signed out
        if (!authentication.currentUser) {
          console.log("User successfully signed out, no current user");
        } else {
          console.log("Warning: User still appears to be signed in");
        }
      } catch (signOutError) {
        console.error("Sign out error:", signOutError);
      }

      // Redirect after success with a small delay to ensure toast is shown
      setTimeout(() => {
        console.log("Redirecting to login page...");
        
        // Try multiple navigation methods
        try {
          // Method 1: React Router navigate
          navigate("/login");
          console.log("Navigation successful with React Router");
        } catch (navError) {
          console.error("React Router navigation error:", navError);
          
          try {
            // Method 2: Window location
            window.location.href = "/login";
            console.log("Navigation successful with window.location");
          } catch (windowError) {
            console.error("Window location error:", windowError);
            
            // Method 3: Force reload to login page
            window.location.replace("/login");
            console.log("Navigation successful with window.location.replace");
          }
        }
      }, 1500);

      // Also try immediate navigation as backup
      try {
        navigate("/login");
      } catch (immediateError) {
        console.log("Immediate navigation failed, will use delayed method");
      }
    } 
    catch (error) {
      console.error("Signup error:", error);
      toast.error("❌ Signup failed: " + error.message);
    }
  };

  // Test function to check Firestore permissions
  const testFirestoreWrite = async () => {
    try {
      console.log("Testing Firestore write permissions...");
      
      // Try to write a test document
      const testDoc = doc(db, "test", "test123");
      await setDoc(testDoc, {
        test: true,
        timestamp: new Date(),
        message: "Testing write permissions"
      });
      console.log("✅ Firestore write test successful");
      toast.success("✅ Firestore write test successful");
      
      // Clean up test document
      try {
        await deleteDoc(testDoc);
        console.log("Test document cleaned up");
      } catch (cleanupError) {
        console.log("Could not clean up test document:", cleanupError);
      }
      
    } catch (error) {
      console.error("❌ Firestore write test failed:", error);
      toast.error("❌ Firestore write test failed: " + error.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-white px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-green-700">
          Sign Up for Kisan Kart
        </h2>

        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Full Name"
          className="w-full mb-4 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-400"
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full mb-4 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-400"
        />

        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
          className="w-full mb-4 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-400"
        />

        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full mb-6 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-400"
        >
          <option value="">Select a role</option>
          <option value="farmer">Farmer</option>
          <option value="buyer">Buyer</option>
        </select>

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded font-semibold transition"
        >
          Sign Up
        </button>
      </form>
      <ToastContainer />
    </div>
  );
};

export default Signup;
