import { useState } from "react";
import { registerUser } from "../services/authService";
import "./Auth.css";

function Register() {
  const [name, setName] = useState("Sindhu Priya");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("123456");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await registerUser({ name, email, password });
      alert("Registration successful");
      window.location.href = "/";
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div className="auth-page">

      {/* LEFT SIDE */}
      <div className="auth-left-register">
        <h1>Create Your Account</h1>
        <p>Start managing your leads professionally</p>

        <div className="feature-list">
          <p>🚀 Easy Setup</p>
          <p>🔐 Secure Registration</p>
          <p>📊 Dashboard Access</p>
          <p>💼 Internship Project Ready</p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="auth-right">
        <div className="auth-card">

          <h2>Register</h2>

          <form onSubmit={handleRegister}>
            <input
              type="text"
              value={name}
              placeholder="Full Name"
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              value={email}
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              value={password}
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit">Register</button>
          </form>

          {/* LOGIN BELOW */}
          <div className="auth-link">
            Already registered?{" "}
            <span onClick={() => (window.location.href = "/")}>
              Login here
            </span>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Register;