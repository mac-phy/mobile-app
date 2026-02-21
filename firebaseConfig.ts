import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCSY8SHnddkaJHbJ_6Lpt6d2CHmq_OHfRE",
  authDomain: "unitrade-a3db5.firebaseapp.com",
  projectId: "unitrade-a3db5",
  storageBucket: "unitrade-a3db5.firebasestorage.app",
  messagingSenderId: "143140660840",
  appId: "1:143140660840:web:ad42fdd88d4cae12783ddd",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export default app;