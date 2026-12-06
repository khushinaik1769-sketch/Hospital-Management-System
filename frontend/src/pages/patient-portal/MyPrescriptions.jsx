
import React, { useEffect, useState } from "react";
import { Pill, RefreshCw } from "lucide-react";
import API from "../../services/api";
import "./MyPrescriptions.css";
function MyPrescriptions() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPrescriptions = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/prescriptions/my-prescriptions");
      const result = response.data;

      setPrescriptions(
        Array.isArray(result.data)
          ? result.data
          : Array.isArray(result)
          ? result
          : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load prescriptions."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  if (loading) {
    return <div className="portal-loading">Loading prescriptions...</div>;
  }

  return (
    <div className="portal-page">
      <div className="portal-header">
        <div>
          <h2>My Prescriptions</h2>
          <p>View your prescribed medicines and instructions.</p>
        </div>

        <button className="refresh-btn" onClick={fetchPrescriptions}>
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {error && <div className="portal-error">{error}</div>}

      {prescriptions.length === 0 ? (
        <div className="portal-empty">
          <Pill size={40} />
          <h3>No Prescriptions Found</h3>
          <p>Your prescriptions will appear here.</p>
        </div>
      ) : (
        <div className="portal-list">
          {prescriptions.map((prescription) => (
            <div className="portal-card" key={prescription._id}>
              <h3>
                {prescription.prescriptionId || "Prescription"}
              </h3>

              <p>Date: {
                prescription.createdAt
                  ? new Date(prescription.createdAt).toLocaleDateString()
                  : "Not available"
              }</p>

              <p>Doctor: {prescription.doctor?.firstName
                ? `Dr. ${prescription.doctor.firstName} ${prescription.doctor.lastName}`
                : "Not specified"}
              </p>

              <p>Diagnosis: {prescription.diagnosis || "Not specified"}</p>

              <h4>Medicines</h4>

              {Array.isArray(prescription.medicines) &&
              prescription.medicines.length > 0 ? (
                prescription.medicines.map((medicine, index) => (
                  <div key={medicine._id || index}>
                    <p>Medicine: {medicine.name || medicine.medicineName || "Not specified"}</p>
                    <p>Dosage: {medicine.dosage || "Not specified"}</p>
                    <p>Frequency: {medicine.frequency || "Not specified"}</p>
                    <p>Duration: {medicine.duration || "Not specified"}</p>
                  </div>
                ))
              ) : (
                <p>No medicine details available.</p>
              )}

              <p>Instructions: {prescription.instructions || "None"}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyPrescriptions;
