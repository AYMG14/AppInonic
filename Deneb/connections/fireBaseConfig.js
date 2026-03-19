// firebase.js
import { initializeApp, getApp, getApps } from 'firebase/app';
import { initializeAuth, getAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyBm5NL5mhrF8508RS8ZBvvEzsSipMkilqo",
  authDomain: "auth-bf32f.firebaseapp.com",
  projectId: "auth-bf32f",
  storageBucket: "auth-bf32f",
  messagingSenderId: "276816294814",
  appId: "1:276816294814:web:c993fb766b7e2e0dd69c8f",
  measurementId: "G-W3222TMXG5"
};

let app;
let auth;

if (!getApps().length) {
  app = initializeApp(firebaseConfig);
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
  });
} else {
  app = getApp();
  auth = getAuth(app);
}

export { auth };
