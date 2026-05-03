// Firebase configuration for real-time multiplayer
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyD_TdDpUU5jaiPopotoHQfj75XoBYVjV-s",
  authDomain: "sada-quiz-multiplayer.firebaseapp.com",
  databaseURL: "https://sada-quiz-multiplayer-default-rtdb.firebaseio.com",
  projectId: "sada-quiz-multiplayer",
  storageBucket: "sada-quiz-multiplayer.firebasestorage.app",
  messagingSenderId: "784336065945",
  appId: "1:784336065945:web:55532f736fcccb6a2bef08",
  measurementId: "G-GS01RTRZP1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db };
