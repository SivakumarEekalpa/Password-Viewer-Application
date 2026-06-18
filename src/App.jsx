import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="container">
      <div className="card">
        <h1>Password Viewer</h1>
        <p className="subtitle">
          Securely show or hide your password
        </p>

        <div className="input-group">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
          />

          <button
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;