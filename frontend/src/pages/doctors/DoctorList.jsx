
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getDoctors,
  deleteDoctor,
} from "../../services/api";

export default function DoctorList() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDoctors = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getDoctors();
      const result = response.data;

      setDoctors(
        Array.isArray(result)
          ? result
          : Array.isArray(result.data)
            ? result.data
            : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Doctors load झाले नाहीत. Backend तपासा."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  const handleDelete = async (id, name) => {
    const confirmed = window.confirm(
      `Dr. ${name} यांची नोंद delete करायची आहे का?`
    );

    if (!confirmed) return;

    try {
      await deleteDoctor(id);
      await loadDoctors();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Doctor delete करता आला नाही."
      );
    }
  };

  const styles = {
    page: {
      padding: "24px",
      color: "#1e293b",
      fontFamily: "Arial, sans-serif",
    },
    button: {
      background: "#2563eb",
      color: "white",
      padding: "10px 16px",
      borderRadius: "8px",
      textDecoration: "none",
      border: "none",
      cursor: "pointer",
      display: "inline-block",
    },
    tableWrap: {
      overflowX: "auto",
      marginTop: "22px",
      background: "white",
      borderRadius: "12px",
      border: "1px solid #e2e8f0",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      minWidth: "750px",
    },
    cell: {
      padding: "14px",
      textAlign: "left",
      borderBottom: "1px solid #e2e8f0",
    },
  };

  return (
    <div style={styles.page}>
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
          <h1 style={{ marginBottom: "8px" }}>Doctor Management</h1>
          <p style={{ color: "#64748b" }}>
            Manage all hospital doctors.
          </p>
        </div>

        <Link to="/doctors/add" style={styles.button}>
          + Add Doctor
        </Link>
      </div>

      {loading && <p>Loading doctors...</p>}

      {error && (
        <div style={{ color: "#dc2626", marginTop: "16px" }}>
          {error}
          <button
            onClick={loadDoctors}
            style={{ marginLeft: "12px" }}
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !error && (
        <div style={styles.tableWrap}>
          <table style={styles.table}>
            <thead>
              <tr style={{ background: "#eff6ff" }}>
                {[
                  "Doctor ID",
                  "Name",
                  "Specialization",
                  "Email",
                  "Phone",
                  "Status",
                  "Actions",
                ].map((heading) => (
                  <th key={heading} style={styles.cell}>
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {doctors.map((doctor) => {
                const id = doctor._id;
                const name =
                  `${doctor.firstName || ""} ${doctor.lastName || ""}`.trim();

                return (
                  <tr key={id}>
                    <td style={styles.cell}>
                      {doctor.doctorId || "-"}
                    </td>
                    <td style={styles.cell}>
                      {name || "-"}
                    </td>
                    <td style={styles.cell}>
                      {doctor.specialization || "-"}
                    </td>
                    <td style={styles.cell}>
                      {doctor.email || "-"}
                    </td>
                    <td style={styles.cell}>
                      {doctor.phone || "-"}
                    </td>
                    <td style={styles.cell}>
                      {doctor.status || "Available"}
                    </td>
                    <td style={styles.cell}>
                      <div
                        style={{
                          display: "flex",
                          gap: "8px",
                          alignItems: "center",
                        }}
                      >
                        <Link to={`/doctors/edit/${id}`}>
                          Edit
                        </Link>

                        <button
                          onClick={() =>
                            handleDelete(id, name || "Doctor")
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
                );
              })}

              {doctors.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    style={{
                      ...styles.cell,
                      textAlign: "center",
                    }}
                  >
                    No doctors found. Click Add Doctor to create one.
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
