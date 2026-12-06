
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getPatients,
  deletePatient,
} from "../../services/api";

export default function PatientList() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadPatients = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getPatients();
      const result = response.data;

      setPatients(
        Array.isArray(result)
          ? result
          : Array.isArray(result.data)
            ? result.data
            : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Patients load झाले नाहीत."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPatients();
  }, []);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`${name} यांची नोंद delete करायची आहे का?`)) {
      return;
    }

    try {
      await deletePatient(id);
      await loadPatients();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Patient delete करता आला नाही."
      );
    }
  };

  const cell = {
    padding: "13px",
    textAlign: "left",
    borderBottom: "1px solid #e2e8f0",
  };

  return (
    <div style={{ padding: "24px", color: "#1e293b" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div>
          <h1>Patient Management</h1>
          <p style={{ color: "#64748b" }}>
            Manage hospital patient records.
          </p>
        </div>

        <Link
          to="/patients/add"
          style={{
            background: "#2563eb",
            color: "white",
            padding: "11px 16px",
            borderRadius: "8px",
            textDecoration: "none",
          }}
        >
          + Add Patient
        </Link>
      </div>

      {loading && <p>Loading patients...</p>}

      {error && (
        <p style={{ color: "#dc2626" }}>
          {error}{" "}
          <button onClick={loadPatients}>Retry</button>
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
              minWidth: "750px",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr style={{ background: "#eff6ff" }}>
                {[
                  "Patient ID",
                  "Name",
                  "Email",
                  "Phone",
                  "Gender",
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
              {patients.map((patient) => {
                const name =
                  `${patient.firstName || ""} ${patient.lastName || ""}`.trim();

                return (
                  <tr key={patient._id}>
                    <td style={cell}>{patient.patientId || "-"}</td>
                    <td style={cell}>{name || "-"}</td>
                    <td style={cell}>{patient.email || "-"}</td>
                    <td style={cell}>{patient.phone || "-"}</td>
                    <td style={cell}>{patient.gender || "-"}</td>
                    <td style={cell}>{patient.status || "Active"}</td>
                    <td style={cell}>
                      <div style={{ display: "flex", gap: "10px" }}>
                        <Link to={`/patients/edit/${patient._id}`}>
                          Edit
                        </Link>

                        <button
                          onClick={() =>
                            handleDelete(patient._id, name || "Patient")
                          }
                          style={{
                            border: "none",
                            background: "transparent",
                            color: "#dc2626",
                            cursor: "pointer",
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {patients.length === 0 && (
                <tr>
                  <td colSpan={7} style={cell}>
                    No patients found. Click Add Patient to create one.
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
