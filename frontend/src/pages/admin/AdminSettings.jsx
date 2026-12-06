
import React, { useState } from "react";
import {
  Settings,
  Building2,
  UserRound,
  Bell,
  ShieldCheck,
  Save,
  RotateCcw,
} from "lucide-react";
import "./AdminPages.css";

function AdminSettings() {
  const [hospital, setHospital] = useState({
    name: "City Care Hospital",
    email: "info@citycarehospital.com",
    phone: "9876543210",
    address: "Pune, Maharashtra",
    website: "www.citycarehospital.com",
  });

  const [profile, setProfile] = useState({
    name: "Hospital Admin",
    email: "admin@citycarehospital.com",
  });

  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    appointmentAlerts: true,
    billingAlerts: true,
    systemAlerts: true,
    twoFactor: false,
  });

  const [message, setMessage] = useState("");

  const handleHospitalChange = (event) => {
    setHospital({
      ...hospital,
      [event.target.name]: event.target.value,
    });
  };

  const handleProfileChange = (event) => {
    setProfile({
      ...profile,
      [event.target.name]: event.target.value,
    });
  };

  const togglePreference = (key) => {
    setPreferences((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  const saveSettings = (event) => {
    event.preventDefault();

    // Demo only: settings are saved in this page's state.
    setMessage("Settings updated in this session successfully.");

    setTimeout(() => setMessage(""), 3000);
  };

  const resetSettings = () => {
    if (!window.confirm("Reset settings to their default values?")) return;

    setHospital({
      name: "City Care Hospital",
      email: "info@citycarehospital.com",
      phone: "9876543210",
      address: "Pune, Maharashtra",
      website: "www.citycarehospital.com",
    });

    setProfile({
      name: "Hospital Admin",
      email: "admin@citycarehospital.com",
    });

    setPreferences({
      emailNotifications: true,
      appointmentAlerts: true,
      billingAlerts: true,
      systemAlerts: true,
      twoFactor: false,
    });

    setMessage("Default settings restored.");
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <span className="admin-eyebrow">ADMIN CONTROL PANEL</span>
          <h1>Settings</h1>
          <p>Manage hospital information and system preferences.</p>
        </div>

        <button className="admin-secondary-btn" onClick={resetSettings}>
          <RotateCcw size={16} /> Reset
        </button>
      </div>

      {message && <div className="admin-success-message">{message}</div>}

      <form onSubmit={saveSettings}>
        <section className="admin-panel admin-settings-section">
          <div className="admin-section-heading">
            <div className="admin-settings-title">
              <Building2 size={22} />
              <div>
                <h2>Hospital Information</h2>
                <p>Basic hospital details.</p>
              </div>
            </div>
          </div>

          <div className="admin-form-grid">
            {[
              ["name", "Hospital Name"],
              ["email", "Hospital Email"],
              ["phone", "Phone Number"],
              ["address", "Hospital Address"],
              ["website", "Website"],
            ].map(([key, label]) => (
              <label key={key}>
                {label}
                <input
                  name={key}
                  value={hospital[key]}
                  onChange={handleHospitalChange}
                  required
                />
              </label>
            ))}
          </div>
        </section>

        <section className="admin-panel admin-settings-section">
          <div className="admin-section-heading">
            <div className="admin-settings-title">
              <UserRound size={22} />
              <div>
                <h2>Admin Profile</h2>
                <p>Manage administrator account information.</p>
              </div>
            </div>
          </div>

          <div className="admin-form-grid">
            <label>
              Admin Name
              <input
                name="name"
                value={profile.name}
                onChange={handleProfileChange}
                required
              />
            </label>

            <label>
              Admin Email
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleProfileChange}
                required
              />
            </label>
          </div>
        </section>

        <section className="admin-panel admin-settings-section">
          <div className="admin-section-heading">
            <div className="admin-settings-title">
              <Bell size={22} />
              <div>
                <h2>Notification Preferences</h2>
                <p>Choose which alerts you want to receive.</p>
              </div>
            </div>
          </div>

          {[
            ["emailNotifications", "Email Notifications", "Receive updates through email."],
            ["appointmentAlerts", "Appointment Alerts", "Get appointment updates."],
            ["billingAlerts", "Billing Alerts", "Get payment and billing updates."],
            ["systemAlerts", "System Alerts", "Receive important system notifications."],
          ].map(([key, title, description]) => (
            <div className="admin-setting-row" key={key}>
              <div>
                <strong>{title}</strong>
                <p>{description}</p>
              </div>

              <button
                type="button"
                className={`admin-toggle ${preferences[key] ? "enabled" : ""}`}
                onClick={() => togglePreference(key)}
                aria-pressed={preferences[key]}
                aria-label={`Toggle ${title}`}
              >
                <span />
              </button>
            </div>
          ))}
        </section>

        <section className="admin-panel admin-settings-section">
          <div className="admin-section-heading">
            <div className="admin-settings-title">
              <ShieldCheck size={22} />
              <div>
                <h2>Security</h2>
                <p>Manage account security preferences.</p>
              </div>
            </div>
          </div>

          <div className="admin-setting-row">
            <div>
              <strong>Two-Factor Authentication</strong>
              <p>Enable an additional verification step for login.</p>
            </div>

            <button
              type="button"
              className={`admin-toggle ${preferences.twoFactor ? "enabled" : ""}`}
              onClick={() => togglePreference("twoFactor")}
              aria-pressed={preferences.twoFactor}
              aria-label="Toggle two-factor authentication"
            >
              <span />
            </button>
          </div>
        </section>

        <div className="admin-settings-actions">
          <button type="submit" className="admin-primary-btn">
            <Save size={17} /> Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}

export default AdminSettings;
