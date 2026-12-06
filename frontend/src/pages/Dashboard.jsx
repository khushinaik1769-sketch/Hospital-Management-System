
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  CalendarDays,
  UserPlus,
  Clock,
  RefreshCw,
  UserRound,
  Stethoscope,
  ClipboardList,
  Plus,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { getAppointments } from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getId = (value) => {
    if (!value) return "";
    if (typeof value === "object") {
      return String(value._id || value.id || "");
    }
    return String(value);
  };

  const getPatientName = (item) => {
    const patient = item.patient;

    if (patient && typeof patient === "object") {
      return (
        patient.fullName ||
        patient.name ||
        patient.username ||
        item.patientName ||
        "Patient"
      );
    }

    return item.patientName || "Patient";
  };

  const getDoctorName = (item) => {
    const doctor = item.doctor || item.doctorId || item.assignedDoctor;

    if (doctor && typeof doctor === "object") {
      return (
        doctor.fullName ||
        doctor.name ||
        doctor.username ||
        "Doctor"
      );
    }

    return item.doctorName || "Doctor";
  };

  const getAppointmentDate = (item) =>
    item.appointmentDate ||
    item.date ||
    item.scheduledAt ||
    item.appointment?.date ||
    "";

  const getAppointmentTime = (item) =>
    item.appointmentTime ||
    item.time ||
    item.scheduledTime ||
    item.appointment?.time ||
    "";

  const getStatus = (item) =>
    String(item.status || "Pending").toLowerCase();

  const loadAppointments = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAppointments();
      const data = response?.data;

      const list = Array.isArray(data)
        ? data
        : data?.appointments ??
          data?.data?.appointments ??
          data?.data?.data ??
          data?.data ??
          [];

      if (!Array.isArray(list)) {
        throw new Error("Invalid appointments response");
      }

      setAppointments(list);
    } catch (err) {
      console.error("Dashboard loading error:", err);
      setError(
        "Dashboard data could not be loaded. Please check your backend connection."
      );
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  const today = new Date();

  const todayAppointments = useMemo(() => {
    return appointments.filter((item) => {
      const value = getAppointmentDate(item);
      if (!value) return false;

      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return false;

      return (
        date.getFullYear() === today.getFullYear() &&
        date.getMonth() === today.getMonth() &&
        date.getDate() === today.getDate()
      );
    });
  }, [appointments]);

  const newPatientsToday = useMemo(() => {
    const patientIds = new Set();

    todayAppointments.forEach((item) => {
      const patientId = getId(item.patient);

      if (patientId) {
        patientIds.add(patientId);
      }
    });

    return patientIds.size;
  }, [todayAppointments]);

  const pendingAppointments = useMemo(
    () =>
      appointments.filter((item) =>
        ["pending", "scheduled"].includes(getStatus(item))
      ),
    [appointments]
  );

  const recentAppointments = useMemo(() => {
    return [...appointments]
      .sort((a, b) => {
        const dateA = new Date(getAppointmentDate(a) || 0).getTime();
        const dateB = new Date(getAppointmentDate(b) || 0).getTime();

        return dateB - dateA;
      })
      .slice(0, 6);
  }, [appointments]);

  const formatDate = (value) => {
    if (!value) return "Not set";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (value) => {
    if (!value) return "Not set";

    const match = String(value).match(/^(\d{1,2}):(\d{2})/);

    if (!match) return String(value);

    const date = new Date();
    date.setHours(Number(match[1]), Number(match[2]), 0, 0);

    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const stats = [
    {
      title: "Total Appointments",
      value: appointments.length,
      description: "All available appointment records",
      icon: CalendarDays,
      color: "blue",
      path: "/appointments",
    },
    {
      title: "Today's Appointments",
      value: todayAppointments.length,
      description: "Scheduled for today",
      icon: CalendarDays,
      color: "purple",
      path: "/appointments",
    },
    {
      title: "New Patients Today",
      value: newPatientsToday,
      description: "Patients with appointments today",
      icon: UserPlus,
      color: "green",
      path: "/patients",
    },
    {
      title: "Pending Appointments",
      value: pendingAppointments.length,
      description: "Awaiting confirmation or action",
      icon: Clock,
      color: "orange",
      path: "/appointments",
    },
  ];

  const quickActions = [
    {
      title: "Add Patient",
      description: "Register a new patient",
      icon: UserPlus,
      path: "/patients/add",
      color: "blue",
    },
    {
      title: "Book Appointment",
      description: "Schedule a patient visit",
      icon: CalendarDays,
      path: "/appointments/book",
      color: "purple",
    },
    {
      title: "View Patients",
      description: "Find patient information",
      icon: Users,
      path: "/patients",
      color: "green",
    },
    {
      title: "View Doctors",
      description: "Check doctor information",
      icon: Stethoscope,
      path: "/doctors",
      color: "orange",
    },
  ];

  return (
    <main className="reception-dashboard">
      <section className="reception-welcome">
        <div>
          <span className="reception-eyebrow">
            HOSPITAL MANAGEMENT
          </span>

          <h1>Receptionist Dashboard</h1>

          <p>
            Manage patients, appointments and daily hospital activities.
          </p>
        </div>

        <button
          type="button"
          className="reception-refresh-button"
          onClick={loadAppointments}
          disabled={loading}
        >
          <RefreshCw size={17} className={loading ? "reception-spinning" : ""} />
          Refresh
        </button>
      </section>

      {error && (
        <div className="reception-error">
          <AlertCircle size={20} />
          <span>{error}</span>
          <button type="button" onClick={loadAppointments}>
            Retry
          </button>
        </div>
      )}

      <section className="reception-stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Link
              to={stat.path}
              className="reception-stat-card"
              key={stat.title}
            >
              <div className="reception-stat-heading">
                <span>{stat.title}</span>
                <div className={`reception-stat-icon ${stat.color}`}>
                  <Icon size={22} />
                </div>
              </div>

              <strong>
                {loading ? "—" : stat.value}
              </strong>

              <p>{stat.description}</p>
            </Link>
          );
        })}
      </section>

      <section className="reception-section">
        <div className="reception-section-heading">
          <div>
            <h2>Quick Actions</h2>
            <p>Frequently used receptionist tasks</p>
          </div>
        </div>

        <div className="reception-quick-grid">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                to={action.path}
                className="reception-quick-card"
                key={action.title}
              >
                <div className={`reception-quick-icon ${action.color}`}>
                  <Icon size={23} />
                </div>

                <div className="reception-quick-text">
                  <h3>{action.title}</h3>
                  <p>{action.description}</p>
                </div>

                <ArrowRight
                  size={18}
                  className="reception-quick-arrow"
                />
              </Link>
            );
          })}
        </div>
      </section>

      <section className="reception-section reception-appointments-section">
        <div className="reception-section-heading">
          <div>
            <h2>Recent Appointments</h2>
            <p>Latest appointment records</p>
          </div>

          <Link to="/appointments" className="reception-view-all">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="reception-table-wrapper">
          <table className="reception-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Details</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="reception-table-message">
                    Loading appointments...
                  </td>
                </tr>
              ) : recentAppointments.length === 0 ? (
                <tr>
                  <td colSpan="6" className="reception-table-message">
                    <ClipboardList size={28} />
                    <span>No appointments found.</span>
                    <Link to="/appointments/book">
                      <Plus size={15} /> Book Appointment
                    </Link>
                  </td>
                </tr>
              ) : (
                recentAppointments.map((item, index) => {
                  const status = getStatus(item);
                  const id = item._id || item.id;

                  return (
                    <tr key={id || index}>
                      <td>
                        <div className="reception-patient-cell">
                          <div className="reception-patient-avatar">
                            <UserRound size={18} />
                          </div>
                          <span>{getPatientName(item)}</span>
                        </div>
                      </td>

                      <td>{getDoctorName(item)}</td>
                      <td>{formatDate(getAppointmentDate(item))}</td>
                      <td>{formatTime(getAppointmentTime(item))}</td>

                      <td>
                        <span
                          className={`reception-status status-${status.replace(
                            /[^a-z0-9-]/g,
                            ""
                          )}`}
                        >
                          {item.status || "Pending"}
                        </span>
                      </td>

                      <td>
                        {id ? (
                          <Link
                            to={`/appointments/${id}`}
                            className="reception-details-link"
                          >
                            View
                          </Link>
                        ) : (
                          <span>—</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      <footer className="reception-dashboard-footer">
        <span>Hospital Management System</span>
        <span>
          <Users size={15} /> Reception Workspace
        </span>
      </footer>
    </main>
  );
}

export default Dashboard;
