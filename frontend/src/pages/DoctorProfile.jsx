import { Link } from "react-router-dom";
import {
  ArrowLeft,
  UserRound,
  Mail,
  Phone,
  Stethoscope,
  GraduationCap,
  ShieldCheck,
  BriefcaseMedical,
  CalendarDays,
} from "lucide-react";
import useAuth from "../hooks/useAuth";
import "./DoctorProfile.css";

function DoctorProfile() {
  const { user } = useAuth();

  const doctorName =
    user?.fullName || user?.name || user?.username || "Doctor";

  const doctorEmail = user?.email || "Email not available";
  const doctorPhone =
    user?.phone || user?.phoneNumber || user?.mobile || "Phone not available";
  const specialization =
    user?.specialization || user?.speciality || "Not provided";
  const qualification =
    user?.qualification || user?.degree || "Not provided";
  const experience =
    user?.experience !== undefined && user?.experience !== null
      ? `${user.experience} years`
      : "Not provided";

  const profileDetails = [
    {
      label: "Full Name",
      value: doctorName,
      icon: UserRound,
    },
    {
      label: "Email Address",
      value: doctorEmail,
      icon: Mail,
    },
    {
      label: "Phone Number",
      value: doctorPhone,
      icon: Phone,
    },
    {
      label: "Specialization",
      value: specialization,
      icon: Stethoscope,
    },
    {
      label: "Qualification",
      value: qualification,
      icon: GraduationCap,
    },
    {
      label: "Experience",
      value: experience,
      icon: BriefcaseMedical,
    },
  ];

  return (
    <main className="doctor-profile-page">
      <header className="doctor-profile-header">
        <Link to="/doctor-dashboard" className="doctor-profile-back">
          <ArrowLeft size={18} />
          <span>Back to Dashboard</span>
        </Link>

        <div className="doctor-profile-heading">
          <h1>My Profile</h1>
          <p>View your personal and professional information.</p>
        </div>
      </header>

      <section className="doctor-profile-card">
        <div className="doctor-profile-banner" />

        <div className="doctor-profile-intro">
          <div className="doctor-profile-avatar">
            {doctorName.charAt(0).toUpperCase()}
          </div>

          <h2>{doctorName}</h2>
          <p className="doctor-profile-role">Doctor</p>

          <span className="doctor-profile-badge">
            <ShieldCheck size={16} />
            Doctor Account
          </span>
        </div>

        <div className="doctor-profile-divider" />

        <section className="doctor-profile-information">
          <div className="doctor-profile-section-heading">
            <div className="doctor-profile-heading-icon">
              <UserRound size={20} />
            </div>

            <div>
              <h3>Personal Information</h3>
              <p>Your account details</p>
            </div>
          </div>

          <div className="doctor-profile-details-grid">
            {profileDetails.map((detail) => {
              const Icon = detail.icon;

              return (
                <div className="doctor-profile-detail" key={detail.label}>
                  <div className="doctor-profile-detail-icon">
                    <Icon size={19} />
                  </div>

                  <div className="doctor-profile-detail-content">
                    <span>{detail.label}</span>
                    <strong>{detail.value}</strong>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className="doctor-profile-note">
          <CalendarDays size={18} />
          <p>
            Profile information is displayed from your logged-in account.
            To change these details, a profile-edit feature and backend API
            may be required.
          </p>
        </div>
      </section>
    </main>
  );
}

export default DoctorProfile;