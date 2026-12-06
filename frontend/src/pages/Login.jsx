
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  HeartPulse,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import useAuth from "../hooks/useAuth";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const { login, logout } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await login(email, password);

      const loggedInUser =
        response?.data?.user ??
        response?.data?.data?.user ??
        response?.user ??
        response?.data?.data ??
        null;

      const actualRole = String(loggedInUser?.role || "")
        .trim()
        .toLowerCase();

      console.log("Login API Response:", response);
      console.log("Logged-in User:", loggedInUser);
      console.log("Logged-in Role:", actualRole);

      if (!actualRole) {
        logout();
        setError(
          "User role was not received from the server. Please try again."
        );
        return;
      }

      switch (actualRole) {
        case "admin":
          navigate("/admin-dashboard", { replace: true });
          break;

        case "doctor":
          navigate("/doctor-dashboard", { replace: true });
          break;

        case "patient":
          navigate("/patient-dashboard", { replace: true });
          break;

        case "receptionist":
          navigate("/receptionist-dashboard", { replace: true });
          break;

        default:
          logout();
          setError(
            `Invalid account role: ${actualRole}. Please contact administrator.`
          );
          break;
      }
    } catch (err) {
      console.error("Login Error:", err);

      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          err.message ||
          "Login failed. Please check your email and password."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-container">
      <section className="auth-card login-card">

        <header className="auth-logo">
          <div className="login-logo-icon">
            <HeartPulse size={35} />
          </div>

          <h1>MediCare</h1>
          <p>Hospital Management System</p>
        </header>

        <div className="auth-heading">
          <h2>Welcome Back</h2>
          <p>Sign in to access your hospital account.</p>
        </div>

        {error && (
          <div className="auth-error-box" role="alert">
            {error}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>

            <div className="input-with-icon">
              <Mail size={19} />

              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <div className="input-with-icon">
              <Lock size={19} />

              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                autoComplete="current-password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowPassword((previous) => !previous)
                }
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary auth-button"
            disabled={submitting}
          >
            {submitting ? (
              "Signing in..."
            ) : (
              <>
                Login to Account
                <ArrowRight size={18} />
              </>
            )}
          </button>

        </form>

        <div className="secure-access">
          <ShieldCheck size={17} />
          Secure Hospital Access
        </div>

        <footer className="auth-footer">
          <p>
            Don't have an account?{" "}
            <Link to="/register">Register Now</Link>
          </p>

          <p className="back-home">
            <Link to="/">Back to Home</Link>
          </p>
        </footer>

      </section>
    </main>
  );
}

export default Login;
