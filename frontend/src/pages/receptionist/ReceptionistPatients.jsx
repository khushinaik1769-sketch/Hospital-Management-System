
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  UserPlus,
  Eye,
  Pencil,
  Trash2,
  RefreshCw,
  Users,
  X,
  AlertCircle,
} from "lucide-react";

import { getPatients, deletePatient } from "../../services/api";
import "./ReceptionistPatients.css";
function ReceptionistPatients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Load Patients
  const fetchPatients = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getPatients();

      const result = response?.data;
      const list = Array.isArray(result)
        ? result
        : Array.isArray(result?.data)
        ? result.data
        : Array.isArray(result?.data?.data)
        ? result.data.data
        : [];

      setPatients(list);
    } catch (err) {
      console.error("Fetch Patients Error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to load patients. Please check your API."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // Search Patients
  const filteredPatients = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return patients;

    return patients.filter((patient) => {
      const name = [
        patient.firstName,
        patient.lastName,
        patient.fullName,
        patient.name,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const email = (patient.email || "").toLowerCase();
      const phone = String(patient.phone || patient.phoneNumber || "");
      const id = String(patient.patientId || patient._id || "");

      return (
        name.includes(query) ||
        email.includes(query) ||
        phone.includes(query) ||
        id.toLowerCase().includes(query)
      );
    });
  }, [patients, search]);

  // Delete Patient
  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      setDeleting(true);

      await deletePatient(deleteId);

      setPatients((previous) =>
        previous.filter((patient) => patient._id !== deleteId)
      );

      setDeleteId(null);
    } catch (err) {
      console.error("Delete Patient Error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to delete patient. Please try again."
      );
    } finally {
      setDeleting(false);
    }
  };

  const getPatientName = (patient) => {
    return (
      patient.fullName ||
      patient.name ||
      `${patient.firstName || ""} ${patient.lastName || ""}`.trim() ||
      "Patient"
    );
  };

  const getGender = (patient) => {
    return patient.gender || "Not specified";
  };

  return (
    <div className="receptionist-patients-page">

      {/* HEADER */}
      <div className="receptionist-page-header">
        <div>
          <span className="receptionist-page-eyebrow">
            RECEPTIONIST PANEL
          </span>
          <h1>Patient Management</h1>
          <p>Register, search and manage patient information.</p>
        </div>

        <Link
          to="/patients/add"
          className="receptionist-primary-btn"
        >
          <UserPlus size={18} />
          Add Patient
        </Link>
      </div>

      {/* SUMMARY */}
      <div className="receptionist-patient-summary">
        <div className="receptionist-summary-icon">
          <Users size={24} />
        </div>
        <div>
          <span>Total Registered Patients</span>
          <h2>{loading ? "..." : patients.length}</h2>
        </div>
      </div>

      {/* SEARCH AND REFRESH */}
      <div className="receptionist-patient-toolbar">
        <div className="receptionist-patient-search">
          <Search size={19} />
          <input
            type="search"
            placeholder="Search by name, email, phone or ID..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              <X size={17} />
            </button>
          )}
        </div>

        <button
          type="button"
          className="receptionist-refresh-button"
          onClick={fetchPatients}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* ERROR */}
      {error && (
        <div className="receptionist-patient-error">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {/* PATIENT TABLE */}
      <div className="receptionist-patient-table-card">
        <div className="receptionist-patient-table-heading">
          <div>
            <h2>All Patients</h2>
            <p>
              Showing {filteredPatients.length} of {patients.length} patients
            </p>
          </div>
        </div>

        {loading ? (
          <div className="receptionist-patient-empty">
            Loading patient records...
          </div>
        ) : filteredPatients.length === 0 ? (
          <div className="receptionist-patient-empty">
            <Users size={40} />
            <h3>No Patients Found</h3>
            <p>Try another search or register a new patient.</p>
          </div>
        ) : (
          <div className="receptionist-patient-table-wrapper">
            <table className="receptionist-patient-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Patient ID</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Gender</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredPatients.map((patient) => (
                  <tr key={patient._id}>
                    <td>
                      <div className="receptionist-patient-name">
                        <div className="receptionist-patient-avatar">
                          {getPatientName(patient).charAt(0).toUpperCase()}
                        </div>
                        <strong>{getPatientName(patient)}</strong>
                      </div>
                    </td>

                    <td>
                      {patient.patientId ||
                        patient._id?.slice(-7) ||
                        "N/A"}
                    </td>

                    <td>
                      {patient.phone || patient.phoneNumber || "N/A"}
                    </td>

                    <td>{patient.email || "N/A"}</td>

                    <td>{getGender(patient)}</td>

                    <td>
                      <div className="receptionist-patient-actions">
                        <Link
                          to={`/patients/${patient._id}`}
                          title="View Patient"
                          className="receptionist-action-view"
                        >
                          <Eye size={17} />
                        </Link>

                        <Link
                          to={`/patients/edit/${patient._id}`}
                          title="Edit Patient"
                          className="receptionist-action-edit"
                        >
                          <Pencil size={17} />
                        </Link>

                        <button
                          type="button"
                          title="Delete Patient"
                          className="receptionist-action-delete"
                          onClick={() => setDeleteId(patient._id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* DELETE CONFIRMATION */}
      {deleteId && (
        <div className="receptionist-modal-overlay">
          <div className="receptionist-delete-modal">
            <div className="receptionist-delete-icon">
              <Trash2 size={25} />
            </div>

            <h2>Delete Patient?</h2>
            <p>
              Are you sure you want to delete this patient?
              This action may also affect related records.
            </p>

            <div className="receptionist-delete-actions">
              <button
                type="button"
                className="receptionist-cancel-delete"
                onClick={() => setDeleteId(null)}
                disabled={deleting}
              >
                Cancel
              </button>

              <button
                type="button"
                className="receptionist-confirm-delete"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Delete Patient"}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default ReceptionistPatients;
