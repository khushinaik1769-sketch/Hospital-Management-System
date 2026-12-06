
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Search,
  RefreshCw,
  Eye,
  Plus,
  Clock,
  Filter,
} from "lucide-react";
import { getAppointments } from "../../services/api";
import ReceptionistSidebar from "./ReceptionistSidebar";
import ReceptionistNavbar from "./ReceptionistNavbar";
import "./ReceptionistAppointments.css";

const ReceptionistAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAppointments();

      const data =
        response?.data?.appointments ||
        response?.data?.data ||
        response?.data ||
        [];

      setAppointments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Appointments fetch error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to load appointments. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const getPatientName = (appointment) => {
    const patient = appointment.patient;

    if (!patient) return "N/A";

    return (
      patient.fullName ||
      `${patient.firstName || ""} ${patient.lastName || ""}`.trim() ||
      patient.name ||
      "N/A"
    );
  };

  const getDoctorName = (appointment) => {
    const doctor = appointment.doctor;

    if (!doctor) return "N/A";

    return (
      doctor.fullName ||
      `${doctor.firstName || ""} ${doctor.lastName || ""}`.trim() ||
      doctor.name ||
      "N/A"
    );
  };

  const getAppointmentDate = (appointment) => {
    if (!appointment.appointmentDate) return "N/A";

    const date = new Date(appointment.appointmentDate);

    if (Number.isNaN(date.getTime())) return "N/A";

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const filteredAppointments = useMemo(() => {
    return appointments.filter((appointment) => {
      const patientName = getPatientName(appointment).toLowerCase();
      const doctorName = getDoctorName(appointment).toLowerCase();
      const appointmentId = String(appointment._id || "").toLowerCase();
      const status = String(appointment.status || "").toLowerCase();

      const searchMatch =
        patientName.includes(search.toLowerCase()) ||
        doctorName.includes(search.toLowerCase()) ||
        appointmentId.includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "all" || status === statusFilter;

      let dateMatch = true;

      if (dateFilter && appointment.appointmentDate) {
        const appointmentDate = new Date(appointment.appointmentDate);
        const selectedDate = new Date(`${dateFilter}T00:00:00`);

        dateMatch =
          !Number.isNaN(appointmentDate.getTime()) &&
          appointmentDate.toDateString() === selectedDate.toDateString();
      }

      return searchMatch && statusMatch && dateMatch;
    });
  }, [appointments, search, statusFilter, dateFilter]);

  const getStatusClass = (status) => {
    const value = String(status || "pending").toLowerCase();

    if (value === "completed") return "status-completed";
    if (value === "cancelled" || value === "canceled")
      return "status-cancelled";
    if (value === "confirmed") return "status-confirmed";

    return "status-pending";
  };

  return (
    <div className="receptionist-layout">
      <ReceptionistSidebar />

      <div className="receptionist-main">
        <ReceptionistNavbar />

        <main className="receptionist-appointments-page">
          <div className="appointments-heading">
            <div>
              <h1>Appointments</h1>
              <p>Manage and view patient appointments</p>
            </div>

            <Link to="/appointments/book" className="appointment-add-btn">
              <Plus size={18} />
              Book Appointment
            </Link>
          </div>

          <div className="appointment-summary-card">
            <div className="appointment-summary-icon">
              <CalendarDays size={25} />
            </div>
            <div>
              <span>Total Appointments</span>
              <h2>{appointments.length}</h2>
            </div>
          </div>

          <section className="appointments-content-card">
            <div className="appointments-toolbar">
              <div className="appointment-search">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search patient, doctor or ID..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="appointment-filters">
                <div className="appointment-filter">
                  <Filter size={17} />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                <input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  aria-label="Filter by appointment date"
                />

                <button
                  className="appointment-refresh-btn"
                  onClick={fetchAppointments}
                  title="Refresh appointments"
                >
                  <RefreshCw size={17} />
                </button>
              </div>
            </div>

            {error && <div className="appointment-error">{error}</div>}

            {loading ? (
              <div className="appointment-message">Loading appointments...</div>
            ) : filteredAppointments.length === 0 ? (
              <div className="appointment-empty">
                <CalendarDays size={38} />
                <h3>No appointments found</h3>
                <p>Try changing your search or filter.</p>
              </div>
            ) : (
              <div className="appointments-table-wrapper">
                <table className="appointments-table">
                  <thead>
                    <tr>
                      <th>Patient</th>
                      <th>Doctor</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredAppointments.map((appointment) => (
                      <tr key={appointment._id}>
                        <td>
                          <strong>{getPatientName(appointment)}</strong>
                          <small>
                            {appointment.patient?.email || "Patient"}
                          </small>
                        </td>

                        <td>{getDoctorName(appointment)}</td>

                        <td>{getAppointmentDate(appointment)}</td>

                        <td>
                          <span className="appointment-time">
                            <Clock size={14} />
                            {appointment.appointmentTime ||
                              appointment.timeSlot ||
                              "N/A"}
                          </span>
                        </td>

                        <td>
                          <span
                            className={`appointment-status ${getStatusClass(
                              appointment.status
                            )}`}
                          >
                            {appointment.status || "Pending"}
                          </span>
                        </td>

                        <td>
                          <Link
                            to={`/appointments/${appointment._id}`}
                            className="appointment-view-btn"
                            title="View appointment"
                          >
                            <Eye size={17} />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="appointments-footer">
              Showing {filteredAppointments.length} of {appointments.length} appointments
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default ReceptionistAppointments;
