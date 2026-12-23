// Import the functions you need from the SDKs you need
import {initializeApp} from 'firebase/app';
import {getFirestore} from 'firebase/firestore';
import {getAuth} from 'firebase/auth';


const firebaseConfig = {
  apiKey: "AIzaSyB41EYNm7TPLlgPv8EO48AUxC8j6tFPV0c",
  authDomain: "abistone-app.firebaseapp.com",
  projectId: "abistone-app",
  storageBucket: "abistone-app.firebasestorage.app",
  messagingSenderId: "350210463987",
  appId: "1:350210463987:web:f1f70455493932ca56ff86"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export const authentication = getAuth();
export default db;