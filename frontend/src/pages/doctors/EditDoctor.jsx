
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getDoctor,
  updateDoctor,
} from "../../services/api";

export default function EditDoctor() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDoctor = async () => {
      try {
        const response = await getDoctor(id);
        const result = response.data;
        const doctor = result.data || result;

        setForm({
          firstName: doctor.firstName || "",
          lastName: doctor.lastName || "",
          email: doctor.email || "",
          phone: doctor.phone || "",
          specialization: doctor.specialization || "",
          qualification: doctor.qualification || "",
          experience: doctor.experience ?? 0,
          consultationFee: doctor.consultationFee ?? 0,
          gender: doctor.gender || "",
          address: doctor.address || "",
          status: doctor.status || "Available",
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Doctor details load झाले नाहीत."
        );
      } finally {
        setLoading(false);
      }
    };

    loadDoctor();
  }, [id]);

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
      setSaving(true);
      await updateDoctor(id, form);
      alert("Doctor updated successfully!");
      navigate("/doctors");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Doctor update करता आला नाही."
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

  if (loading) return <p>Loading doctor details...</p>;

  if (!form) {
    return (
      <div style={{ padding: "24px" }}>
        <p style={{ color: "#dc2626" }}>{error}</p>
        <Link to="/doctors">Back to Doctors</Link>
      </div>
    );
  }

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
      <h1>Edit Doctor</h1>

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
                min={type === "number" ? 0 : undefined}
                step={name === "consultationFee" ? "0.01" : "1"}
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
            {saving ? "Updating..." : "Update Doctor"}
          </button>

          <Link to="/doctors" style={{ padding: "12px 20px" }}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
