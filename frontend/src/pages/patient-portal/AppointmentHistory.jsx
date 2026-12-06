
import React, { useEffect, useMemo, useState } from "react";

import {
  CalendarDays,
  Clock,
  Search,
  RefreshCw,
  History,
  UserRound,
  Stethoscope,
  Filter,
  AlertCircle,
} from "lucide-react";

import API from "../../services/api";
import "./AppointmentHistory.css";

// Get appointments from API response
const getAppointments = (response) => {
  const data = response?.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.appointments)) return data.appointments;

  return [];
};

// Get patient profile from API response
const getPatientProfile = (response) => {
  return response?.data?.data || response?.data || null;
};

// Format date
const formatDate = (date) => {
  if (!date) return "Date unavailable";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "Date unavailable";
  }

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Format doctor name
const getDoctorName = (doctor) => {
  if (!doctor) return "Doctor";

  if (typeof doctor === "string") return "Doctor";

  if (doctor.fullName) return doctor.fullName;
  if (doctor.name) return doctor.name;

  return `${doctor.firstName || ""} ${doctor.lastName || ""}`.trim() || "Doctor";
};

// Get department name
const getDepartmentName = (department) => {
  if (!department) return "General";

  if (typeof department === "string") return "Department";

  return department.name || "General";
};

// Normalize status
const getStatus = (status = "") => {
  const value = String(status).toLowerCase();

  if (value === "completed") return "completed";
  if (value === "cancelled") return "cancelled";
  if (value === "confirmed") return "confirmed";
  if (value === "scheduled") return "scheduled";

  return "other";
};

function AppointmentHistory() {
  const [appointments, setAppointments] = useState([]);
  const [patient, setPatient] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Fetch logged-in patient and appointments
  const fetchAppointmentHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const [patientResponse, appointmentResponse] =
        await Promise.all([
          API.get("/patients/me"),
          API.get("/appointments"),
        ]);

      const patientData = getPatientProfile(patientResponse);
      const allAppointments = getAppointments(appointmentResponse);

      if (!patientData?._id) {
        throw new Error("Patient profile not found.");
      }

      setPatient(patientData);

      // Show only logged-in patient's appointments
      const patientAppointments = allAppointments.filter(
        (appointment) => {
          const appointmentPatient = appointment.patient;

          const appointmentPatientId =
            typeof appointmentPatient === "object"
              ? appointmentPatient?._id
              : appointmentPatient;

          return (
            String(appointmentPatientId) === String(patientData._id)
          );
        }
      );

      setAppointments(patientAppointments);
    } catch (err) {
      console.error("Appointment History Error:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to load appointment history. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointmentHistory();
  }, []);

  // Search and status filtering
  const filteredAppointments = useMemo(() => {
    return appointments.filter((appointment) => {
      const doctor = getDoctorName(appointment.doctor);
      const department = getDepartmentName(appointment.department);

      const searchText = `
        ${doctor}
        ${department}
        ${appointment.reason || ""}
        ${appointment.appointmentId || ""}
      `.toLowerCase();

      const matchesSearch = searchText.includes(
        search.toLowerCase()
      );

      const status = getStatus(appointment.status);

      const matchesStatus =
        statusFilter === "all" || status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [appointments, search, statusFilter]);

  // Summary counts
  const completedCount = appointments.filter(
    (item) => getStatus(item.status) === "completed"
  ).length;

  const cancelledCount = appointments.filter(
    (item) => getStatus(item.status) === "cancelled"
  ).length;

  const scheduledCount = appointments.filter(
    (item) => getStatus(item.status) === "scheduled"
  ).length;

  return (
    <div className="appointment-history-page">

      {/* Header */}
      <div className="history-header">
        <div>
          <div className="history-breadcrumb">
            Patient Portal / Appointment History
          </div>

          <h1>Appointment History</h1>

          <p>
            View your previous and upcoming doctor appointments.
          </p>

          {patient && (
            <p>
              Patient: {patient.firstName} {patient.lastName}
            </p>
          )}
        </div>

        <button
          type="button"
          className="history-refresh-btn"
          onClick={fetchAppointmentHistory}
          disabled={loading}
        >
          <RefreshCw
            size={16}
            className={loading ? "history-spinner" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Summary Cards */}
      <div className="history-summary-grid">

        <div className="history-summary-card">
          <div className="history-summary-icon blue">
            <History size={23} />
          </div>

          <div>
            <p>Total Appointments</p>
            <h3>{appointments.length}</h3>
          </div>
        </div>

        <div className="history-summary-card">
          <div className="history-summary-icon green">
            <CalendarDays size={23} />
          </div>

          <div>
            <p>Completed</p>
            <h3>{completedCount}</h3>
          </div>
        </div>

        <div className="history-summary-card">
          <div className="history-summary-icon red">
            <AlertCircle size={23} />
          </div>

          <div>
            <p>Cancelled</p>
            <h3>{cancelledCount}</h3>
          </div>
        </div>

        <div className="history-summary-card">
          <div className="history-summary-icon blue">
            <Clock size={23} />
          </div>

          <div>
            <p>Scheduled</p>
            <h3>{scheduledCount}</h3>
          </div>
        </div>

      </div>

      {/* Appointment History */}
      <div className="history-content-card">

        <div className="history-section-header">
          <div>
            <h2>My Appointments</h2>
            <p>Your appointment records</p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="history-filters">

          <div className="history-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search doctor, department or appointment..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="history-status-filter">
            <Filter size={17} />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="scheduled">Scheduled</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

        </div>

        {/* Error */}
        {error && (
          <div className="history-error">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="history-loading">
            <RefreshCw
              size={28}
              className="history-spinner"
            />
            <p>Loading appointment history...</p>
          </div>

        ) : filteredAppointments.length === 0 ? (

          /* Empty State */
          <div className="history-empty">
            <CalendarDays size={42} />

            <h3>No Appointments Found</h3>

            <p>
              {search || statusFilter !== "all"
                ? "Try changing your search or status filter."
                : "Your appointments will appear here."}
            </p>
          </div>

        ) : (

          /* Appointment Table */
          <div className="history-table-wrapper">

            <table className="history-table">

              <thead>
                <tr>
                  <th>Appointment ID</th>
                  <th>Doctor</th>
                  <th>Department</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Reason</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredAppointments.map((appointment) => {
                  const doctor = getDoctorName(
                    appointment.doctor
                  );

                  const department = getDepartmentName(
                    appointment.department
                  );

                  const status = getStatus(
                    appointment.status
                  );

                  return (
                    <tr key={appointment._id}>

                      <td>
                        {appointment.appointmentId || "N/A"}
                      </td>

                      <td>
                        <div className="history-doctor-cell">
                          <div className="history-doctor-avatar">
                            <UserRound size={18} />
                          </div>

                          <span>{doctor}</span>
                        </div>
                      </td>

                      <td>
                        <div className="history-department-cell">
                          <Stethoscope size={16} />
                          {department}
                        </div>
                      </td>

                      <td>
                        <div className="history-date-cell">
                          <CalendarDays size={15} />

                          {formatDate(
                            appointment.appointmentDate
                          )}
                        </div>
                      </td>

                      <td>
                        <div className="history-date-cell">
                          <Clock size={15} />

                          {appointment.appointmentTime ||
                            "Not available"}
                        </div>
                      </td>

                      <td>
                        {appointment.reason || "Consultation"}
                      </td>

                      <td>
                        <span
                          className={`history-status-badge ${status}`}
                        >
                          {appointment.status || "Unknown"}
                        </span>
                      </td>

                    </tr>
                  );
                })}
              </tbody>

            </table>

          </div>
        )}

        {/* Footer */}
        {!loading && (
          <div className="history-results-footer">
            Showing {filteredAppointments.length} of{" "}
            {appointments.length} appointments
          </div>
        )}

      </div>
    </div>
  );
}

export default AppointmentHistory;
