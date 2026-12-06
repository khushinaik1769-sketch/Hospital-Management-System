
import React, { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  CalendarDays,
  MapPin,
  Droplets,
  IdCard,
  Users,
  ShieldCheck,
  RefreshCw,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "./MyProfile.css";

function MyProfile() {
  const navigate = useNavigate();

  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Patient Profile
  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/patients/me");

      const patientData =
        response.data?.data ||
        response.data?.patient ||
        response.data;

      setPatient(patientData);
    } catch (err) {
      console.error("Patient Profile Error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load your profile. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // Format Date
  const formatDate = (date) => {
    if (!date) return "Not provided";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not provided";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  // Reusable Profile Field
  const ProfileField = ({ icon: Icon, label, value }) => (
    <div className="profile-field">
      <div className="profile-field-icon">
        <Icon size={19} />
      </div>

      <div className="profile-field-content">
        <span>{label}</span>
        <strong>{value || "Not provided"}</strong>
      </div>
    </div>
  );

  // Loading State
  if (loading) {
    return (
      <div className="my-profile-page">
        <div className="profile-loading">
          <div className="profile-spinner"></div>
          <p>Loading your profile...</p>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="my-profile-page">
        <div className="profile-error">
          <AlertCircle size={35} />

          <h3>Profile Not Available</h3>
          <p>{error}</p>

          <button onClick={fetchProfile}>
            <RefreshCw size={17} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // No Profile
  if (!patient) {
    return (
      <div className="my-profile-page">
        <div className="profile-error">
          <UserRound size={35} />
          <h3>No Patient Profile Found</h3>
          <p>Please contact the hospital reception.</p>
        </div>
      </div>
    );
  }

  const fullName =
    `${patient.firstName || ""} ${patient.lastName || ""}`.trim() ||
    patient.name ||
    "Patient";

  return (
    <div className="my-profile-page">

      {/* Page Header */}
      <div className="my-profile-header">
        <div>
          <span className="profile-eyebrow">
            PATIENT PORTAL
          </span>

          <h1>My Profile</h1>

          <p>
            View your personal and medical information.
          </p>
        </div>

        <button
          className="profile-refresh-btn"
          onClick={fetchProfile}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* Profile Overview */}
      <div className="profile-overview-card">

        <div className="profile-avatar">
          <UserRound size={45} />
        </div>

        <div className="profile-overview-info">
          <h2>{fullName}</h2>

          <p>
            Patient ID: {patient.patientId || "Not assigned"}
          </p>

          <span className="profile-status">
            <ShieldCheck size={15} />
            Patient Account
          </span>
        </div>

      </div>

      {/* Personal Information */}
      <section className="profile-section">

        <div className="profile-section-heading">
          <UserRound size={21} />
          <h2>Personal Information</h2>
        </div>

        <div className="profile-fields-grid">

          <ProfileField
            icon={UserRound}
            label="Full Name"
            value={fullName}
          />

          <ProfileField
            icon={Mail}
            label="Email Address"
            value={patient.email}
          />

          <ProfileField
            icon={Phone}
            label="Phone Number"
            value={patient.phone}
          />

          <ProfileField
            icon={Users}
            label="Gender"
            value={patient.gender}
          />

          <ProfileField
            icon={CalendarDays}
            label="Date of Birth"
            value={formatDate(patient.dateOfBirth)}
          />

          <ProfileField
            icon={IdCard}
            label="Patient ID"
            value={patient.patientId}
          />

        </div>
      </section>

      {/* Medical Information */}
      <section className="profile-section">

        <div className="profile-section-heading">
          <Droplets size={21} />
          <h2>Medical Information</h2>
        </div>

        <div className="profile-fields-grid">

          <ProfileField
            icon={Droplets}
            label="Blood Group"
            value={patient.bloodGroup}
          />

          <ProfileField
            icon={UserRound}
            label="Assigned Doctor"
            value={
              typeof patient.assignedDoctor === "object"
                ? patient.assignedDoctor?.name ||
                  `${patient.assignedDoctor?.firstName || ""} ${
                    patient.assignedDoctor?.lastName || ""
                  }`.trim()
                : patient.assignedDoctor
            }
          />

        </div>
      </section>

      {/* Address Information */}
      <section className="profile-section">

        <div className="profile-section-heading">
          <MapPin size={21} />
          <h2>Address Information</h2>
        </div>

        <div className="profile-fields-grid">

          <ProfileField
            icon={MapPin}
            label="Address"
            value={patient.address}
          />

          <ProfileField
            icon={MapPin}
            label="City"
            value={patient.city}
          />

          <ProfileField
            icon={MapPin}
            label="State"
            value={patient.state}
          />

          <ProfileField
            icon={IdCard}
            label="Postal Code"
            value={patient.zipCode || patient.pincode}
          />

        </div>
      </section>

      {/* Emergency Contact */}
      <section className="profile-section">

        <div className="profile-section-heading">
          <Phone size={21} />
          <h2>Emergency Contact</h2>
        </div>

        <div className="profile-fields-grid">

          <ProfileField
            icon={UserRound}
            label="Contact Person"
            value={patient.emergencyContactName}
          />

          <ProfileField
            icon={Phone}
            label="Emergency Phone"
            value={patient.emergencyContactPhone}
          />

        </div>
      </section>

      {/* Footer Actions */}
      <div className="profile-footer">
        <button
          className="profile-back-btn"
          onClick={() => navigate("/patient-dashboard")}
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </button>
      </div>

    </div>
  );
}

export default MyProfile;
