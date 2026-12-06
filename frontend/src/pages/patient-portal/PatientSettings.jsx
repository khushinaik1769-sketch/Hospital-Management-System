
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Settings,
  Bell,
  Shield,
  Lock,
  Eye,
  EyeOff,
  Save,
  ArrowLeft,
  CheckCircle,
} from "lucide-react";
import "./PatientSettings.css";

const PatientSettings = () => {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState({
    appointments: true,
    prescriptions: true,
    reports: false,
    reminders: true,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleNotificationChange = (key) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (password || confirmPassword) {
      if (password.length < 6) {
        setMessage("Password must contain at least 6 characters.");
        return;
      }

      if (password !== confirmPassword) {
        setMessage("Passwords do not match.");
        return;
      }

      setMessage(
        "Password validation successful. Connect your change-password API to update it."
      );
      return;
    }

    localStorage.setItem(
      "patient_notification_settings",
      JSON.stringify(notifications)
    );

    setMessage("Notification preferences saved successfully!");
  };

  return (
    <div className="patient-settings-page">
      <div className="settings-header">
        <button
          className="settings-back-btn"
          onClick={() => navigate("/patient-dashboard")}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="settings-heading">
          <div className="settings-heading-icon">
            <Settings size={27} />
          </div>
          <div>
            <h1>Account Settings</h1>
            <p>Manage your account preferences and security.</p>
          </div>
        </div>
      </div>

      {message && (
        <div className="settings-message">
          <CheckCircle size={18} />
          {message}
        </div>
      )}

      <form onSubmit={handleSave}>
        <div className="settings-card">
          <div className="settings-card-title">
            <Bell size={21} />
            <div>
              <h2>Notification Preferences</h2>
              <p>Choose which notifications you want to receive.</p>
            </div>
          </div>

          {[
            {
              key: "appointments",
              title: "Appointment Updates",
              description: "Receive appointment booking and status updates.",
            },
            {
              key: "prescriptions",
              title: "Prescription Updates",
              description: "Get notifications about new prescriptions.",
            },
            {
              key: "reports",
              title: "Medical Reports",
              description: "Receive updates when medical reports are available.",
            },
            {
              key: "reminders",
              title: "Appointment Reminders",
              description: "Get reminders about upcoming appointments.",
            },
          ].map((item) => (
            <div className="settings-option" key={item.key}>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <label className="settings-switch">
                <input
                  type="checkbox"
                  checked={notifications[item.key]}
                  onChange={() => handleNotificationChange(item.key)}
                />
                <span className="settings-slider"></span>
              </label>
            </div>
          ))}
        </div>

        <div className="settings-card">
          <div className="settings-card-title">
            <Shield size={21} />
            <div>
              <h2>Security Settings</h2>
              <p>Keep your account secure with a strong password.</p>
            </div>
          </div>

          <div className="settings-password-field">
            <label>New Password</label>
            <div className="settings-input-wrap">
              <Lock size={18} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="settings-eye-btn"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="settings-password-field">
            <label>Confirm New Password</label>
            <div className="settings-input-wrap">
              <Lock size={18} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="settings-save-area">
          <button type="submit" className="settings-save-btn">
            <Save size={18} />
            Save Preferences
          </button>
        </div>
      </form>
    </div>
  );
};

export default PatientSettings;
