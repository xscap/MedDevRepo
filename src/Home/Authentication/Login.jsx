import React, { useState } from "react";
import "./login.css";
import Aurora from "../../components/Aurora";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../Firebase/Firebase"; // make sure Firebase.jsx exports 'auth'
import logo from "../../../assets/Curozy.png";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Firebase Authentication login
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log("Logged in:", userCredential.user);
      alert("Login successful!");
      navigate("/dashboard");
    } catch (err) {
      if (err.code === "auth/invalid-email") setError("Invalid email address.");
      else if (err.code === "auth/user-not-found") setError("User not found. Please sign up first.");
      else if (err.code === "auth/wrong-password") setError("Incorrect password.");
      else setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Aurora />

      <Link to="/">
        <img src={logo} alt="Curozy Logo" className="top-left-icon to-white" />
      </Link>

      <div className="login-overlay">
        <div className="login-box">
          <h2>Login to your account</h2>
          <div className="login-subtext">
            Enter your email below to login to your account
          </div>

          <form onSubmit={handleLogin}>
            <label>Email</label>
            <input
              type="email"
              placeholder="m@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="login-row">
              <label>Password</label>
              <Link to="/forgot-password" className="login-forgot">
                Forgot your password?
              </Link>
            </div>

            <input
              type="password"
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="login-actions">
              <button type="submit" className="login-btn" disabled={loading}>
                {loading ? "Logging in..." : "Login"}
              </button>

              <button
                type="button"
                className="login-google"
                onClick={() => alert("Google Login coming soon!")}
              >
                Login with Google
              </button>
            </div>

            {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
          </form>

          <Link to="/register">
            <div className="login-signup-l">Sign Up</div>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Login;
