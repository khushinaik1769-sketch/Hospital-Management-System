
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getDepartment,
  updateDepartment,
} from "../../services/api";

export default function EditDepartment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDepartment = async () => {
      try {
        const response = await getDepartment(id);
        const result = response.data;
        const department = result.data || result;

        setForm({
          name: department.name || "",
          description: department.description || "",
          location: department.location || "",
          status: department.status || "Active",
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Department details load झाले नाहीत."
        );
      } finally {
        setLoading(false);
      }
    };

    loadDepartment();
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
      await updateDepartment(id, form);
      alert("Department updated successfully!");
      navigate("/departments");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Department update करता आला नाही."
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

  if (loading) return <p>Loading department...</p>;

  if (!form) {
    return (
      <div style={{ padding: "24px" }}>
        <p style={{ color: "#dc2626" }}>{error}</p>
        <Link to="/departments">Back to Departments</Link>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "750px",
        margin: "24px auto",
        padding: "24px",
        color: "#1e293b",
      }}
    >
      <h1>Edit Department</h1>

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
            {saving ? "Updating..." : "Update Department"}
          </button>

          <Link to="/departments" style={{ padding: "12px 20px" }}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
