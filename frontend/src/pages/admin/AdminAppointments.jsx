
import React, { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Search,
  RefreshCw,
  Clock,
  Users,
  Stethoscope,
  Trash2,
  Pencil,
  Eye,
  Filter,
  AlertCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  getAppointments,
  updateAppointment,
  deleteAppointment,
} from "../../services/api";
import "./AdminAppointments.css";

function AdminAppointments() {
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [updatingId, setUpdatingId] = useState("");

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAppointments();
      const result = response.data;

      const list = Array.isArray(result.data)
        ? result.data
        : Array.isArray(result)
        ? result
        : [];

      setAppointments(list);
    } catch (err) {
      console.error("Fetch appointments error:", err);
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

  const filteredAppointments = useMemo(() => {
    return appointments.filter((appointment) => {
      const patientName = [
        appointment.patient?.firstName,
        appointment.patient?.lastName,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const doctorName = [
        appointment.doctor?.firstName,
        appointment.doctor?.lastName,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const query = search.toLowerCase();

      const matchesSearch =
        patientName.includes(query) ||
        doctorName.includes(query) ||
        (appointment.appointmentId || "").toLowerCase().includes(query) ||
        (appointment.reason || "").toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" ||
        appointment.status?.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [appointments, search, statusFilter]);

  const handleStatusChange = async (appointment, newStatus) => {
    try {
      setUpdatingId(appointment._id);
      setError("");

      await updateAppointment(appointment._id, {
        status: newStatus,
      });

      setAppointments((previous) =>
        previous.map((item) =>
          item._id === appointment._id
            ? { ...item, status: newStatus }
            : item
        )
      );
    } catch (err) {
      console.error("Update appointment error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to update appointment status."
      );
    } finally {
      setUpdatingId("");
    }
  };

  const handleDelete = async (appointment) => {
    const confirmed = window.confirm(
      `Delete appointment ${appointment.appointmentId || ""}?`
    );

    if (!confirmed) return;

    try {
      await deleteAppointment(appointment._id);

      setAppointments((previous) =>
        previous.filter((item) => item._id !== appointment._id)
      );

      window.alert("Appointment deleted successfully.");
    } catch (err) {
      console.error("Delete appointment error:", err);
      window.alert(
        err.response?.data?.message ||
          "Unable to delete appointment."
      );
    }
  };

  const getStatusClass = (status) => {
    switch ((status || "").toLowerCase()) {
      case "confirmed":
        return "confirmed";
      case "completed":
        return "completed";
      case "cancelled":
        return "cancelled";
      default:
        return "scheduled";
    }
  };

  const totalAppointments = appointments.length;
  const scheduledCount = appointments.filter(
    (item) => item.status === "Scheduled"
  ).length;
  const confirmedCount = appointments.filter(
    (item) => item.status === "Confirmed"
  ).length;
  const completedCount = appointments.filter(
    (item) => item.status === "Completed"
  ).length;

  return (
    <div className="admin-appointments-page">
      {/* Page Header */}
      <div className="appointments-page-header">
        <div>
          <span className="appointments-eyebrow">
            ADMIN MANAGEMENT
          </span>
          <h1>Appointment Management</h1>
          <p>Manage patient appointments and doctor schedules.</p>
        </div>

        <button
          className="appointments-refresh-btn"
          onClick={fetchAppointments}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="appointments-stats-grid">
        <div className="appointment-stat-card">
          <div className="appointment-stat-icon blue">
            <CalendarDays size={23} />
          </div>
          <div>
            <p>Total Appointments</p>
            <h2>{loading ? "..." : totalAppointments}</h2>
          </div>
        </div>

        <div className="appointment-stat-card">
          <div className="appointment-stat-icon orange">
            <Clock size={23} />
          </div>
          <div>
            <p>Scheduled</p>
            <h2>{loading ? "..." : scheduledCount}</h2>
          </div>
        </div>

        <div className="appointment-stat-card">
          <div className="appointment-stat-icon green">
            <Users size={23} />
          </div>
          <div>
            <p>Confirmed</p>
            <h2>{loading ? "..." : confirmedCount}</h2>
          </div>
        </div>

        <div className="appointment-stat-card">
          <div className="appointment-stat-icon purple">
            <Stethoscope size={23} />
          </div>
          <div>
            <p>Completed</p>
            <h2>{loading ? "..." : completedCount}</h2>
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="appointments-error">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {/* Main Panel */}
      <div className="appointments-panel">
        <div className="appointments-panel-heading">
          <div>
            <h2>All Appointments</h2>
            <p>
              Showing {filteredAppointments.length} of {appointments.length}{" "}
              appointments
            </p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="appointments-toolbar">
          <div className="appointments-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search patient, doctor or appointment ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="appointments-filter">
            <Filter size={17} />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="appointments-loading">
            <RefreshCw size={28} className="appointments-spinner" />
            <p>Loading appointments...</p>
          </div>
        ) : filteredAppointments.length === 0 ? (
          <div className="appointments-empty">
            <CalendarDays size={45} />
            <h3>No Appointments Found</h3>
            <p>There are no appointments matching your search.</p>
            <button
              onClick={() => {
                setSearch("");
                setStatusFilter("All");
              }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="appointments-table-wrapper">
            <table className="appointments-table">
              <thead>
                <tr>
                  <th>Appointment ID</th>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Department</th>
                  <th>Date & Time</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredAppointments.map((appointment) => (
                  <tr key={appointment._id}>
                    <td>
                      <span className="appointment-id">
                        {appointment.appointmentId || "N/A"}
                      </span>
                    </td>

                    <td>
                      <div className="appointment-person">
                        <div className="appointment-avatar patient">
                          {appointment.patient?.firstName
                            ?.charAt(0)
                            ?.toUpperCase() || "P"}
                        </div>
                        <div>
                          <strong>
                            {appointment.patient?.firstName || "Unknown"}{" "}
                            {appointment.patient?.lastName || ""}
                          </strong>
                          <small>
                            {appointment.patient?.patientId || "Patient"}
                          </small>
                        </div>
                      </div>
                    </td>

                    <td>
                      <div className="appointment-person">
                        <div className="appointment-avatar doctor">
                          {appointment.doctor?.firstName
                            ?.charAt(0)
                            ?.toUpperCase() || "D"}
                        </div>
                        <div>
                          <strong>
                            Dr. {appointment.doctor?.firstName || "Unknown"}{" "}
                            {appointment.doctor?.lastName || ""}
                          </strong>
                          <small>
                            {appointment.doctor?.specialization || "Doctor"}
                          </small>
                        </div>
                      </div>
                    </td>

                    <td>
                      {appointment.department?.name || "N/A"}
                    </td>

                    <td>
                      <div className="appointment-date-cell">
                        <strong>
                          {appointment.appointmentDate
                            ? new Date(
                                appointment.appointmentDate
                              ).toLocaleDateString("en-IN")
                            : "N/A"}
                        </strong>
                        <small>
                          {appointment.appointmentTime || "Time not set"}
                        </small>
                      </div>
                    </td>

                    <td>
                      <div className="appointment-status-control">
                        <span
                          className={`appointment-status ${getStatusClass(
                            appointment.status
                          )}`}
                        >
                          {appointment.status || "Scheduled"}
                        </span>

                        <select
                          aria-label="Change appointment status"
                          value={appointment.status || "Scheduled"}
                          disabled={updatingId === appointment._id}
                          onChange={(e) =>
                            handleStatusChange(
                              appointment,
                              e.target.value
                            )
                          }
                        >
                          <option value="Scheduled">Scheduled</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </div>
                    </td>

                    <td>
                      <div className="appointment-actions">
                        <button
                          className="appointment-action view"
                          title="View Appointment"
                          onClick={() =>
                            navigate(`/appointments/${appointment._id}`)
                          }
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          className="appointment-action edit"
                          title="Edit Appointment"
                          onClick={() =>
                            navigate(
                              `/appointments/edit/${appointment._id}`
                            )
                          }
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          className="appointment-action delete"
                          title="Delete Appointment"
                          onClick={() => handleDelete(appointment)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminAppointments;
