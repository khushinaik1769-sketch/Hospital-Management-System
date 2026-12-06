
import React, { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  ShieldCheck,
  Save,
  RefreshCw,
} from "lucide-react";

import ReceptionistSidebar from "./ReceptionistSidebar";
import ReceptionistNavbar from "./ReceptionistNavbar";
import useAuth from "../../hooks/useAuth";
import "./ReceptionistProfile.css";

const ReceptionistProfile = () => {
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "receptionist",
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName || "",
        email: user.email || "",
        phone: user.phone || "",
        role: user.role || "receptionist",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage(
      "Profile details updated in the form. Connect the profile update API to save changes permanently."
    );
  };

  const handleReset = () => {
    setFormData({
      fullName: user?.fullName || "",
      email: user?.email || "",
      phone: user?.phone || "",
      role: user?.role || "receptionist",
    });

    setMessage("");
  };

  return (
    <div className="receptionist-layout">
      <ReceptionistSidebar />

      <div className="receptionist-main">
        <ReceptionistNavbar />

        <main className="receptionist-profile-page">
          <div className="profile-page-heading">
            <h1>My Profile</h1>
            <p>View and manage your account information</p>
          </div>

          <section className="receptionist-profile-card">
            <div className="profile-cover">
              <div className="profile-avatar">
                <UserRound size={42} />
              </div>
            </div>

            <div className="profile-user-heading">
              <h2>{formData.fullName || "Receptionist"}</h2>

              <span>
                <ShieldCheck size={15} />
                {formData.role}
              </span>
            </div>

            <form className="profile-form" onSubmit={handleSubmit}>
              <h3>Personal Information</h3>

              <div className="profile-form-grid">
                <div className="profile-form-group">
                  <label>Full Name</label>

                  <div className="profile-input-wrapper">
                    <UserRound size={17} />

                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                </div>

                <div className="profile-form-group">
                  <label>Email Address</label>

                  <div className="profile-input-wrapper">
                    <Mail size={17} />

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="profile-form-group">
                  <label>Phone Number</label>

                  <div className="profile-input-wrapper">
                    <Phone size={17} />

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>

                <div className="profile-form-group">
                  <label>Role</label>

                  <div className="profile-input-wrapper">
                    <ShieldCheck size={17} />

                    <input
                      type="text"
                      value={formData.role}
                      readOnly
                    />
                  </div>
                </div>
              </div>

              {message && (
                <div className="profile-message">
                  {message}
                </div>
              )}

              <div className="profile-form-actions">
                <button
                  type="button"
                  className="profile-reset-btn"
                  onClick={handleReset}
                >
                  <RefreshCw size={17} />
                  Reset
                </button>

                <button
                  type="submit"
                  className="profile-save-btn"
                >
                  <Save size={17} />
                  Save Changes
                </button>
              </div>
            </form>
          </section>
        </main>
      </div>
    </div>
  );
};

export default ReceptionistProfile;
