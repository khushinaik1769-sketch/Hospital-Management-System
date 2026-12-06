
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createDepartment } from "../../services/api";

export default function AddDepartment() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    location: "",
    status: "Active",
  });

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
      await createDepartment(form);
      alert("Department added successfully!");
      navigate("/departments");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Department add करता आला नाही."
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

  return (
    <div
      style={{
        maxWidth: "750px",
        margin: "24px auto",
        padding: "24px",
        color: "#1e293b",
      }}
    >
      <h1>Add Department</h1>

      {error && <p style={{ color: "#dc2626" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>
          Department Name *
          <input
            style={inputStyle}
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>

        <label style={{ display: "block", marginTop: "18px" }}>
          Description
          <textarea
            style={inputStyle}
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
          />
        </label>

        <label style={{ display: "block", marginTop: "18px" }}>
          Location
          <input
            style={inputStyle}
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="e.g. First Floor"
          />
        </label>

        <label style={{ display: "block", marginTop: "18px" }}>
          Status
          <select
            style={inputStyle}
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </label>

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
            {loading ? "Saving..." : "Save Department"}
          </button>

          <Link to="/departments" style={{ padding: "12px 20px" }}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
