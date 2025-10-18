import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import "./userprofile.css";

const DEFAULT_MEDICINES = ["Paracetamol", "Ibuprofen", "Amoxicillin"];

const UserProfileModal = ({ isOpen, onClose }) => {
  const [username] = useState("Aryan Ray");
  const [profileImg, setProfileImg] = useState("https://randomuser.me/api/portraits/men/32.jpg");
  const [medicines, setMedicines] = useState(DEFAULT_MEDICINES);
  const fileInputRef = useRef(null);

  const removeMedicine = (index) => {
    setMedicines((prev) => prev.filter((_, i) => i !== index));
  };

 

  // Image upload handler
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfileImg(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleEditClick = () => {
    fileInputRef.current.click();
  };

  if (!isOpen) return null;

  return (
    <div className="profile-modal-overlay" onClick={onClose}>
      <div className="profile-modal-content card-futuristic animate-in" onClick={(e) => e.stopPropagation()}>
        <button className="profile-modal-close" onClick={onClose}>×</button>

        {/* Profile Image */}
        <div className="profile-img-container">
          <img className="profile-img-big" src={profileImg} alt="Profile" />
          <button className="edit-img-btn" onClick={handleEditClick}>✎</button>
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleImageUpload}
          />
        </div>

        {/* Profile Info */}
        <div className="profile-details">
          <h2>{username}</h2>
          <p className="profile-username">User Email: ap@gm.com</p>
        </div>

        {/* Medicines List */}
        <div className="medicines-list">
          <h3>Your Medicines</h3>
          <ul>
            {medicines.map((medicine, idx) => (
              <li key={idx} className="medicine-item">
                <span>{medicine}</span>
                <button className="remove-medicine-btn" onClick={() => removeMedicine(idx)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="profile-actions">
          <Link to ="/add-medicine" className="add-medicine-btn">Add Medicine</Link>
          <Link to="/login" className="logout-btn">Logout</Link>
        </div>
      </div>
    </div>
  );
};

export default UserProfileModal;
