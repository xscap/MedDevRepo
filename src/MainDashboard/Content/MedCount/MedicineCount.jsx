import React, { useEffect, useState } from "react";
import { auth, db } from "../../../Firebase/Firebase"; // adjust this import if needed
import { doc, onSnapshot } from "firebase/firestore";
import "./medcount.css";

const MedicineCountCard = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Wait until the user is logged in
    const unsubscribeAuth = auth.onAuthStateChanged((user) => {
      if (user) {
        const userDocRef = doc(db, "users", user.uid);

        // Real-time listener to user's document
        const unsubscribeFirestore = onSnapshot(userDocRef, (docSnap) => {
          if (docSnap.exists()) {
            const data = docSnap.data();
            const medicines = data.medicines || [];
            setCount(medicines.length);
          } else {
            setCount(0);
          }
        });

        // Cleanup Firestore listener when component unmounts
        return () => unsubscribeFirestore();
      } else {
        setCount(0);
      }
    });

    // Cleanup auth listener
    return () => unsubscribeAuth();
  }, []);

  return (
    <div className="med-count-card">
      <div className="med-count-number">{count}</div>
    </div>
  );
};

export default MedicineCountCard;
