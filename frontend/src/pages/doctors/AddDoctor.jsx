
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createDoctor } from "../../services/api";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  specialization: "",
  qualification: "",
  experience: 0,
  consultationFee: 0,
  gender: "",
  address: "",
  status: "Available",
};

export default function AddDoctor() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]:
        name === "experience" || name === "consultationFee"
          ? value === "" ? "" : Number(value)
          : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      setLoading(true);
      await createDoctor(form);
      alert("Doctor added successfully!");
      navigate("/doctors");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Doctor add करता आला नाही."
      );
    } finally {
      setLoading(false);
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

  const fields = [
    ["firstName", "First Name", "text", true],
    ["lastName", "Last Name", "text", true],
    ["email", "Email", "email", true],
    ["phone", "Phone", "tel", true],
    ["specialization", "Specialization", "text", true],
    ["qualification", "Qualification", "text", false],
    ["experience", "Experience (years)", "number", false],
    ["consultationFee", "Consultation Fee", "number", false],
    ["address", "Address", "text", false],
  ];

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "24px auto",
        padding: "24px",
        color: "#1e293b",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>Add Doctor</h1>
      <p style={{ color: "#64748b" }}>
        Enter the doctor's details below.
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
                name={name}
                type={type}
                value={form[name]}
                onChange={handleChange}
                required={required}
                min={
                  type === "number" ? 0 : undefined
                }
                step={
                  name === "consultationFee" ? "0.01" : "1"
                }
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
            Status
            <select
              style={inputStyle}
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="Available">Available</option>
              <option value="Unavailable">Unavailable</option>
              <option value="On Leave">On Leave</option>
            </select>
          </label>
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
            marginTop: "24px",
          }}
        >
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
            {loading ? "Saving..." : "Save Doctor"}
          </button>

          <Link
            to="/doctors"
            style={{
              padding: "12px 20px",
              color: "#334155",
            }}
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
