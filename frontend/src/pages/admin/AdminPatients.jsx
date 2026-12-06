
import React, { useEffect, useMemo, useState } from "react";
import {
  Users,
  Search,
  RefreshCw,
  Plus,
  Eye,
  Pencil,
  Trash2,
  Mail,
  Phone,
  AlertCircle,
  Filter,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getPatients, deletePatient } from "../../services/api";
import "./AdminPatients.css";

function AdminPatients() {
  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Fetch patients from backend
  const fetchPatients = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getPatients();
      const result = response.data;

      const patientList = Array.isArray(result.data)
        ? result.data
        : Array.isArray(result)
        ? result
        : [];

      setPatients(patientList);
    } catch (err) {
      console.error("Fetch patients error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to load patients. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // Search and filter
  const filteredPatients = useMemo(() => {
    return patients.filter((patient) => {
      const fullName =
        `${patient.firstName || ""} ${patient.lastName || ""}`.toLowerCase();

      const value = search.toLowerCase();

      const matchesSearch =
        fullName.includes(value) ||
        (patient.email || "").toLowerCase().includes(value) ||
        (patient.phone || "").includes(value) ||
        (patient.patientId || "").toLowerCase().includes(value);

      const matchesStatus =
        statusFilter === "All" ||
        (patient.status || "").toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [patients, search, statusFilter]);

  // Delete patient
  const handleDelete = async (patient) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${patient.firstName} ${patient.lastName}?`
    );

    if (!confirmed) return;

    try {
      await deletePatient(patient._id);

      setPatients((previous) =>
        previous.filter((item) => item._id !== patient._id)
      );

      alert("Patient deleted successfully.");
    } catch (err) {
      console.error("Delete patient error:", err);
      alert(
        err.response?.data?.message || "Unable to delete patient."
      );
    }
  };

  const handleAdd = () => {
    navigate("/patients/add");
  };

  const handleEdit = (id) => {
    navigate(`/patients/edit/${id}`);
  };

  const handleView = (id) => {
    navigate(`/patients/${id}`);
  };

  return (
    <div className="admin-patients-page">
      {/* Header */}
      <div className="patients-page-header">
        <div>
          <span className="patients-eyebrow">ADMIN MANAGEMENT</span>
          <h1>Patient Management</h1>
          <p>View and manage registered hospital patients.</p>
        </div>

        <div className="patients-header-actions">
          <button
            className="patients-refresh-btn"
            onClick={fetchPatients}
            disabled={loading}
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          <button className="patients-add-btn" onClick={handleAdd}>
            <Plus size={18} />
            Add Patient
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="patients-summary-grid">
        <div className="patients-summary-card">
          <div className="patients-summary-icon blue">
            <Users size={23} />
          </div>
          <div>
            <p>Total Patients</p>
            <h2>{loading ? "..." : patients.length}</h2>
          </div>
        </div>

        <div className="patients-summary-card">
          <div className="patients-summary-icon green">
            <Users size={23} />
          </div>
          <div>
            <p>Active Patients</p>
            <h2>
              {loading
                ? "..."
                : patients.filter(
                    (patient) =>
                      patient.status?.toLowerCase() === "active"
                  ).length}
            </h2>
          </div>
        </div>

        <div className="patients-summary-card">
          <div className="patients-summary-icon orange">
            <Users size={23} />
          </div>
          <div>
            <p>Inactive Patients</p>
            <h2>
              {loading
                ? "..."
                : patients.filter(
                    (patient) =>
                      patient.status?.toLowerCase() !== "active"
                  ).length}
            </h2>
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="patients-error">
          <AlertCircle size={18} />
          <span>{error}</span>
          <button onClick={fetchPatients}>Try Again</button>
        </div>
      )}

      {/* Patient table */}
      <div className="patients-table-panel">
        <div className="patients-table-heading">
          <div>
            <h2>All Patients</h2>
            <p>
              Showing {filteredPatients.length} of {patients.length} patients
            </p>
          </div>
        </div>

        {/* Search and filter */}
        <div className="patients-toolbar">
          <div className="patients-search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search name, email, phone or patient ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="patients-filter-box">
            <Filter size={17} />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="patients-loading">
            <RefreshCw size={28} className="patients-loading-icon" />
            <p>Loading patients...</p>
          </div>
        ) : filteredPatients.length === 0 ? (
          <div className="patients-empty">
            <Users size={45} />
            <h3>No Patients Found</h3>
            <p>No patients match your search or selected filter.</p>
            <button
              onClick={() => {
                setSearch("");
                setStatusFilter("All");
              }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="patients-table-wrapper">
            <table className="patients-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Patient ID</th>
                  <th>Contact</th>
                  <th>Assigned Doctor</th>
                  <th>Status</th>
                  <th>Registered Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredPatients.map((patient) => (
                  <tr key={patient._id}>
                    <td>
                      <div className="patient-name-cell">
                        <div className="patient-avatar">
                          {patient.firstName?.charAt(0)?.toUpperCase() || "P"}
                        </div>

                        <div>
                          <strong>
                            {patient.firstName} {patient.lastName}
                          </strong>
                          <small>{patient.gender || "Gender not specified"}</small>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className="patient-id">
                        {patient.patientId || "N/A"}
                      </span>
                    </td>

                    <td>
                      <div className="patient-contact">
                        <span>
                          <Mail size={13} />
                          {patient.email || "N/A"}
                        </span>
                        <span>
                          <Phone size={13} />
                          {patient.phone || "N/A"}
                        </span>
                      </div>
                    </td>

                    <td>
                      {patient.assignedDoctor?.firstName
                        ? `Dr. ${patient.assignedDoctor.firstName} ${patient.assignedDoctor.lastName}`
                        : "Not Assigned"}
                    </td>

                    <td>
                      <span
                        className={`patient-status ${
                          patient.status?.toLowerCase() === "active"
                            ? "patient-active"
                            : "patient-inactive"
                        }`}
                      >
                        {patient.status || "Inactive"}
                      </span>
                    </td>

                    <td>
                      {patient.createdAt
                        ? new Date(patient.createdAt).toLocaleDateString(
                            "en-IN"
                          )
                        : "N/A"}
                    </td>

                    <td>
                      <div className="patient-action-buttons">
                        <button
                          className="patient-action view"
                          title="View Patient"
                          onClick={() => handleView(patient._id)}
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          className="patient-action edit"
                          title="Edit Patient"
                          onClick={() => handleEdit(patient._id)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          className="patient-action delete"
                          title="Delete Patient"
                          onClick={() => handleDelete(patient)}
                        >
                          <Trash2 size={16} />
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
    </div>
  );
}

export default AdminPatients;
