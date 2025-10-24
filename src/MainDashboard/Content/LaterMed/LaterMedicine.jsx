import React, { useEffect, useState } from "react";
import { auth, db } from "../../../Firebase/Firebase";
import { doc, onSnapshot } from "firebase/firestore";
import "./latermed.css";

const LaterMedicinesCard = () => {
  const [medicines, setMedicines] = useState([]);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const userDocRef = doc(db, "users", user.uid);

    // ✅ Realtime listener for user medicines
    const unsubscribe = onSnapshot(userDocRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        let meds = data.medicines || [];

        // ✅ Handle old string-only medicines (backward compatible)
        meds = meds.map((med) =>
          typeof med === "string"
            ? { name: med, time: "--:--" }
            : { name: med.name || "Unknown", time: med.time || "--:--" }
        );

        // ✅ Sort by time if available
        meds.sort((a, b) => (a.time > b.time ? 1 : -1));

        setMedicines(meds);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="later-medicines-card">
      <div className="later-title">Later Medicines</div>
      <div className="med-list-scroll">
        {medicines.length > 0 ? (
          medicines.map((med, i) => (
            <div className="med-row" key={i}>
              <span className="med-name">{med.name}</span>
              <span className="med-time">{med.time}</span>
            </div>
          ))
        ) : (
          <p className="no-meds">No medicines added</p>
        )}
      </div>
    </div>
  );
};

export default LaterMedicinesCard;
