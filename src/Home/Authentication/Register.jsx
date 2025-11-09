import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { auth, db, storage } from "../../Firebase/Firebase"; // ensure storage is exported from Firebase.jsx
import Iridescence from "@/components/Iridescence";
import "./register.css";
import logo from "../../../assets/Curozy.png";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    age: "",
    disease: "",
  });
  const [personalPhoto, setPersonalPhoto] = useState(null);
  const [prescriptionPdf, setPrescriptionPdf] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Improved file upload with error logs and rejection handling
  const handleFileUpload = async (file, folder) => {
    if (!file) return null;
    const fileRef = ref(storage, `${folder}/${Date.now()}_${file.name}`);
    const uploadTask = uploadBytesResumable(fileRef, file);

    return new Promise((resolve, reject) => {
      uploadTask.on(
        "state_changed",
        null,
        (error) => {
          console.error("Upload failed:", error);
          reject(error);
        },
        () => {
          getDownloadURL(uploadTask.snapshot.ref)
            .then((url) => resolve(url))
            .catch((err) => {
              console.error("Failed to get download URL:", err);
              reject(err);
            });
        }
      );
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Create user with Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      const user = userCredential.user;

      // Upload files (if any)
      const photoURL = await handleFileUpload(personalPhoto, "userImages");
      const prescriptionURL = await handleFileUpload(prescriptionPdf, "prescriptions");

      // Save user data including uploaded URLs to Firestore
      await setDoc(doc(db, "users", user.uid), {
        ...formData,
        photoURL: photoURL || "",
        prescriptionURL: prescriptionURL || "",
        createdAt: serverTimestamp(),
        medicines: [], // initialize empty medicines array
      });

      // Redirect to Add Medicine page after success
      navigate("/add-medicine");
    } catch (err) {
      console.error("Registration error:", err);
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Iridescence />
      <Link to="/">
        <img src={logo} alt="Curozy Logo" className="top-left-icon to-white" />
      </Link>

      <div className="patient-overlay">
        <form className="patient-form glass-effect" onSubmit={handleSubmit}>
          <h2 className="form-heading">Start Your Journey from Here 🚀</h2>
          <p className="form-subtext">
            Register to keep track of your daily medicines easily and never miss a dose again.
          </p>

          <div className="form-row">
            <div className="form-column">
              <label>First Name*</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />

              <label>Last Name*</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />

              <label>Email*</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <label>Password*</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <label>Age</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
              />
            </div>

            <div className="form-column">
              <label>Personal Photo (Image)</label>
              <input
                type="file"
                accept="image/*"
                name="personalPhoto"
                onChange={(e) => setPersonalPhoto(e.target.files[0])}
              />

              <label>Prescription PDF</label>
              <input
                type="file"
                accept="application/pdf"
                name="prescriptionPdf"
                onChange={(e) => setPrescriptionPdf(e.target.files[0])}
              />

              <label>Patient of What Disease</label>
              <input
                type="text"
                name="disease"
                value={formData.disease}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" className="save-btn" disabled={loading}>
            {loading ? "Registering..." : "Save & Continue"}
          </button>

          {error && <p style={{ color: "red" }}>{error}</p>}
        </form>

        <Link to="/login">
          <div className="login-signup-r">Login</div>
        </Link>
      </div>
    </>
  );
};

export default Register;
