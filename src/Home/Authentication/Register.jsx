import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Iridescence from "@/components/Iridescence";
import "./register.css";
import logo from "../../../assets/Curozy.png";

const Register = () => {
  const navigate = useNavigate();

  const handleAddMedicineRedirect = () => {
    navigate("/add-medicine");
  };

  return (
    <>
      <Iridescence />
      <Link to="/">
        <img src={logo} alt="Curozy Logo" className="top-left-icon to-white" />
      </Link>

      <div className="patient-overlay">
        <form className="patient-form glass-effect">
          <h2 className="form-heading">Start Your Journey from Here 🚀</h2>
          <p className="form-subtext">
            Register to keep track of your daily medicines easily and never miss a dose again.
          </p>

          <div className="form-row">
            <div className="form-column">
              <label>First Name*</label>
              <input type="text" name="firstName" required />
              <label>Last Name*</label>
              <input type="text" name="lastName" required />
              <label>Email*</label>
              <input type="email" name="email" required />
              <label>Password*</label>
              <input type="password" name="password" required />
              <label>Age</label>
              <input type="number" name="age" />
            </div>

            <div className="form-column">
              <label>Personal Photo (Image)</label>
              <input type="file" accept="image/*" name="personalPhoto" />
              <label>Prescription PDF</label>
              <input type="file" accept="application/pdf" name="prescriptionPdf" />
              <label>Patient of What Disease</label>
              <input type="text" name="disease" />

              <button
                type="button"
                className="add-medicine"
                onClick={handleAddMedicineRedirect}
              >
                ➕ Add Medicine
              </button>
            </div>
          </div>

          <Link to = "/dashboard" className="save-btn">
            Save & Continue
          </Link>
          
        </form>

        <Link to="/login">
            <div className="login-signup"> Login</div>
          </Link>
      </div>
    </>
  );
};

export default Register;
