import React, { useState, useRef } from "react";
import DarkVeil from "@/components/DarkVeil";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/Curozy.png";
import "./addmedicine.css";

const STORAGE_KEY = "medicines";

const AddMedicine = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    medicineName: "",
    timing: "",
    manufacturer: "",
  });
  const [notification, setNotification] = useState("");
  const notifyTimeoutRef = useRef(null);

  const saveToStorage = (entry) => {
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      existing.push({ ...entry, id: Date.now() });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    } catch (e) {
      console.error("Failed to save medicine", e);
    }
  };

  const showNotification = (text, ms = 1200) => {
    setNotification(text);
    if (notifyTimeoutRef.current) clearTimeout(notifyTimeoutRef.current);
    notifyTimeoutRef.current = setTimeout(() => setNotification(""), ms);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!formData.medicineName || !formData.timing) {
      alert("Please fill in all mandatory fields.");
      return false;
    }
    return true;
  };

  const handleSave = () => {
    if (!validate()) return;
    saveToStorage(formData);
    showNotification("Medicine Saved");
    // short delay so user sees notification before redirect
    setTimeout(() => {
      navigate("/dashboard");
    }, 800);
  };

  const handleSaveAndAddMore = () => {
    if (!validate()) return;
    saveToStorage(formData);
    showNotification("Medicine Saved");
    // clear form ready for next entry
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

        <div className="button-group">
          <button className="save-btn" onClick={handleSave}>
            Save
          </button>
          <button className="save-add-btn" onClick={handleSaveAndAddMore}>
            Save and Add More
          </button>
        </div>
      </div>

      <Link to="/register">
        <div className="login-signup">Back To Register</div>
      </Link>

      {/* simple toast notification */}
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
