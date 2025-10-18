import React from "react";
import "./currentmed.css";

const CurrentMedicine = ({ medicineName = "Zincovit", timeLeft = "00:00:00" }) => {
  return (
    <div className="next-medicine-card">
      <div className="medicine-text">
        Your next Medicine is <span className="medicine-name">"{medicineName}"</span>
      </div>
      <div className="time-left">{timeLeft}</div>
    </div>
  );
};

export default CurrentMedicine;
