import React, { useEffect, useState } from "react";
import "./dashboard.css";
import MagicBento from "@/components/MagicBento";
import Particles from "@/components/Particles";
import logo from "../../assets/Curozy.png";
import samplePfp from "../../assets/king.png";
import UserProfileModal from "../MainDashboard/Profile/UserProfile";
import { Link } from "react-router-dom";
import { auth, db } from "../Firebase/Firebase";
import { doc, getDoc } from "firebase/firestore";

const Dashboard = () => {
  const [showModal, setShowModal] = useState(false);
  const [firstName, setFirstName] = useState("");

  useEffect(() => {
    // Fetch user's first name from Firestore
    const fetchFirstName = async () => {
      const user = auth.currentUser;
      if (user) {
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
          setFirstName(userDoc.data().firstName || "");
        }
      }
    };
    fetchFirstName();
  }, []);

  return (
    <div className="dashboard-container">
      {/* Particles as background */}
      <Particles className="particles-bg" />

      {/* Logo (clickable) — keep above particles */}
      <Link to="/" className="top-left-icon to-white">
        <img
          src={logo}
          alt="Curozy Logo"
          className="top-left-icon to-white z-50"
        />
      </Link>

      {/* Profile Circle (top-right) — triggers modal, not navigation */}
      <div
        className="profile-name-logo-link"
        onClick={() => setShowModal(true)}
        style={{ cursor: "pointer" }}
      >
        <span className="profile-name">
          Hello{firstName && `, ${firstName}`}
        </span>
        <img src={samplePfp} alt="Profile" className="profile-img-small" />
      </div>

      {/* Modal */}
      <UserProfileModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />

      {/* MagicBento overlayed on top of Particles */}
      <div className="magicbento-overlay">
        <MagicBento />
      </div>
    </div>
  );
};

export default Dashboard;
