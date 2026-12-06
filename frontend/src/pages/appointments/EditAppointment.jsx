
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getAppointment,
  getPatients,
  getDoctors,
  updateAppointment,
} from "../../services/api";

export default function EditAppointment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const [appointmentResponse, patientResponse, doctorResponse] =
          await Promise.all([
            getAppointment(id),
            getPatients(),
            getDoctors(),
          ]);

        const result = appointmentResponse.data;
        const appointment = result.data || result;

        const patientResult = patientResponse.data;
        const doctorResult = doctorResponse.data;

        setPatients(
          Array.isArray(patientResult)
            ? patientResult
            : patientResult.data || []
        );

        setDoctors(
          Array.isArray(doctorResult)
            ? doctorResult
            : doctorResult.data || []
        );

        setForm({
          patient:
            typeof appointment.patient === "object"
              ? appointment.patient?._id || ""
              : appointment.patient || "",
          doctor:
            typeof appointment.doctor === "object"
              ? appointment.doctor?._id || ""
              : appointment.doctor || "",
          appointmentDate: appointment.appointmentDate
            ? new Date(appointment.appointmentDate)
                .toISOString()
                .slice(0, 10)
            : "",
          appointmentTime: appointment.appointmentTime || "",
          reason: appointment.reason || "",
          notes: appointment.notes || "",
          status: appointment.status || "Scheduled",
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Appointment details load झाले नाहीत."
        );
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  const handleChange = (event) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      setSaving(true);
      await updateAppointment(id, form);
      alert("Appointment updated successfully!");
      navigate("/appointments");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Appointment update करता आला नाही."
      );
    } finally {
      setSaving(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "11px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    boxSizing: "border-box",
    marginTop: "6px",
  };

  if (loading) return <p>Loading appointment...</p>;

  if (!form) {
    return (
      <div style={{ padding: "24px" }}>
        <p style={{ color: "#dc2626" }}>{error}</p>
        <Link to="/appointments">Back to Appointments</Link>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "850px",
        margin: "24px auto",
        padding: "24px",
        color: "#1e293b",
      }}
    >
      <h1>Edit Appointment</h1>

      {error && (
        <p style={{ color: "#dc2626" }}>{error}</p>
      )}

      <form onSubmit={handleSubmit}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: "18px",
          }}
        >
          <label>
            Patient *
            <select
              style={inputStyle}
              name="patient"
              value={form.patient}
              onChange={handleChange}
              required
            >
              <option value="">Select Patient</option>
              {patients.map((patient) => (
                <option key={patient._id} value={patient._id}>
                  {patient.firstName} {patient.lastName}
                </option>
              ))}
            </select>
          </label>

          <label>
            Doctor *
            <select
              style={inputStyle}
              name="doctor"
              value={form.doctor}
              onChange={handleChange}
              required
            >
              <option value="">Select Doctor</option>
              {doctors.map((doctor) => (
                <option key={doctor._id} value={doctor._id}>
                  Dr. {doctor.firstName} {doctor.lastName}
                </option>
              ))}
            </select>
          </label>

          <label>
            Appointment Date *
            <input
              style={inputStyle}
              type="date"
              name="appointmentDate"
              value={form.appointmentDate}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Appointment Time *
            <input
              style={inputStyle}
              type="time"
              name="appointmentTime"
              value={form.appointmentTime}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Status
            <select
              style={inputStyle}
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              {[
                "Scheduled",
                "Confirmed",
                "Completed",
                "Cancelled",
              ].map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>

          <label>
            Reason
            <input
              style={inputStyle}
              name="reason"
              value={form.reason}
              onChange={handleChange}
            />
          </label>

          <label style={{ gridColumn: "1 / -1" }}>
            Notes
            <textarea
              style={inputStyle}
              name="notes"
              value={form.notes}
              onChange={handleChange}
              rows={3}
            />
          </label>
        </div>

        <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
          <button
            type="submit"
            disabled={saving}
            style={{
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "8px",
              padding: "12px 20px",
              cursor: "pointer",
            }}
          >
            {saving ? "Updating..." : "Update Appointment"}
          </button>

          <Link to="/appointments" style={{ padding: "12px 20px" }}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
