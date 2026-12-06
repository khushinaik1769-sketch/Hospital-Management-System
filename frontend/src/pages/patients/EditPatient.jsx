
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getPatient,
  updatePatient,
} from "../../services/api";

const fields = [
  ["firstName", "First Name", "text", true],
  ["lastName", "Last Name", "text", true],
  ["email", "Email", "email", false],
  ["phone", "Phone Number", "tel", true],
  ["dateOfBirth", "Date of Birth", "date", false],
  ["address", "Address", "text", false],
  ["city", "City", "text", false],
  ["emergencyContact", "Emergency Contact", "tel", false],
];

export default function EditPatient() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadPatient = async () => {
      try {
        const response = await getPatient(id);
        const patient = response.data.data || response.data;

        setForm({
          firstName: patient.firstName || "",
          lastName: patient.lastName || "",
          email: patient.email || "",
          phone: patient.phone || "",
          dateOfBirth: patient.dateOfBirth
            ? new Date(patient.dateOfBirth).toISOString().slice(0, 10)
            : "",
          gender: patient.gender || "",
          bloodGroup: patient.bloodGroup || "",
          address: patient.address || "",
          city: patient.city || "",
          emergencyContact: patient.emergencyContact || "",
          medicalHistory: patient.medicalHistory || "",
          allergies: patient.allergies || "",
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Patient details load झाले नाहीत."
        );
      } finally {
        setLoading(false);
      }
    };

    loadPatient();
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

      await updatePatient(id, {
        ...form,
        dateOfBirth: form.dateOfBirth || undefined,
      });

      alert("Patient updated successfully!");
      navigate("/patients");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Patient update करता आला नाही."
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

  if (loading) return <p>Loading patient...</p>;

  if (!form) {
    return (
      <div style={{ padding: "24px" }}>
        <p style={{ color: "#dc2626" }}>{error}</p>
        <Link to="/patients">Back to Patients</Link>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "950px",
        margin: "24px auto",
        padding: "24px",
        color: "#1e293b",
      }}
    >
      <h1>Edit Patient</h1>
      {error && <p style={{ color: "#dc2626" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: "18px",
          }}
        >
          {fields.map(([name, label, type, required]) => (
            <label key={name}>
              {label}
              <input
                style={inputStyle}
                type={type}
                name={name}
                value={form[name]}
                onChange={handleChange}
                required={required}
              />
            </label>
          ))}

          <label>
            Gender
            <select
              style={inputStyle}
              name="gender"
              value={form.gender}
              onChange={handleChange}
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </label>

          <label>
            Blood Group
            <select
              style={inputStyle}
              name="bloodGroup"
              value={form.bloodGroup}
              onChange={handleChange}
            >
              <option value="">Select blood group</option>
              {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                (group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                )
              )}
            </select>
          </label>

          <label>
            Medical History
            <textarea
              style={inputStyle}
              name="medicalHistory"
              value={form.medicalHistory}
              onChange={handleChange}
              rows={3}
            />
          </label>

          <label>
            Allergies
            <textarea
              style={inputStyle}
              name="allergies"
              value={form.allergies}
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
            {saving ? "Updating..." : "Update Patient"}
          </button>

          <Link to="/patients" style={{ padding: "12px 20px" }}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
