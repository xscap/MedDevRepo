import React from "react";
import "./login.css";
import Aurora from "../../components/Aurora";
import logo from "../../../assets/Curozy.png";
import { Link } from "react-router-dom";
const Login = () => {
  return (
    <>
      <Aurora />

      <Link to="/">
        {" "}
        <img
          src={logo}
          alt="Curozy Logo"
          className="top-left-icon to-white"
        />{" "}
      </Link>
      <div className="login-overlay">
        <div className="login-box">
          <h2>Login to your account</h2>
          <div className="login-subtext">
            Enter your email below to login to your account
          </div>
          <form>
            <label>Email</label>
            <input type="email" placeholder="m@example.com" required />
            <div className="login-row">
              <label>Password</label>
              <Link to ="/forgot-password" className="login-forgot">Forgot your password?</Link>
            </div>
            <input type="password" required />
            <div className="login-actions">
              <Link to="/dashboard" className="login-btn">
                Login
              </Link>
              <Link to="/button" className="login-google">
                Login with Google
              </Link>
            </div>
          </form>
          <Link to="/register">
            <div className="login-signup">Sign Up</div>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Login;
