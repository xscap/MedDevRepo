// ...existing code...
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Welcome from "./Home/Welcome";
import Login from "./Home/Authentication/Login";
import Register from "./Home/Authentication/Register";
import AddMedicine from "./Medicine/AddMedicine";
import Dashboard from "./MainDashboard/Dashboard";
import UserProfile from "./MainDashboard/Profile/UserProfile";
import ForgotPW from "./Home/Authentication/ForgotPW";



const App = () => {
  return (
    <Router>
      {/* make the canvas fill the viewport */}
      <div className="h-screen w-screen">
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/add-medicine" element={<AddMedicine />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/forgot-password" element={<ForgotPW />} />
          

        </Routes>
      </div>
    </Router>
  );
};

export default App;
