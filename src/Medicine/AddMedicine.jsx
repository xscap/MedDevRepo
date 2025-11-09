import React, { useState, useRef } from "react";
import DarkVeil from "@/components/DarkVeil";
import { Link, useNavigate } from "react-router-dom";
import { auth, db } from "../Firebase/Firebase"; // ensure correct Firebase path
import { doc, updateDoc, arrayUnion } from "firebase/firestore";
import logo from "../../assets/Curozy.png";
import "./addmedicine.css";

const AddMedicine = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    medicineName: "",
    timing: "",
    manufacturer: "",
  });
  const [notification, setNotification] = useState("");
  const notifyTimeoutRef = useRef(null);

  // ✅ Toast message helper
  const showNotification = (text, ms = 1200) => {
    setNotification(text);
    if (notifyTimeoutRef.current) clearTimeout(notifyTimeoutRef.current);
    notifyTimeoutRef.current = setTimeout(() => setNotification(""), ms);
  };

  // ✅ Handle form input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Validate required fields
  const validate = () => {
    if (!formData.medicineName || !formData.timing) {
      alert("Please fill in all mandatory fields.");
      return false;
    }
    return true;
  };

  // ✅ Save full medicine data (name + time + manufacturer)
  const saveToFirestore = async (entry) => {
    if (!auth.currentUser) {
      alert("User not logged in");
      return;
    }

    const userDocRef = doc(db, "users", auth.currentUser.uid);

    try {
      await updateDoc(userDocRef, {
        medicines: arrayUnion({
          name: entry.medicineName,
          time: entry.timing,
          manufacturer: entry.manufacturer || "",
        }),
      });
    } catch (error) {
      console.error("Failed to save medicine to Firestore:", error);
      alert("Error saving medicine. Please try again.");
    }
  };

  // ✅ Save and go back to dashboard
  const handleSave = async () => {
    if (!validate()) return;
    await saveToFirestore(formData);
    showNotification("Medicine Saved ✅");
    setTimeout(() => {
      navigate("/dashboard");
    }, 800);
  };

  // ✅ Save and reset form for adding another medicine
  const handleSaveAndAddMore = async () => {
    if (!validate()) return;
    await saveToFirestore(formData);
    showNotification("Medicine Saved ✅");
    setFormData({ medicineName: "", timing: "", manufacturer: "" });
  };

  return (
    <>
      <DarkVeil />

      <Link to="/">
        <img src={logo} alt="Curozy Logo" className="top-left-icon to-white" />
      </Link>

      <div className="add-medicine-container">
        <h2>Add Medicine Details</h2>
        <p>Enter the details below to save your medicine schedule</p>

        {/* Medicine Name */}
        <div className="form-group">
          <label>
            Name of the Medicine<span className="required">*</span>
          </label>
          <input
            type="text"
            name="medicineName"
            placeholder="e.g. Paracetamol"
            value={formData.medicineName}
            onChange={handleChange}
            required
          />
        </div>

        {/* Timing */}
        <div className="form-group">
          <label>
            Timing (24-hour format)<span className="required">*</span>
          </label>
          <input
            type="time"
            name="timing"
            value={formData.timing}
            onChange={handleChange}
            required
          />
        </div>

        {/* Manufacturer */}
        <div className="form-group">
          <label>Medicine Manufacturer</label>
          <input
            type="text"
            name="manufacturer"
            placeholder="e.g. Cipla Ltd"
            value={formData.manufacturer}
            onChange={handleChange}
          />
        </div>

        {/* Action Buttons */}
        <div className="button-group">
          <button className="save-btn" onClick={handleSave}>
            Save
          </button>
          <button className="save-add-btn" onClick={handleSaveAndAddMore}>
            Save and Add More
          </button>
        </div>
      </div>

      {/* Back Navigation */}
      <Link to="/register">
        <div className="login-signup-addm">Back To Register</div>
      </Link>

      {/* ✅ Notification Toast */}
      {notification && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-6 right-6 z-50 bg-gray-900 text-white px-4 py-2 rounded shadow"
        >
          {notification}
        </div>
      )}
    </>
  );
};

export default AddMedicine;
