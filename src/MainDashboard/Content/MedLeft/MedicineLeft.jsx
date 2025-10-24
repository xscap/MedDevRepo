import React from "react";
import "./medleft.css";

const MedicineLeftCard = ({ count = 0 }) => {
  return (
    <div className="med-left-card">
      
      <div className="med-left-number">{count}</div>
    </div>
  );
};

export default MedicineLeftCard;