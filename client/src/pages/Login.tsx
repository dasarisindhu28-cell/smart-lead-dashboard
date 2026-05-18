import "./Auth.css";
import { useState } from "react";
import { loginUser } from "../services/authService";
import "./Auth.css";

function Login() {
  const [email, setEmail] = useState("sindhu@gmail.com");
  const [password, setPassword] = useState("123456");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await loginUser({ email, password });
      localStorage.setItem("token", res.data.token);
      window.location.href = "/dashboard";
    } catch {
      alert("Login failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <h1>Smart Leads CRM</h1>
        <p>Streamline your lead management workflow</p>

        <div className="feature-list">
          <p>📊 Lead Tracking</p>
          <p>⚡ Real-Time Updates</p>
          <p>🔐 Secure Access</p>
          <p>📈 Sales Pipeline Insights</p>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <h2>Welcome Back</h2>

          <form onSubmit={handleLogin}>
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

            <button type="submit">Login</button>
          </form>

          <div className="auth-link">
            New user?{" "}
            <span onClick={() => (window.location.href = "/register")}>
              Register here
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;