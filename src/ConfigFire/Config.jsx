// // src/ConfigFire/Config.js

// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";
// import { getStorage } from "firebase/storage";

// // Your Firebase config
// const firebaseConfig = {
//   apiKey: "AIzaSyAlmsWNvdn0raIjWTYRsI8jlG2cgXevpfU",
//   authDomain: "kisan-kart-79d68.firebaseapp.com",
//   projectId: "kisan-kart-79d68",
//   storageBucket: "kisan-kart-79d68.appspot.com",
//   messagingSenderId: "788913491445",
//   appId: "1:788913491445:web:a0f9b9bbb79898c95124bc",
//   measurementId: "G-742WN3DM3C"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// // Export Firebase services
// export const authentication = getAuth(app);
// export const db = getFirestore(app);
// export const storage = getStorage(app);
// src/ConfigFire/Config.js

// Import Firebase functions
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// ✅ Your Firebase configuration using environment variables
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBu73sEm3jlVP-o3mqD____0dkRngT9QwM",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "kisan-kart-project.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "kisan-kart-project",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "kisan-kart-project.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "108753122096",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:108753122096:web:a558cdf64f94aa90b14ef5",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-4XY6K0FFM4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Export Firebase services
export const analytics = getAnalytics(app);
export const authentication = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
