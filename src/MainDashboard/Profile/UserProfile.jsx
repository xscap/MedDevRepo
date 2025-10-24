import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { auth, db } from "../../Firebase/Firebase";
import { doc, onSnapshot, updateDoc, arrayRemove } from "firebase/firestore";
import "./userprofile.css";

const UserProfileModal = ({ isOpen, onClose }) => {
  const [profile, setProfile] = useState({
    displayName: "",
    email: "",
    photoURL: "",
  });
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const fileInputRef = useRef(null);

  // ✅ Real-time listener for user data and medicines
  useEffect(() => {
    if (!isOpen || !auth.currentUser) return;

    const user = auth.currentUser;
    const userDocRef = doc(db, "users", user.uid);

    const unsubscribe = onSnapshot(userDocRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setProfile({
          displayName:
            data?.firstName && data?.lastName
              ? `${data.firstName} ${data.lastName}`
              : "",
          email: user.email || "",
          photoURL: data?.photoURL || user.photoURL || "",
        });
        setMedicines(data?.medicines || []);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [isOpen]);

  // ✅ Remove medicine from Firestore
  const removeMedicine = async (index) => {
    if (!auth.currentUser) return;

    const medicineToRemove = medicines[index];
    const userDocRef = doc(db, "users", auth.currentUser.uid);

    try {
      await updateDoc(userDocRef, {
        medicines: arrayRemove(medicineToRemove),
      });

      // Update UI immediately
      setMedicines((prev) => prev.filter((_, i) => i !== index));
    } catch (error) {
      console.error("Error removing medicine:", error);
      alert("Failed to remove medicine. Please try again.");
    }
  };

  // ✅ Handle image upload (preview only)
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () =>
        setProfile((prev) => ({ ...prev, photoURL: reader.result }));
      reader.readAsDataURL(file);
    }
  };

  const handleEditClick = () => {
    fileInputRef.current.click();
  };

  if (!isOpen) return null;

  return (
    <div className="profile-modal-overlay" onClick={onClose}>
      <div
        className="profile-modal-content card-futuristic animate-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="profile-modal-close" onClick={onClose}>
          ×
        </button>

        {/* 🧑 Profile Image */}
        <div className="profile-img-container">
          {profile.photoURL ? (
            <img
              className="profile-img-big"
              src={profile.photoURL}
              alt="Profile"
            />
          ) : (
            <div className="profile-img-placeholder"></div>
          )}
          <button className="edit-img-btn" onClick={handleEditClick}>
            ✎
          </button>
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleImageUpload}
          />
        </div>

        {/* 🪪 Profile Info */}
        <div className="profile-details">
          <h2>{profile.displayName || "Unnamed User"}</h2>
          <p className="profile-username">
            User Email: {profile.email || "Not Provided"}
          </p>
        </div>

        {/* 💊 Medicines List */}
        <div className="medicines-list">
          <h3>Your Medicines</h3>
          {loading ? (
            <p>Loading...</p>
          ) : medicines.length > 0 ? (
            <ul>
              {medicines.map((medicine, idx) => {
                const med =
                  typeof medicine === "string"
                    ? { name: medicine, manufacturer: "" }
                    : medicine;

                return (
                  <li
                    key={`${med.name}-${idx}`}
                    className="medicine-item"
                  >
                    <div className="medicine-info">
                      <span className="med-name">{med.name}</span>
                      {med.manufacturer && (
                        <span className="med-manufacturer">
                          {med.manufacturer}
                        </span>
                      )}
                    </div>
                    <button
                      className="remove-medicine-btn"
                      onClick={() => removeMedicine(idx)}
                    >
                      Remove
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p>No medicines added</p>
          )}
        </div>

        {/* ⚙️ Actions */}
        <div className="profile-actions">
          <Link to="/add-medicine" className="add-medicine-btn">
            Add Medicine
          </Link>
          <Link to="/login" className="logout-btn">
            Logout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UserProfileModal;
