
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth"; // Added this for Registration/Login

const firebaseConfig = {
  apiKey: "AIzaSyDFpRE1lMCLox32brF5UB5vgX0oTzTftHM",
  authDomain: "asa-dba.firebaseapp.com",
  projectId: "asa-dba",
  storageBucket: "asa-dba.firebasestorage.app",
  messagingSenderId: "987392198785",
  appId: "1:987392198785:web:056ef33fbb1f0516a62580"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const db = getFirestore(app);
export const auth = getAuth(app); // This is what Register.jsx was missing!
