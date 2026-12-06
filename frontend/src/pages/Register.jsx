
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  HeartPulse,
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
  ArrowRight,
  BriefcaseMedical,
} from "lucide-react";

import useAuth from "../hooks/useAuth";
import "./Register.css";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    const {
      fullName,
      email,
      phone,
      role,
      password,
      confirmPassword,
    } = formData;

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!role) {
      setError("Please select your role.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setSubmitting(true);

      await register({
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        phone,
        password,
        role,
      });

      setSuccess(
        `${role.charAt(0).toUpperCase() + role.slice(1)} registration successful! Please login.`
      );

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        role: "",
        password: "",
        confirmPassword: "",
      });

      setTimeout(() => {
        navigate("/login", { replace: true });
      }, 1500);
    } catch (err) {
      console.error("Registration error:", err);

      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          err.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-container">
      <section className="auth-card register-card">

        <header className="auth-logo">
          <div className="login-logo-icon">
            <HeartPulse size={35} />
          </div>

          <h1>MediCare</h1>
          <p>Hospital Management System</p>
        </header>

        <div className="auth-heading">
          <h2>Create Your Account</h2>
          <p>
            Register to access your hospital services.
          </p>
        </div>

        {error && (
          <div className="auth-error-box" role="alert">
            {error}
          </div>
        )}

        {success && (
          <div className="auth-success-box" role="status">
            {success}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>

          {/* FULL NAME */}
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>

            <div className="input-with-icon">
              <User size={19} />

              <input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Enter your full name"
                autoComplete="name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* EMAIL */}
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

          {/* PHONE */}
          <div className="form-group">
            <label htmlFor="phone">Mobile Number</label>

            <div className="input-with-icon">
              <Phone size={19} />

              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter 10-digit mobile number"
                autoComplete="tel"
                maxLength={10}
                value={formData.phone}
                onChange={(event) => {
                  const numericValue =
                    event.target.value.replace(/\D/g, "").slice(0, 10);

                  setFormData((previous) => ({
                    ...previous,
                    phone: numericValue,
                  }));

                  setError("");
                }}
                required
              />
            </div>
          </div>

          {/* ROLE DROPDOWN */}
          <div className="form-group">
            <label htmlFor="role">Register As</label>

            <div className="input-with-icon role-input">
              <BriefcaseMedical size={19} />

              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
              >
                <option value="">Select your role</option>
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
                <option value="receptionist">Receptionist</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <small className="form-hint">
              Select the account role you have been authorized to use.
            </small>
          </div>

          {/* PASSWORD */}
          <div className="form-group">
            <label htmlFor="password">Password</label>

            <div className="input-with-icon">
              <Lock size={19} />

              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                autoComplete="new-password"
                value={formData.password}
                onChange={handleChange}
                minLength={6}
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

            <small className="form-hint">
              Password must contain at least 6 characters.
            </small>
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="form-group">
            <label htmlFor="confirmPassword">
              Confirm Password
            </label>

            <div className="input-with-icon">
              <Lock size={19} />

              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowConfirmPassword((previous) => !previous)
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide password"
                    : "Show password"
                }
              >
                {showConfirmPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>
          </div>

          {/* REGISTER BUTTON */}
          <button
            type="submit"
            className="btn btn-primary auth-button"
            disabled={submitting}
          >
            {submitting ? (
              "Creating Account..."
            ) : (
              <>
                <UserPlus size={18} />
                Create Account
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <footer className="auth-footer">
          <p>
            Already have an account?{" "}
            <Link to="/login">Login</Link>
          </p>

          <p className="back-home">
            <Link to="/">Back to Home</Link>
          </p>
        </footer>

      </section>
    </main>
  );
}

export default Register;
