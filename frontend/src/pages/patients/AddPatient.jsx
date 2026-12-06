
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createPatient } from "../../services/api";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  gender: "",
  bloodGroup: "",
  address: "",
  city: "",
  emergencyContact: "",
  medicalHistory: "",
  allergies: "",
};

export default function AddPatient() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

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
      setLoading(true);

      const payload = {
        ...form,
        dateOfBirth: form.dateOfBirth || undefined,
      };

      await createPatient(payload);

      alert("Patient added successfully!");
      navigate("/patients");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Patient add करता आला नाही."
      );
    } finally {
      setLoading(false);
    }
  };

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

  const inputStyle = {
    width: "100%",
    padding: "11px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    boxSizing: "border-box",
    marginTop: "6px",
  };

  return (
    <div
      style={{
        maxWidth: "950px",
        margin: "24px auto",
        padding: "24px",
        color: "#1e293b",
      }}
    >
      <h1>Add Patient</h1>
      <p style={{ color: "#64748b" }}>
        Enter patient information.
      </p>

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
            disabled={loading}
            style={{
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "8px",
              padding: "12px 20px",
              cursor: "pointer",
            }}
          >
            {loading ? "Saving..." : "Save Patient"}
          </button>

          <Link to="/patients" style={{ padding: "12px 20px" }}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
