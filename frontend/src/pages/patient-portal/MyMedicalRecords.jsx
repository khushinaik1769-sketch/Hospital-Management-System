
import React, { useEffect, useState } from "react";
import { FileText, RefreshCw } from "lucide-react";
import API from "../../services/api";
import "./MyMedicalRecords.css";
function MyMedicalRecords() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRecords = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/medical-records/my-records");
      const result = response.data;

      setRecords(
        Array.isArray(result.data)
          ? result.data
          : Array.isArray(result)
          ? result
          : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load medical records."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  if (loading) {
    return <div className="portal-loading">Loading medical records...</div>;
  }

  return (
    <div className="portal-page">
      <div className="portal-header">
        <div>
          <h2>My Medical Records</h2>
          <p>View your medical history and reports.</p>
        </div>

        <button className="refresh-btn" onClick={fetchRecords}>
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {error && <div className="portal-error">{error}</div>}

      {records.length === 0 ? (
        <div className="portal-empty">
          <FileText size={40} />
          <h3>No Medical Records Found</h3>
          <p>Your medical reports will appear here.</p>
        </div>
      ) : (
        <div className="portal-list">
          {records.map((record) => (
            <div className="portal-card" key={record._id}>
              <h3>{record.title || record.recordType || "Medical Record"}</h3>

              <p>Date: {
                record.createdAt
                  ? new Date(record.createdAt).toLocaleDateString()
                  : "Not available"
              }</p>

              <p>Diagnosis: {record.diagnosis || "Not available"}</p>
              <p>Description: {record.description || "Not available"}</p>
              <p>Doctor: {record.doctor?.firstName
                ? `Dr. ${record.doctor.firstName} ${record.doctor.lastName}`
                : "Not specified"}
              </p>

              {record.fileUrl && (
                <a
                  href={record.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="portal-link"
                >
                  View Report
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyMedicalRecords;
