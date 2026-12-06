
import React, { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  Users,
  FileText,
  Pill,
  CreditCard,
  Activity,
  UserRound,
  Search,
  Bell,
  ArrowRight,
  RefreshCw,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "./PatientDashboard.css";

const getArray = (response) => {
  const data = response?.data;
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.appointments)) return data.appointments;
  if (Array.isArray(data?.doctors)) return data.doctors;
  return [];
};

const formatDate = (date) => {
  if (!date) return "Date not available";

  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return "Date not available";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const getStatusClass = (status = "") => {
  const value = status.toLowerCase();

  if (["confirmed", "completed", "approved"].includes(value)) {
    return "status-success";
  }

  if (["pending", "scheduled"].includes(value)) {
    return "status-pending";
  }

  if (["cancelled", "rejected"].includes(value)) {
    return "status-danger";
  }

  return "status-default";
};

function PatientDashboard() {
  const navigate = useNavigate();

  const [patient, setPatient] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [userResponse, profileResponse, appointmentResponse] =
        await Promise.allSettled([
          API.get("/auth/me"),
          API.get("/patients/me"),
          API.get("/appointments"),
        ]);

      if (userResponse.status === "fulfilled") {
        const userData = userResponse.value.data?.user ||
          userResponse.value.data?.data ||
          userResponse.value.data;

        setPatient(userData);
      }

      if (profileResponse.status === "fulfilled") {
        const profileData = profileResponse.value.data?.patient ||
          profileResponse.value.data?.data ||
          profileResponse.value.data;

        if (profileData && typeof profileData === "object") {
          setPatient((previous) => ({
            ...(previous || {}),
            ...profileData,
          }));
        }
      }

      if (appointmentResponse.status === "fulfilled") {
        setAppointments(getArray(appointmentResponse.value));
      }

      if (
        userResponse.status === "rejected" &&
        profileResponse.status === "rejected" &&
        appointmentResponse.status === "rejected"
      ) {
        setError("Unable to load dashboard. Please login again or try later.");
      }
    } catch (err) {
      console.error("Patient dashboard error:", err);
      setError("Something went wrong while loading your dashboard.");
    } finally {
      setLoading(false);
    }
  };

  const upcomingAppointments = appointments.filter((appointment) => {
    const date = new Date(
      appointment.appointmentDate || appointment.date
    );

    return (
      !Number.isNaN(date.getTime()) &&
      date >= new Date() &&
      !["cancelled", "completed", "rejected"].includes(
        String(appointment.status || "").toLowerCase()
      )
    );
  });

  const completedAppointments = appointments.filter(
    (appointment) =>
      String(appointment.status || "").toLowerCase() === "completed"
  );

  const stats = [
    {
      title: "Total Appointments",
      value: appointments.length,
      icon: CalendarDays,
      color: "blue",
      path: "/patient/appointments",
    },
    {
      title: "Upcoming Appointments",
      value: upcomingAppointments.length,
      icon: Clock,
      color: "green",
      path: "/patient/appointments",
    },
    {
      title: "Completed Visits",
      value: completedAppointments.length,
      icon: Activity,
      color: "purple",
      path: "/patient/appointment-history",
    },
    {
      title: "Medical Records",
      value: "View",
      icon: FileText,
      color: "orange",
      path: "/patient/medical-records",
    },
  ];

  const quickActions = [
    {
      title: "Book Appointment",
      description: "Schedule a visit with a doctor",
      icon: CalendarDays,
      path: "/patient/book-appointment",
      color: "blue",
    },
    {
      title: "Find a Doctor",
      description: "Search doctors and specialists",
      icon: Search,
      path: "/patient/find-doctor",
      color: "green",
    },
    {
      title: "Medical Records",
      description: "View your health records",
      icon: FileText,
      path: "/patient/medical-records",
      color: "purple",
    },
    {
      title: "Prescriptions",
      description: "Check your medicines",
      icon: Pill,
      path: "/patient/prescriptions",
      color: "orange",
    },
    {
      title: "My Bills",
      description: "View payment details",
      icon: CreditCard,
      path: "/patient/bills",
      color: "pink",
    },
    {
      title: "My Profile",
      description: "Manage your personal details",
      icon: UserRound,
      path: "/patient/profile",
      color: "teal",
    },
  ];

  if (loading) {
    return (
      <div className="patient-dashboard">
        <div className="patient-loading">
          <RefreshCw className="loading-icon" size={28} />
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const patientName =
    patient?.fullName ||
    `${patient?.firstName || ""} ${patient?.lastName || ""}`.trim() ||
    "Patient";

  return (
    <div className="patient-dashboard">
      <div className="patient-dashboard-header">
        <div>
          <p className="dashboard-greeting">Patient Portal</p>
          <h1>Welcome back, {patientName}!</h1>
          <p className="dashboard-subtitle">
            Manage your appointments and health information in one place.
          </p>
        </div>

        <button
          className="dashboard-refresh-btn"
          onClick={fetchDashboardData}
          type="button"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="dashboard-error">
          {error}
        </div>
      )}

      <div className="patient-welcome-card">
        <div className="welcome-card-content">
          <span className="welcome-label">YOUR HEALTH MATTERS</span>
          <h2>Take care of your health today.</h2>
          <p>
            Book appointments, connect with doctors and keep track of your
            medical journey.
          </p>

          <button
            type="button"
            onClick={() => navigate("/patient/book-appointment")}
          >
            Book an Appointment <ArrowRight size={17} />
          </button>
        </div>

        <div className="welcome-card-icon">
          <Activity size={76} />
        </div>
      </div>

      <section className="patient-stats-section">
        <div className="patient-section-heading">
          <div>
            <h2>Health Overview</h2>
            <p>Your healthcare activity at a glance</p>
          </div>
        </div>

        <div className="patient-stats-grid">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <button
                type="button"
                className="patient-stat-card"
                key={stat.title}
                onClick={() => navigate(stat.path)}
              >
                <div className={`patient-stat-icon ${stat.color}`}>
                  <Icon size={23} />
                </div>

                <div>
                  <p>{stat.title}</p>
                  <h3>{stat.value}</h3>
                </div>

                <ArrowRight className="stat-arrow" size={18} />
              </button>
            );
          })}
        </div>
      </section>

      <section className="patient-quick-section">
        <div className="patient-section-heading">
          <div>
            <h2>Quick Actions</h2>
            <p>Access your healthcare services</p>
          </div>
        </div>

        <div className="patient-quick-grid">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <button
                type="button"
                className="patient-quick-card"
                key={action.title}
                onClick={() => navigate(action.path)}
              >
                <div className={`quick-action-icon ${action.color}`}>
                  <Icon size={23} />
                </div>

                <div className="quick-action-text">
                  <h3>{action.title}</h3>
                  <p>{action.description}</p>
                </div>

                <ArrowRight size={18} className="quick-action-arrow" />
              </button>
            );
          })}
        </div>
      </section>

      <section className="patient-appointments-section">
        <div className="patient-section-heading">
          <div>
            <h2>Upcoming Appointments</h2>
            <p>Your scheduled doctor visits</p>
          </div>

          <button
            type="button"
            className="view-all-btn"
            onClick={() => navigate("/patient/appointments")}
          >
            View All <ArrowRight size={16} />
          </button>
        </div>

        {upcomingAppointments.length === 0 ? (
          <div className="patient-empty-state">
            <CalendarDays size={36} />
            <h3>No Upcoming Appointments</h3>
            <p>You don't have any upcoming appointments.</p>
            <button
              type="button"
              onClick={() => navigate("/patient/book-appointment")}
            >
              Book Appointment
            </button>
          </div>
        ) : (
          <div className="patient-appointment-list">
            {upcomingAppointments.slice(0, 5).map((appointment) => {
              const doctor =
                appointment.doctor?.fullName ||
                appointment.doctor?.name ||
                appointment.doctor?.firstName ||
                appointment.doctorName ||
                "Doctor";

              return (
                <div
                  className="patient-appointment-item"
                  key={appointment._id}
                >
                  <div className="appointment-doctor-icon">
                    <Users size={22} />
                  </div>

                  <div className="appointment-details">
                    <h3>
                      {doctor}
                    </h3>
                    <p>
                      {appointment.department?.name ||
                        appointment.department ||
                        appointment.reason ||
                        "Doctor Consultation"}
                    </p>
                  </div>

                  <div className="appointment-date">
                    <CalendarDays size={16} />
                    <span>
                      {formatDate(
                        appointment.appointmentDate || appointment.date
                      )}
                    </span>
                  </div>

                  <span
                    className={`appointment-status ${getStatusClass(
                      appointment.status
                    )}`}
                  >
                    {appointment.status || "Scheduled"}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <div className="patient-dashboard-bottom">
        <div className="patient-info-card">
          <div className="info-card-icon">
            <UserRound size={22} />
          </div>
          <div>
            <h3>Personal Information</h3>
            <p>{patient?.email || "Email not available"}</p>
            <p>{patient?.phone || "Phone not available"}</p>
            <button
              type="button"
              onClick={() => navigate("/patient/profile")}
            >
              View Profile <ArrowRight size={15} />
            </button>
          </div>
        </div>

        <div className="patient-info-card">
          <div className="info-card-icon notification-icon">
            <Bell size={22} />
          </div>
          <div>
            <h3>Need Help?</h3>
            <p>Contact our support team for assistance.</p>
            <button
              type="button"
              onClick={() => navigate("/patient/help")}
            >
              Get Support <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PatientDashboard;
