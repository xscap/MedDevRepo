import React from "react";
import "./date.css";

// This will show today's date in the same font as Time Now
const Dating = () => {
  const today = new globalThis.Date();
  const day = String(today.getDate()).padStart(2, "0");
  const month = today.toLocaleString("default", { month: "long" });
  const year = today.getFullYear();

  return <div className="date-today">{`${day} ${month}, ${year}`}</div>;
};

export default Dating;