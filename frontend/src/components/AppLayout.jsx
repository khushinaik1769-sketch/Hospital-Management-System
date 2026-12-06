
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  CheckCircle2,
  ClipboardList,
  RefreshCw,
  Eye,
  Plus,
  Users,
} from "lucide-react";

import { getAppointments } from "../services/api";
import useAuth from "../hooks/useAuth";

function DoctorDashboard() {
  const { user } = useAuth();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const loadAppointments = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await getAppointments();
      const data = response.data;

      const list = Array.isArray(data)
        ? data
        : data?.appointments ??
          data?.data?.appointments ??
          data?.data?.data ??
          data?.data;

      setAppointments(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error("Appointment loading error:", err);
      setError("Unable to load appointments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const today = new Date().toDateString();

  const getStatus = (appointment) =>
    (appointment.status || "pending").toLowerCase();

  const todayAppointments = appointments.filter((item) => {
    if (!item.appointmentDate) return false;

    return (
      new Date(item.appointmentDate).toDateString() === today
    );
  });

  const upcomingAppointments = appointments.filter((item) => {
    if (!item.appointmentDate) return false;

    return (
      new Date(item.appointmentDate) >= new Date() &&
      !["completed", "cancelled"].includes(getStatus(item))
    );
  });

  const completedAppointments = appointments.filter(
    (item) => getStatus(item) === "completed"
  );

  const filteredAppointments = appointments.filter((item) => {
    const name =
      item.patient?.fullName ||
      item.patient?.name ||
      item.patientName ||
      "";

    return name.toLowerCase().includes(search.toLowerCase());
  });

  const displayName =
    user?.fullName || user?.name || "Doctor";

  return (
    <div className="doctor-content">
      <section className="doctor-welcome-panel">
        <div>
          <span className="doctor-label">
            YOUR MEDICAL WORKSPACE
          </span>

          <h1>Welcome back, Dr. {displayName}!</h1>

          <p>
            Here is your appointment overview for today.
          </p>
        </div>

        <div className="doctor-welcome-actions">
          <button
            type="button"
            className="doctor-secondary-btn"
            onClick={loadAppointments}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>

          <Link
            to="/appointments/book"
            className="doctor-primary-btn"
          >
            <Plus size={17} />
            Book Appointment
          </Link>
        </div>
      </section>

      {/* Statistics */}
      <section className="doctor-stats">
        <article className="doctor-stat">
          <div className="doctor-stat-top">
            <span>Today's Appointments</span>
            <span className="doctor-stat-icon blue">
              <CalendarDays size={21} />
            </span>
          </div>
          <h2>{todayAppointments.length}</h2>
          <p>Scheduled for today</p>
        </article>

        <article className="doctor-stat">
          <div className="doctor-stat-top">
            <span>Total Appointments</span>
            <span className="doctor-stat-icon purple">
              <ClipboardList size={21} />
            </span>
          </div>
          <h2>{appointments.length}</h2>
          <p>Appointments available in the system</p>
        </article>

        <article className="doctor-stat">
          <div className="doctor-stat-top">
            <span>Upcoming</span>
            <span className="doctor-stat-icon orange">
              <Clock size={21} />
            </span>
          </div>
          <h2>{upcomingAppointments.length}</h2>
          <p>Not completed or cancelled</p>
        </article>

        <article className="doctor-stat">
          <div className="doctor-stat-top">
            <span>Completed</span>
            <span className="doctor-stat-icon green">
              <CheckCircle2 size={21} />
            </span>
          </div>
          <h2>{completedAppointments.length}</h2>
          <p>Marked as completed</p>
        </article>
      </section>

      {/* Schedule and status */}
      <section className="doctor-middle">
        <article className="doctor-panel doctor-schedule">
          <div className="doctor-panel-title">
            <div>
              <h2>Today's Schedule</h2>
              <p>Your appointments at a glance</p>
            </div>

            <span className="doctor-today-badge">Today</span>
          </div>

          {loading && (
            <div className="doctor-empty">
              Loading appointments...
            </div>
          )}

          {!loading && error && (
            <div className="doctor-error">
              {error}
              <button onClick={loadAppointments} type="button">
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && todayAppointments.length === 0 && (
            <div className="doctor-empty">
              <CalendarDays size={32} />
              <p>No appointments scheduled for today.</p>
            </div>
          )}

          {!loading && !error && todayAppointments.length > 0 && (
            <div className="doctor-schedule-list">
              {todayAppointments.slice(0, 6).map((item) => (
                <div className="doctor-schedule-row" key={item._id}>
                  <div className="doctor-time">
                    <Clock size={15} />
                    {item.appointmentTime || "Time N/A"}
                  </div>

                  <div className="doctor-patient">
                    <span className="doctor-patient-avatar">
                      {(
                        item.patient?.fullName ||
                        item.patient?.name ||
                        item.patientName ||
                        "P"
                      ).charAt(0).toUpperCase()}
                    </span>

                    <div>
                      <strong>
                        {item.patient?.fullName ||
                          item.patient?.name ||
                          item.patientName ||
                          "Patient"}
                      </strong>
                      <small>
                        {item.status || "Pending"}
                      </small>
                    </div>
                  </div>

                  <Link
                    to={`/appointments/${item._id}`}
                    className="doctor-view-link"
                  >
                    View
                  </Link>
                </div>
              ))}
            </div>
          )}
        </article>

        <article className="doctor-panel doctor-status-panel">
          <div className="doctor-panel-title">
            <div>
              <h2>Appointment Status</h2>
              <p>Summary of loaded appointments</p>
            </div>
          </div>

          <div className="doctor-donut-area">
            <div className="doctor-donut">
              <div>
                <strong>{appointments.length}</strong>
                <span>Total</span>
              </div>
            </div>
          </div>

          <div className="doctor-legend">
            <div>
              <span className="dot blue-dot" />
              Completed
              <strong>{completedAppointments.length}</strong>
            </div>

            <div>
              <span className="dot purple-dot" />
              Upcoming
              <strong>{upcomingAppointments.length}</strong>
            </div>

            <div>
              <span className="dot gray-dot" />
              Pending
              <strong>
                {appointments.filter(
                  (item) => getStatus(item) === "pending"
                ).length}
              </strong>
            </div>
          </div>
        </article>
      </section>

      {/* Appointments table */}
      <section className="doctor-panel doctor-table-panel">
        <div className="doctor-panel-title">
          <div>
            <h2>Appointments & Patients</h2>
            <p>Search patients and view appointment details</p>
          </div>

          <Link to="/appointments" className="doctor-all-link">
            View All
          </Link>
        </div>

        <label className="doctor-table-search">
          <Users size={17} />
          <input
            type="search"
            placeholder="Search by patient name..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        {loading && (
          <div className="doctor-empty">Loading appointments...</div>
        )}

        {!loading && error && (
          <div className="doctor-error">{error}</div>
        )}

        {!loading && !error && (
          <div className="doctor-table-scroll">
            <table className="doctor-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Appointment Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredAppointments.slice(0, 10).map((item) => (
                  <tr key={item._id}>
                    <td>
                      {item.patient?.fullName ||
                        item.patient?.name ||
                        item.patientName ||
                        "Patient"}
                    </td>

                    <td>
                      {item.appointmentDate
                        ? new Date(
                            item.appointmentDate
                          ).toLocaleDateString()
                        : "N/A"}
                    </td>

                    <td>{item.appointmentTime || "N/A"}</td>

                    <td>
                      <span
                        className={`doctor-status-badge ${getStatus(item)}`}
                      >
                        {item.status || "Pending"}
                      </span>
                    </td>

                    <td>
                      <Link
                        to={`/appointments/${item._id}`}
                        className="doctor-view-link"
                      >
                        <Eye size={15} />
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredAppointments.length === 0 && (
              <div className="doctor-empty">
                No matching appointments found.
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

export default DoctorDashboard;
