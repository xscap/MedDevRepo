import React from "react";
import "./medcount.css";

const MedicineCountCard = ({ count = 5 }) => {
  return (
    <div className="med-count-card">
      
      <div className="med-count-number">{count}</div>
    </div>
  );
};

export default MedicineCountCard;
