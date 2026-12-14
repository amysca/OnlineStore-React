// Importer Firebase 
import { initializeApp } from "firebase/app"; 
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore"; 
 
 
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD5eJioSDigyelSSajVy-stR132g0Ssz3k",
  authDomain: "fir-test-ee1d7.firebaseapp.com",
  projectId: "fir-test-ee1d7",
  storageBucket: "fir-test-ee1d7.firebasestorage.app",
  messagingSenderId: "929910070932",
  appId: "1:929910070932:web:4b089b97070c5931ad9e81"
};
 
 
 
// Initialisation 
const app = initializeApp(firebaseConfig); 
 
 
// Exportation des services 
export const auth = getAuth(app);