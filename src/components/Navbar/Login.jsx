import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { authentication, db } from "../../ConfigFire/Config";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const navigate = useNavigate();
  const [loginDetails, setLoginDetails] = useState({
    email: "",
    password: "",
    role: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginDetails((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password, role } = loginDetails;

    if (!email || !password || !role) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      // Sign in with Firebase Auth
      const userCredential = await signInWithEmailAndPassword(
        authentication,
        email,
        password
      );
      const { user } = userCredential;

      // Get user data from Firestore - try multiple collection names
      let userData = null;
      let userDocSnap = null;
      
      // Try userProfiles collection first
      try {
        const userDocRef = doc(db, "userProfiles", user.uid);
        userDocSnap = await getDoc(userDocRef);
        if (userDocSnap.exists()) {
          userData = userDocSnap.data();
          console.log("User data found in userProfiles collection");
        }
      } catch (error) {
        console.log("userProfiles collection not accessible, trying profiles...");
      }
      
      // If not found, try profiles collection
      if (!userData) {
        try {
          const userDocRef = doc(db, "profiles", user.uid);
          userDocSnap = await getDoc(userDocRef);
          if (userDocSnap.exists()) {
            userData = userDocSnap.data();
            console.log("User data found in profiles collection");
          }
        } catch (error) {
          console.log("profiles collection not accessible, trying users...");
        }
      }
      
      // If still not found, try original users collection
      if (!userData) {
        try {
          const userDocRef = doc(db, "users", user.uid);
          userDocSnap = await getDoc(userDocRef);
          if (userDocSnap.exists()) {
            userData = userDocSnap.data();
            console.log("User data found in users collection");
          }
        } catch (error) {
          console.log("users collection not accessible");
        }
      }

      if (userData) {
        if (userData.role !== role) {
          toast.error("Incorrect role selected");
          return;
        }

        localStorage.setItem("loggedInUser", JSON.stringify(userData));
        toast.success("Login successful");

        // Clear form
        setLoginDetails({ email: "", password: "", role: "" });

        // Redirect based on role
        setTimeout(() => {
          navigate(`/${role}Dashboard`);
        }, 1000);
      } else {
        // If no user data found in Firestore, create basic user data from auth
        console.log("No user data found in Firestore, creating basic user data");
        const basicUserData = {
          fullName: user.email.split('@')[0], // Use email prefix as name
          email: user.email,
          role: role,
          uid: user.uid,
          createdAt: new Date()
        };
        
        localStorage.setItem("loggedInUser", JSON.stringify(basicUserData));
        toast.success("Login successful (basic profile)");

        // Clear form
        setLoginDetails({ email: "", password: "", role: "" });

        // Redirect based on role
        setTimeout(() => {
          navigate(`/${role}Dashboard`);
        }, 1000);
      }
    } catch (error) {
      toast.error("Login failed: " + error.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-white px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-green-700">
          Login to Kisan Kart
        </h2>

        <input
          type="email"
          name="email"
          value={loginDetails.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full mb-4 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-400"
        />

        <input
          type="password"
          name="password"
          value={loginDetails.password}
          onChange={handleChange}
          placeholder="Password"
          className="w-full mb-4 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-400"
        />

        <select
          name="role"
          value={loginDetails.role}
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
          Login
        </button>
      </form>

      <ToastContainer />
    </div>
  );
};

export default Login;
