import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyDcosGTi0MeCOkXFq4DURJeLs9lbLa-cq0",
    authDomain: "com3-564ad.firebaseapp.com",
    databaseURL: "https://com3-564ad-default-rtdb.firebaseio.com",
    projectId: "com3-564ad",
    storageBucket: "com3-564ad.firebasestorage.app",
    messagingSenderId: "788919726183",
    appId: "1:788919726183:web:3bccd28a1ed0fe484a24c2"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

const ADMIN_EMAIL = 'gorgeouggv@gmail.com';

// Helpful console log for environment debugging
console.log("RAJAUDA_INIT: Auth system synced.");

export { auth, googleProvider, signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, onAuthStateChanged, signOut, ADMIN_EMAIL };
