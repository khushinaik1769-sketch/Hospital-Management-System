
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Bell,
  Check,
  Globe,
  Moon,
  Save,
  Settings,
  ShieldCheck,
  Sun,
  UserRound,
} from "lucide-react";
import useAuth from "../hooks/useAuth";
import "./DoctorSettings.css";

const DEFAULT_SETTINGS = {
  emailNotifications: true,
  appointmentReminders: true,
  messageNotifications: true,
  language: "English",
  theme: "light",
};

function DoctorSettings() {
  const { user } = useAuth();

  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("doctor-settings");

      if (stored) {
        setSettings({
          ...DEFAULT_SETTINGS,
          ...JSON.parse(stored),
        });
      }
    } catch (error) {
      console.error("Unable to load doctor settings:", error);
    }
  }, []);

  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));
    setSaved(false);
  };

  const handleSave = (event) => {
    event.preventDefault();

    try {
      localStorage.setItem("doctor-settings", JSON.stringify(settings));
      setSaved(true);
    } catch (error) {
      console.error("Unable to save doctor settings:", error);
      setSaved(false);
    }
  };

  const doctorName =
    user?.fullName || user?.name || user?.username || "Doctor";

  return (
    <div className="doctor-settings-page">
      <header className="doctor-settings-header">
        <Link to="/doctor-dashboard" className="settings-back-link">
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="settings-heading">
          <div className="settings-heading-icon">
            <Settings size={25} />
          </div>

          <div>
            <h1>Settings</h1>
            <p>Manage your medical workspace preferences.</p>
          </div>
        </div>
      </header>

      <form className="doctor-settings-form" onSubmit={handleSave}>
        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-section-icon">
              <UserRound size={21} />
            </div>
            <div>
              <h2>Account Information</h2>
              <p>Your current doctor account</p>
            </div>
          </div>

          <div className="settings-account">
            <div className="settings-avatar">
              {doctorName.charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>Dr. {doctorName}</strong>
              <p>{user?.email || "Email not available"}</p>
              <Link to="/doctor-profile">View profile</Link>
            </div>
          </div>
        </section>

        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-section-icon">
              <Bell size={21} />
            </div>
            <div>
              <h2>Notifications</h2>
              <p>Choose which reminders you want to enable</p>
            </div>
          </div>

          <div className="settings-options">
            <label className="settings-option">
              <div>
                <strong>Email Notifications</strong>
                <p>Receive updates about your account by email.</p>
              </div>
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={(event) =>
                  updateSetting("emailNotifications", event.target.checked)
                }
              />
            </label>

            <label className="settings-option">
              <div>
                <strong>Appointment Reminders</strong>
                <p>Enable reminders for your appointments.</p>
              </div>
              <input
                type="checkbox"
                checked={settings.appointmentReminders}
                onChange={(event) =>
                  updateSetting("appointmentReminders", event.target.checked)
                }
              />
            </label>

            <label className="settings-option">
              <div>
                <strong>Message Notifications</strong>
                <p>Enable notifications for new messages.</p>
              </div>
              <input
                type="checkbox"
                checked={settings.messageNotifications}
                onChange={(event) =>
                  updateSetting("messageNotifications", event.target.checked)
                }
              />
            </label>
          </div>
        </section>

        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-section-icon">
              <Globe size={21} />
            </div>
            <div>
              <h2>Appearance and Language</h2>
              <p>Customize your dashboard preferences</p>
            </div>
          </div>

          <div className="settings-field">
            <label htmlFor="settings-language">Language</label>
            <select
              id="settings-language"
              value={settings.language}
              onChange={(event) =>
                updateSetting("language", event.target.value)
              }
            >
              <option value="English">English</option>
              <option value="Marathi">Marathi</option>
              <option value="Hindi">Hindi</option>
            </select>
          </div>

          <div className="settings-theme-options">
            <button
              type="button"
              className={`settings-theme-button ${
                settings.theme === "light" ? "selected" : ""
              }`}
              onClick={() => updateSetting("theme", "light")}
            >
              <Sun size={21} />
              <span>Light theme</span>
              {settings.theme === "light" && <Check size={18} />}
            </button>

            <button
              type="button"
              className={`settings-theme-button ${
                settings.theme === "dark" ? "selected" : ""
              }`}
              onClick={() => updateSetting("theme", "dark")}
            >
              <Moon size={21} />
              <span>Dark theme</span>
              {settings.theme === "dark" && <Check size={18} />}
            </button>
          </div>

          <p className="settings-note">
            Your theme preference is saved, but it will not change the
            dashboard appearance until theme support is connected.
          </p>
        </section>

        <section className="settings-card settings-security-card">
          <div className="settings-card-heading">
            <div className="settings-section-icon">
              <ShieldCheck size={21} />
            </div>
            <div>
              <h2>Security</h2>
              <p>Manage your account securely</p>
            </div>
          </div>

          <div className="settings-security-content">
            <div>
              <strong>Account protection</strong>
              <p>Keep your login credentials private.</p>
            </div>
            <Link to="/doctor-profile">View account</Link>
          </div>
        </section>

        <div className="settings-save-area">
          {saved && (
            <span className="settings-saved-message">
              <Check size={17} />
              Settings saved successfully!
            </span>
          )}

          <button type="submit" className="settings-save-button">
            <Save size={18} />
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}

export default DoctorSettings;
