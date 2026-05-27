import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyAmXmUpaM20veVBNb26yDXY0soMoTkWbOA",
  authDomain: "appgcfc.firebaseapp.com",
  projectId: "appgcfc",
  storageBucket: "appgcfc.firebasestorage.app",
  messagingSenderId: "206043169875",
  appId: "1:206043169875:web:7acac5f9336db7af8bb2a6",
  measurementId: "G-G7T3DT0242"
};
// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar servicios
export const auth = getAuth(app);

export const db = getFirestore(app);
export const storage = getStorage(app);