// src/pages/Welcome.jsx
import React from "react";
import Squares from "../components/Squares";
import "./welcome.css";
import logo from "../../assets/Curozy.png"
import { Link } from "react-router-dom";

const Welcome = () => {
  return (
    <div className="welcome-container">
        <img src={logo} alt="Curozy Logo" className="top-left-icon" />
      {/* Animated background */}
      <div className="background">
        <Squares direction="diagonal" speed={0.5} borderColor="#50C878" />
      </div>

      {/* Overlay content */}
      <div className="overlay">
        <h1 className="tagline">Your Smart Health Companion</h1>
        <h2 className="tagtext">Start your Journey here</h2>
        <div className="btn-group">
            <Link to="/login" className="primary-btn">Login</Link>
            <Link to="/register" className="secondary-btn">Register</Link>
          
        </div>
      </div>
    </div>
  );
};

export default Welcome;
