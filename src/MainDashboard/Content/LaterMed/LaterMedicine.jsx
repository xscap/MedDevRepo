import React from "react";
import "./latermed.css";

const medicines = [
  { name: "Pantocid D", time: "22:00" },
  { name: "Montair LC", time: "23:00" },
  { name: "Dolo 650", time: "00:30" },
  { name: "Zincovit", time: "07:30" },
  // Add more entries as needed...
];

const LaterMedicinesCard = ({ data = medicines }) => {
  return (
    <div className="later-medicines-card">
      <div className="later-title">Later Medicines</div>
      <div className="med-list-scroll">
        {data.map((med, i) => (
          <div className="med-row" key={i}>
            <span className="med-name">{med.name}</span>
            <span className="med-time">{med.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LaterMedicinesCard;
