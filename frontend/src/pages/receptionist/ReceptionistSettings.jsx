
import React, { useState } from "react";
import {
  Settings,
  Bell,
  Mail,
  MessageSquare,
  Moon,
  Sun,
  ShieldCheck,
  Save,
  RotateCcw,
} from "lucide-react";
import ReceptionistSidebar from "./ReceptionistSidebar";
import ReceptionistNavbar from "./ReceptionistNavbar";
import "./ReceptionistSettings.css";

const ReceptionistSettings = () => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    appointmentAlerts: true,
    patientUpdates: true,
    smsNotifications: false,
    darkMode: false,
  });

  const [message, setMessage] = useState("");

  const handleToggle = (name) => {
    setSettings((previous) => ({
      ...previous,
      [name]: !previous[name],
    }));
    setMessage("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    // Demo only: connect a backend settings API to persist these preferences.
    setMessage(
      "Your preferences have been updated in this session. Backend integration is required to save them permanently."
    );
  };

  const handleReset = () => {
    setSettings({
      emailNotifications: true,
      appointmentAlerts: true,
      patientUpdates: true,
      smsNotifications: false,
      darkMode: false,
    });
    setMessage("");
  };

  return (
    <div className="receptionist-layout">
      <ReceptionistSidebar />

      <div className="receptionist-main">
        <ReceptionistNavbar />

        <main className="receptionist-settings-page">
          <div className="settings-heading">
            <div className="settings-heading-icon">
              <Settings size={25} />
            </div>
            <div>
              <h1>Settings</h1>
              <p>Manage your account preferences</p>
            </div>
          </div>

          <form onSubmit={handleSave}>
            <section className="settings-section">
              <div className="settings-section-heading">
                <Bell size={20} />
                <div>
                  <h3>Notification Preferences</h3>
                  <p>Choose which notifications you want to receive.</p>
                </div>
              </div>

              <div className="settings-option">
                <div className="settings-option-info">
                  <Mail size={19} />
                  <div>
                    <h4>Email Notifications</h4>
                    <p>Receive hospital updates through email.</p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.emailNotifications}
                  className={`settings-switch ${
                    settings.emailNotifications ? "enabled" : ""
                  }`}
                  onClick={() => handleToggle("emailNotifications")}
                >
                  <span />
                </button>
              </div>

              <div className="settings-option">
                <div className="settings-option-info">
                  <Bell size={19} />
                  <div>
                    <h4>Appointment Alerts</h4>
                    <p>Receive reminders about patient appointments.</p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.appointmentAlerts}
                  className={`settings-switch ${
                    settings.appointmentAlerts ? "enabled" : ""
                  }`}
                  onClick={() => handleToggle("appointmentAlerts")}
                >
                  <span />
                </button>
              </div>

              <div className="settings-option">
                <div className="settings-option-info">
                  <MessageSquare size={19} />
                  <div>
                    <h4>Patient Updates</h4>
                    <p>Receive updates about new patient registrations.</p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.patientUpdates}
                  className={`settings-switch ${
                    settings.patientUpdates ? "enabled" : ""
                  }`}
                  onClick={() => handleToggle("patientUpdates")}
                >
                  <span />
                </button>
              </div>

              <div className="settings-option">
                <div className="settings-option-info">
                  <MessageSquare size={19} />
                  <div>
                    <h4>SMS Notifications</h4>
                    <p>Receive important alerts through SMS.</p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.smsNotifications}
                  className={`settings-switch ${
                    settings.smsNotifications ? "enabled" : ""
                  }`}
                  onClick={() => handleToggle("smsNotifications")}
                >
                  <span />
                </button>
              </div>
            </section>

            <section className="settings-section">
              <div className="settings-section-heading">
                {settings.darkMode ? (
                  <Moon size={20} />
                ) : (
                  <Sun size={20} />
                )}
                <div>
                  <h3>Appearance</h3>
                  <p>Choose your preferred display mode.</p>
                </div>
              </div>

              <div className="settings-option">
                <div className="settings-option-info">
                  <Moon size={19} />
                  <div>
                    <h4>Dark Mode Preference</h4>
                    <p>Save your preferred theme setting.</p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.darkMode}
                  className={`settings-switch ${
                    settings.darkMode ? "enabled" : ""
                  }`}
                  onClick={() => handleToggle("darkMode")}
                >
                  <span />
                </button>
              </div>
            </section>

            <section className="settings-section security-section">
              <div className="settings-section-heading">
                <ShieldCheck size={20} />
                <div>
                  <h3>Account Security</h3>
                  <p>Keep your hospital account secure.</p>
                </div>
              </div>

              <div className="security-info">
                <ShieldCheck size={22} />
                <div>
                  <strong>Role-Based Access</strong>
                  <p>
                    Your receptionist account has access according to the
                    permissions assigned by the hospital administrator.
                  </p>
                </div>
              </div>
            </section>

            {message && (
              <div className="settings-success-message">{message}</div>
            )}

            <div className="settings-form-actions">
              <button
                type="button"
                className="settings-reset-btn"
                onClick={handleReset}
              >
                <RotateCcw size={17} />
                Reset
              </button>

              <button type="submit" className="settings-save-btn">
                <Save size={17} />
                Save Settings
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};

export default ReceptionistSettings;
