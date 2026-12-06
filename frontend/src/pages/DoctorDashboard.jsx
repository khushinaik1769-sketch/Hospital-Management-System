import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  HeartPulse,
  LayoutDashboard,
  CalendarDays,
  Users,
  Stethoscope,
  ClipboardList,
  MessageSquare,
  CircleHelp,
  Search,
  Bell,
  Settings,
  RefreshCw,
  Clock,
  CheckCircle2,
  Plus,
  UserRound,
} from "lucide-react";
import { getAppointments } from "../services/api";
import useAuth from "../hooks/useAuth";
import "./DoctorDashboard.css";

function DoctorDashboard() {
  const { user } = useAuth();
  const location = useLocation();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const doctorName =
    user?.fullName || user?.name || user?.username || "Doctor";

  const getId = (value) => {
    if (!value) return "";

    if (typeof value === "object") {
      return String(value._id || value.id || "");
    }

    return String(value);
  };

  const getDate = (item) =>
    item.appointmentDate ||
    item.date ||
    item.scheduledAt ||
    item.appointment?.date ||
    "";

  const getTime = (item) =>
    item.appointmentTime ||
    item.time ||
    item.scheduledTime ||
    item.appointment?.time ||
    "";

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
        throw new Error("Unexpected appointments response");
      }

      setAppointments(list);
    } catch (err) {
      console.error("Dashboard appointments error:", err);
      setError("Unable to load appointments. Please try again.");
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  const doctorId = getId(user?._id || user?.id || user?.userId);

  const myAppointments = useMemo(() => {
    if (!doctorId) return [];

    return appointments.filter((item) => {
      const assignedDoctor =
        item.doctor || item.doctorId || item.assignedDoctor;

      return getId(assignedDoctor) === doctorId;
    });
  }, [appointments, doctorId]);

  const todayAppointments = useMemo(() => {
    const now = new Date();

    return myAppointments
      .filter((item) => {
        const value = getDate(item);
        if (!value) return false;

        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return false;

        return (
          date.getFullYear() === now.getFullYear() &&
          date.getMonth() === now.getMonth() &&
          date.getDate() === now.getDate()
        );
      })
      .sort((a, b) =>
        String(getTime(a)).localeCompare(String(getTime(b)))
      );
  }, [myAppointments]);

  const getStatus = (item) =>
    String(item.status || "Pending").toLowerCase();

  const isCancelled = (item) =>
    ["cancelled", "canceled", "rejected"].includes(getStatus(item));

  const isCompleted = (item) => getStatus(item) === "completed";

  const upcomingCount = myAppointments.filter(
    (item) => !isCancelled(item) && !isCompleted(item) && !todayAppointments.includes(item)
  ).length;

  const completedCount = myAppointments.filter(isCompleted).length;

  const formatTime = (item) => {
    const value = getTime(item);
    if (!value) return "Time not set";

    const match = String(value).match(/^(\d{1,2}):(\d{2})/);
    if (!match) return String(value);

    const date = new Date();
    date.setHours(Number(match[1]), Number(match[2]), 0, 0);

    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const sidebarItems = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      path: "/doctor-dashboard",
    },
    {
      label: "Appointments",
      icon: CalendarDays,
      path: "/doctor-appointments",
    },
    {
      label: "My Patients",
      icon: Users,
      path: "/doctor-patients",
    },
    {
  label: "Medical Records",
  icon: Stethoscope,
  path: "/doctor-medical-records",
},
    {
      label: "Prescriptions",
      icon: ClipboardList,
      path: "/doctor-prescriptions",
    },
    {
      label: "Messages",
      icon: MessageSquare,
      path: "/doctor-messages",
    },
    {
      label: "Help",
      icon: CircleHelp,
      path: "/doctor-help",
    },
    {
  label: "Availability",
  icon: Clock,
  path: "/doctor-availability",
},
  ];

  return (
    <div className="doctor-dashboard">
      <aside className="doctor-sidebar">
        <Link
          to="/doctor-dashboard"
          className="doctor-brand"
          title="Medicare"
          aria-label="Dashboard"
        >
          <HeartPulse size={28} />
        </Link>

        <nav className="doctor-sidebar-nav">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <Link
                key={item.label}
                to={item.path}
                className={`doctor-sidebar-link ${
                  active ? "active" : ""
                }`}
                title={item.label}
                aria-label={item.label}
              >
                <Icon size={21} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <Link
          to="/doctor-profile"
          className="doctor-sidebar-profile"
          title="My Profile"
          aria-label="My Profile"
        >
          {doctorName.charAt(0).toUpperCase()}
        </Link>
      </aside>

      <main className="doctor-dashboard-main">
        <header className="doctor-topbar">
          <Link to="/doctor-dashboard" className="doctor-topbar-brand">
            <HeartPulse size={22} />
            <span>MEDICARE</span>
          </Link>

          <form
            className="doctor-search"
            onSubmit={(event) => {
              event.preventDefault();
              window.location.href = "/doctor-patients";
            }}
          >
            <Search size={19} />
            <input type="search" placeholder="Search patients..." />
          </form>

          <div className="doctor-topbar-actions">
            <Link
              to="/doctor-appointments"
              className="doctor-action-button"
            >
              <Plus size={17} />
              Appointment
            </Link>

            <Link
              to="/doctor-patients"
              className="doctor-icon-button"
              title="My Patients"
              aria-label="My Patients"
            >
              <Users size={19} />
            </Link>

            <Link
              to="/doctor-appointments"
              className="doctor-icon-button"
              title="Notifications and appointments"
              aria-label="Notifications"
            >
              <Bell size={19} />
            </Link>

           <Link
  to="/doctor-settings"
  className="doctor-icon-button"
  title="Settings"
  aria-label="Settings"
>
  <Settings size={19} />
</Link>
<Link
  to="/doctor-notifications"
  className="doctor-icon-button"
  title="Notifications"
  aria-label="Notifications"
>
  <Bell size={19} />
</Link>

            <Link
              to="/doctor-profile"
              className="doctor-topbar-avatar"
              title="My Profile"
              aria-label="My Profile"
            >
              {doctorName.charAt(0).toUpperCase()}
            </Link>
          </div>
        </header>

        <section className="doctor-dashboard-content">
          <div className="doctor-welcome">
            <div>
              <span className="doctor-eyebrow">
                YOUR MEDICAL WORKSPACE
              </span>
              <h1>Welcome back, Dr. {doctorName}!</h1>
              <p>Here is your appointment overview for today.</p>
            </div>

            <div className="doctor-welcome-actions">
              <button
                type="button"
                className="doctor-refresh-button"
                onClick={loadAppointments}
                disabled={loading}
              >
                <RefreshCw size={17} />
                Refresh
              </button>

              <Link
                to="/doctor-appointments"
                className="doctor-book-button"
              >
                <Plus size={18} />
                View Appointments
              </Link>
            </div>
          </div>

          {error && (
            <div className="doctor-dashboard-error">
              <span>{error}</span>
              <button type="button" onClick={loadAppointments}>
                Retry
              </button>
            </div>
          )}

          <div className="doctor-stats-grid">
            <article className="doctor-stat-card">
              <div className="doctor-stat-top">
                <span>Today's Appointments</span>
                <div className="doctor-stat-icon blue">
                  <CalendarDays size={21} />
                </div>
              </div>
              <strong>{loading ? "—" : todayAppointments.length}</strong>
              <p>Scheduled for today</p>
            </article>

            <article className="doctor-stat-card">
              <div className="doctor-stat-top">
                <span>Total Appointments</span>
                <div className="doctor-stat-icon purple">
                  <ClipboardList size={21} />
                </div>
              </div>
              <strong>{loading ? "—" : myAppointments.length}</strong>
              <p>Appointments assigned to you</p>
            </article>

            <article className="doctor-stat-card">
              <div className="doctor-stat-top">
                <span>Upcoming</span>
                <div className="doctor-stat-icon orange">
                  <Clock size={21} />
                </div>
              </div>
              <strong>{loading ? "—" : upcomingCount}</strong>
              <p>Not completed or cancelled</p>
            </article>

            <article className="doctor-stat-card">
              <div className="doctor-stat-top">
                <span>Completed</span>
                <div className="doctor-stat-icon green">
                  <CheckCircle2 size={21} />
                </div>
              </div>
              <strong>{loading ? "—" : completedCount}</strong>
              <p>Marked as completed</p>
            </article>
          </div>

          <div className="doctor-dashboard-panels">
            <section className="doctor-panel doctor-schedule-panel">
              <div className="doctor-panel-heading">
                <div>
                  <h2>Today's Schedule</h2>
                  <p>Your appointments at a glance</p>
                </div>
                <span className="doctor-today-label">Today</span>
              </div>

              <div className="doctor-schedule-table-head">
                <span>Time</span>
                <span>Patient</span>
                <span>Status</span>
              </div>

              {loading ? (
                <div className="doctor-empty-state">
                  <RefreshCw size={28} />
                  <p>Loading appointments...</p>
                </div>
              ) : todayAppointments.length === 0 ? (
                <div className="doctor-empty-state">
                  <CalendarDays size={36} />
                  <p>No appointments found for today.</p>
                  <span>
                    Today's appointments will appear here when available.
                  </span>
                </div>
              ) : (
                <div className="doctor-schedule-list">
                  {todayAppointments.slice(0, 6).map((item, index) => (
                    <div
                      className="doctor-schedule-row"
                      key={item._id || item.id || index}
                    >
                      <span className="doctor-schedule-time">
                        {formatTime(item)}
                      </span>

                      <div className="doctor-schedule-patient">
                        <div className="doctor-patient-avatar">
                          <UserRound size={18} />
                        </div>
                        <span>{getPatientName(item)}</span>
                      </div>

                      <span
                        className={`doctor-status status-${getStatus(item).replace(
                          /[^a-z0-9-]/g,
                          ""
                        )}`}
                      >
                        {item.status || "Pending"}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <Link
                to="/doctor-appointments"
                className="doctor-view-all-link"
              >
                View all appointments →
              </Link>
            </section>

            <section className="doctor-panel doctor-assistant-panel">
              <div className="doctor-panel-heading">
                <div>
                  <h2>Doctor Assistant</h2>
                  <p>Your medical workspace</p>
                </div>
                <CircleHelp size={20} />
              </div>

              <div className="doctor-assistant-symbol">
                <HeartPulse size={43} />
              </div>

              <h3>Welcome back!</h3>
              <p className="doctor-assistant-description">
                Here's your appointment overview for today,
                <br />
                Dr. {doctorName}.
              </p>

              <div className="doctor-reminder">
                <div className="doctor-reminder-avatar">
                  {doctorName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <strong>Daily reminder</strong>
                  <p>
                    You have {loading ? "—" : upcomingCount} upcoming
                    appointments.
                  </p>
                </div>
              </div>

              <Link
                to="/doctor-appointments"
                className="doctor-review-link"
              >
                Review schedule →
              </Link>

              <Link
                to="/doctor-profile"
                className="doctor-profile-link"
              >
                View my profile
              </Link>
            </section>
          </div>
        </section>
      </main>
    </div>
  );
}

export default DoctorDashboard;