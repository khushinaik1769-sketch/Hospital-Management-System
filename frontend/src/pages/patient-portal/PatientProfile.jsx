
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  Phone,
  CalendarDays,
  Hash,
  Activity,
  Stethoscope,
  ArrowLeft,
  RefreshCw,
} from "lucide-react";
import API from "../../services/api";
import "./PatientProfile.css";

const PatientProfile = () => {
  const navigate = useNavigate();

  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/patients/me");

      const patientData =
        response.data?.data || response.data?.patient;

      if (!patientData) {
        throw new Error("Patient profile data not found.");
      }

      setPatient(patientData);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to load patient profile."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const getInitials = () => {
    if (!patient) return "P";

    return `${patient.firstName?.[0] || ""}${
      patient.lastName?.[0] || ""
    }`.toUpperCase();
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) return "Not available";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="patient-profile-loading">
        <div className="profile-spinner"></div>
        <p>Loading your profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="patient-profile-page">
        <div className="profile-error">
          <h2>Unable to Load Profile</h2>
          <p>{error}</p>
          <button onClick={fetchProfile}>
            <RefreshCw size={17} /> Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="patient-profile-page">
      <button
        className="profile-back-btn"
        onClick={() => navigate("/patient-dashboard")}
      >
        <ArrowLeft size={18} /> Back to Dashboard
      </button>

      <div className="profile-page-heading">
        <h1>My Profile</h1>
        <p>View your personal and medical account information.</p>
      </div>

      <div className="profile-main-card">
        <div className="profile-avatar">
          {getInitials()}
        </div>

        <div className="profile-main-info">
          <h2>
            {patient.firstName} {patient.lastName}
          </h2>
          <p>Patient ID: {patient.patientId || "Not available"}</p>
          <span className="profile-status">
            {patient.status || "Active"}
          </span>
        </div>
      </div>

      <div className="profile-details-card">
        <div className="profile-card-heading">
          <UserRound size={21} />
          <h2>Personal Information</h2>
        </div>

        <div className="profile-details-grid">
          <div className="profile-detail">
            <Mail size={19} />
            <div>
              <span>Email Address</span>
              <strong>{patient.email || "Not available"}</strong>
            </div>
          </div>

          <div className="profile-detail">
            <Phone size={19} />
            <div>
              <span>Phone Number</span>
              <strong>{patient.phone || "Not available"}</strong>
            </div>
          </div>

          <div className="profile-detail">
            <Hash size={19} />
            <div>
              <span>Patient ID</span>
              <strong>{patient.patientId || "Not available"}</strong>
            </div>
          </div>

          <div className="profile-detail">
            <CalendarDays size={19} />
            <div>
              <span>Registration Date</span>
              <strong>{formatDate(patient.createdAt)}</strong>
            </div>
          </div>

          <div className="profile-detail">
            <Activity size={19} />
            <div>
              <span>Account Status</span>
              <strong>{patient.status || "Not available"}</strong>
            </div>
          </div>

          <div className="profile-detail">
            <Stethoscope size={19} />
            <div>
              <span>Assigned Doctor</span>
              <strong>
                {patient.assignedDoctor
                  ? `${patient.assignedDoctor.firstName || ""} ${
                      patient.assignedDoctor.lastName || ""
                    }`.trim()
                  : "Not assigned"}
              </strong>
            </div>
          </div>
        </div>
      </div>

      <div className="profile-info-note">
        <Activity size={19} />
        <p>
          Your personal information is managed by the hospital.
          Contact hospital reception if any information needs correction.
        </p>
      </div>
    </div>
  );
};

export default PatientProfile;
