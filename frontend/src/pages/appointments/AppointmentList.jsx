
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getAppointments,
  deleteAppointment,
} from "../../services/api";

export default function AppointmentList() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAppointments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAppointments();
      const result = response.data;

      setAppointments(
        Array.isArray(result)
          ? result
          : Array.isArray(result.data)
            ? result.data
            : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Appointments load झाले नाहीत."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("हा appointment delete करायचा आहे का?")) {
      return;
    }

    try {
      await deleteAppointment(id);
      await loadAppointments();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Appointment delete करता आला नाही."
      );
    }
  };

  const cell = {
    padding: "13px",
    textAlign: "left",
    borderBottom: "1px solid #e2e8f0",
  };

  const getPatientName = (patient) =>
    patient && typeof patient === "object"
      ? `${patient.firstName || ""} ${patient.lastName || ""}`.trim()
      : "-";

  const getDoctorName = (doctor) =>
    doctor && typeof doctor === "object"
      ? `Dr. ${doctor.firstName || ""} ${doctor.lastName || ""}`.trim()
      : "-";

  return (
    <div style={{ padding: "24px", color: "#1e293b" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1>Appointment Management</h1>
          <p style={{ color: "#64748b" }}>
            Manage patient appointments.
          </p>
        </div>

        <Link
          to="/appointments/add"
          style={{
            background: "#2563eb",
            color: "white",
            padding: "11px 16px",
            borderRadius: "8px",
            textDecoration: "none",
          }}
        >
          + Add Appointment
        </Link>
      </div>

      {loading && <p>Loading appointments...</p>}

      {error && (
        <p style={{ color: "#dc2626" }}>
          {error}{" "}
          <button onClick={loadAppointments}>Retry</button>
        </p>
      )}

      {!loading && !error && (
        <div
          style={{
            overflowX: "auto",
            marginTop: "20px",
            border: "1px solid #e2e8f0",
            borderRadius: "10px",
          }}
        >
          <table
            style={{
              width: "100%",
              minWidth: "850px",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr style={{ background: "#eff6ff" }}>
                {[
                  "Appointment ID",
                  "Patient",
                  "Doctor",
                  "Date",
                  "Time",
                  "Status",
                  "Actions",
                ].map((heading) => (
                  <th key={heading} style={cell}>
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {appointments.map((appointment) => (
                <tr key={appointment._id}>
                  <td style={cell}>
                    {appointment.appointmentId || "-"}
                  </td>
                  <td style={cell}>
                    {getPatientName(appointment.patient) || "-"}
                  </td>
                  <td style={cell}>
                    {getDoctorName(appointment.doctor) || "-"}
                  </td>
                  <td style={cell}>
                    {appointment.appointmentDate
                      ? new Date(
                          appointment.appointmentDate
                        ).toLocaleDateString()
                      : "-"}
                  </td>
                  <td style={cell}>
                    {appointment.appointmentTime || "-"}
                  </td>
                  <td style={cell}>
                    {appointment.status || "Scheduled"}
                  </td>
                  <td style={cell}>
                    <div style={{ display: "flex", gap: "10px" }}>
                      <Link
                        to={`/appointments/edit/${appointment._id}`}
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() =>
                          handleDelete(appointment._id)
                        }
                        style={{
                          color: "#dc2626",
                          border: "none",
                          background: "transparent",
                          cursor: "pointer",
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {appointments.length === 0 && (
                <tr>
                  <td colSpan={7} style={cell}>
                    No appointments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
