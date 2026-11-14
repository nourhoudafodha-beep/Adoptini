import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Collez ici firebaseConfig (console Firebase > Paramètres du projet > Vos applications > Web)
const firebaseConfig = {

  apiKey: "AIzaSyB_lS5t-VeCw8qXQ8svI5NPTtPPE_6V1zg",

  authDomain: "adoptini-f8fdc.firebaseapp.com",

  projectId: "adoptini-f8fdc",

  storageBucket: "adoptini-f8fdc.firebasestorage.app",

  messagingSenderId: "814650410244",

  appId: "1:814650410244:web:1643ffa65c0be6b0b3bc51",

  measurementId: "G-W9B8F51YY0"

};
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
let auth;
try { auth = initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) }); } catch (e) { auth = getAuth(app); }
export { auth };
export const db = getFirestore(app);
