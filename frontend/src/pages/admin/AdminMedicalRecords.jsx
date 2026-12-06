
import React, { useMemo, useState } from "react";
import {
  FileText,
  Search,
  RefreshCw,
  Eye,
  Trash2,
  X,
  Download,
  CalendarDays,
  UserRound,
  Stethoscope,
} from "lucide-react";
import "./AdminMedicalRecords.css";

const initialRecords = [
  {
    id: 1,
    recordId: "MR-1001",
    patient: "Sanjay Chavan",
    patientId: "PAT-85249415555",
    doctor: "Dr. Rahul Sharma",
    recordType: "Consultation",
    diagnosis: "Regular health checkup",
    description: "Patient visited for a routine cardiovascular checkup.",
    date: "2026-12-05",
    status: "Available",
  },
  {
    id: 2,
    recordId: "MR-1002",
    patient: "Amit Patil",
    patientId: "PAT-1002",
    doctor: "Dr. Priya Patil",
    recordType: "Lab Report",
    diagnosis: "Blood test",
    description: "Complete blood count report.",
    date: "2026-12-04",
    status: "Available",
  },
  {
    id: 3,
    recordId: "MR-1003",
    patient: "Neha Joshi",
    patientId: "PAT-1003",
    doctor: "Dr. Sneha Kulkarni",
    recordType: "Prescription",
    diagnosis: "Seasonal allergy",
    description: "Prescription and treatment instructions.",
    date: "2026-12-03",
    status: "Pending",
  },
  {
    id: 4,
    recordId: "MR-1004",
    patient: "Rahul Deshmukh",
    patientId: "PAT-1004",
    doctor: "Dr. Amit Deshmukh",
    recordType: "Scan Report",
    diagnosis: "Joint examination",
    description: "Orthopedic scan report.",
    date: "2026-12-02",
    status: "Available",
  },
];

function AdminMedicalRecords() {
  const [records, setRecords] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedRecord, setSelectedRecord] = useState(null);

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const query = search.toLowerCase();

      const matchesSearch =
        record.patient.toLowerCase().includes(query) ||
        record.recordId.toLowerCase().includes(query) ||
        record.doctor.toLowerCase().includes(query) ||
        record.diagnosis.toLowerCase().includes(query);

      const matchesType =
        typeFilter === "All" || record.recordType === typeFilter;

      const matchesStatus =
        statusFilter === "All" || record.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [records, search, typeFilter, statusFilter]);

  const availableCount = records.filter(
    (record) => record.status === "Available"
  ).length;

  const pendingCount = records.filter(
    (record) => record.status === "Pending"
  ).length;

  const deleteRecord = (record) => {
    const confirmed = window.confirm(
      `Delete medical record ${record.recordId}?`
    );

    if (!confirmed) return;

    setRecords((previous) =>
      previous.filter((item) => item.id !== record.id)
    );

    if (selectedRecord?.id === record.id) {
      setSelectedRecord(null);
    }
  };

  const resetFilters = () => {
    setSearch("");
    setTypeFilter("All");
    setStatusFilter("All");
  };

  const formatDate = (date) => {
    return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="admin-medical-page">
      <div className="admin-medical-header">
        <div>
          <span className="admin-medical-eyebrow">ADMIN MANAGEMENT</span>
          <h1>Medical Records</h1>
          <p>Manage patient medical history and reports.</p>
        </div>

        <button className="medical-reset-btn" onClick={resetFilters}>
          <RefreshCw size={16} />
          Reset Filters
        </button>
      </div>

      <div className="medical-stats">
        <div className="medical-stat-card">
          <div className="medical-stat-icon blue">
            <FileText size={23} />
          </div>
          <div>
            <p>Total Records</p>
            <h2>{records.length}</h2>
          </div>
        </div>

        <div className="medical-stat-card">
          <div className="medical-stat-icon green">
            <Eye size={23} />
          </div>
          <div>
            <p>Available Records</p>
            <h2>{availableCount}</h2>
          </div>
        </div>

        <div className="medical-stat-card">
          <div className="medical-stat-icon orange">
            <CalendarDays size={23} />
          </div>
          <div>
            <p>Pending Records</p>
            <h2>{pendingCount}</h2>
          </div>
        </div>
      </div>

      <div className="medical-records-panel">
        <div className="medical-panel-heading">
          <div>
            <h2>All Medical Records</h2>
            <p>View and manage patient reports.</p>
          </div>
          <span className="medical-record-count">
            {filteredRecords.length} Records
          </span>
        </div>

        <div className="medical-toolbar">
          <div className="medical-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search patient, doctor or record ID..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
          >
            <option value="All">All Record Types</option>
            <option value="Consultation">Consultation</option>
            <option value="Lab Report">Lab Report</option>
            <option value="Prescription">Prescription</option>
            <option value="Scan Report">Scan Report</option>
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Available">Available</option>
            <option value="Pending">Pending</option>
          </select>
        </div>

        <div className="medical-table-wrapper">
          <table className="medical-records-table">
            <thead>
              <tr>
                <th>Record ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Record Type</th>
                <th>Diagnosis</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.map((record) => (
                <tr key={record.id}>
                  <td>
                    <strong className="medical-record-id">
                      {record.recordId}
                    </strong>
                  </td>

                  <td>
                    <div className="medical-patient-cell">
                      <UserRound size={17} />
                      <span>{record.patient}</span>
                    </div>
                  </td>

                  <td>{record.doctor}</td>
                  <td>{record.recordType}</td>
                  <td>{record.diagnosis}</td>
                  <td>{formatDate(record.date)}</td>

                  <td>
                    <span
                      className={`medical-status ${
                        record.status === "Available"
                          ? "available"
                          : "pending"
                      }`}
                    >
                      {record.status}
                    </span>
                  </td>

                  <td>
                    <div className="medical-actions">
                      <button
                        title="View Details"
                        className="medical-view-action"
                        onClick={() => setSelectedRecord(record)}
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        title="Delete Record"
                        className="medical-delete-action"
                        onClick={() => deleteRecord(record)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredRecords.length === 0 && (
            <div className="medical-empty">
              <FileText size={42} />
              <h3>No Medical Records Found</h3>
              <p>Try changing your search or filters.</p>
              <button onClick={resetFilters}>Clear Filters</button>
            </div>
          )}
        </div>
      </div>

      {selectedRecord && (
        <div
          className="medical-modal-overlay"
          onClick={() => setSelectedRecord(null)}
        >
          <div
            className="medical-detail-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="medical-modal-header">
              <div>
                <h2>Medical Record Details</h2>
                <p>{selectedRecord.recordId}</p>
              </div>

              <button onClick={() => setSelectedRecord(null)}>
                <X size={20} />
              </button>
            </div>

            <div className="medical-detail-icon">
              <FileText size={28} />
            </div>

            <div className="medical-detail-grid">
              <div>
                <span>Patient Name</span>
                <strong>{selectedRecord.patient}</strong>
              </div>

              <div>
                <span>Patient ID</span>
                <strong>{selectedRecord.patientId}</strong>
              </div>

              <div>
                <span>Doctor</span>
                <strong>{selectedRecord.doctor}</strong>
              </div>

              <div>
                <span>Record Type</span>
                <strong>{selectedRecord.recordType}</strong>
              </div>

              <div>
                <span>Diagnosis</span>
                <strong>{selectedRecord.diagnosis}</strong>
              </div>

              <div>
                <span>Date</span>
                <strong>{formatDate(selectedRecord.date)}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong>{selectedRecord.status}</strong>
              </div>
            </div>

            <div className="medical-description">
              <span>Description</span>
              <p>{selectedRecord.description}</p>
            </div>

            <button
              className="medical-modal-close-btn"
              onClick={() => setSelectedRecord(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminMedicalRecords;
