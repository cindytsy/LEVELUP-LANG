import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(formData);
      navigate("/");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-background-circle circle-one"></div>
      <div className="auth-background-circle circle-two"></div>

      <section className="auth-shell">
        <div className="auth-brand-panel">
          <div className="auth-logo">LEVELUP LANG</div>

          <h1>Level up your exam preparation.</h1>

          <p>
            Create a clear study goal, follow your weekly plan, complete
            practice exercises, and track your progress before exam day.
          </p>

          <div className="auth-feature-list">
            <span>JLPT N5 - N1</span>
            <span>Smart weekly plan</span>
            <span>Practice + mock exams</span>
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-badge">Welcome back</div>

          <h2>Login to your account</h2>
          <p className="auth-description">
            Continue your personalized LEVELUP LANG learning journey.
          </p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button className="primary auth-submit" type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="auth-switch">
            Do not have an account? <Link to="/register">Create one</Link>
          </p>
        </div>
      </section>
    </main>
  );
};

export default Login;