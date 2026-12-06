
import React, { useMemo, useState } from "react";
import {
  Pill, Search, RefreshCw, Eye, Trash2, X, Plus
} from "lucide-react";
import "./AdminPages.css";

const initialData = [
  {
    id: 1,
    prescriptionId: "PRE-1001",
    patient: "Sanjay Chavan",
    doctor: "Dr. Rahul Sharma",
    diagnosis: "Regular health checkup",
    medicine: "Aspirin",
    dosage: "75 mg",
    frequency: "Once daily",
    duration: "5 Days",
    date: "2026-12-05",
    status: "Active",
  },
  {
    id: 2,
    prescriptionId: "PRE-1002",
    patient: "Amit Patil",
    doctor: "Dr. Priya Patil",
    diagnosis: "Fever",
    medicine: "Paracetamol",
    dosage: "500 mg",
    frequency: "Twice daily",
    duration: "3 Days",
    date: "2026-12-04",
    status: "Completed",
  },
  {
    id: 3,
    prescriptionId: "PRE-1003",
    patient: "Neha Joshi",
    doctor: "Dr. Sneha Kulkarni",
    diagnosis: "Seasonal allergy",
    medicine: "Cetirizine",
    dosage: "10 mg",
    frequency: "Once daily",
    duration: "5 Days",
    date: "2026-12-03",
    status: "Active",
  },
];

function AdminPrescriptions() {
  const [prescriptions, setPrescriptions] = useState(initialData);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const [form, setForm] = useState({
    patient: "",
    doctor: "",
    diagnosis: "",
    medicine: "",
    dosage: "",
    frequency: "",
    duration: "",
  });

  const [showForm, setShowForm] = useState(false);

  const filtered = useMemo(() => {
    return prescriptions.filter((item) => {
      const q = search.toLowerCase();

      const matchesSearch =
        item.patient.toLowerCase().includes(q) ||
        item.prescriptionId.toLowerCase().includes(q) ||
        item.doctor.toLowerCase().includes(q) ||
        item.medicine.toLowerCase().includes(q);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [prescriptions, search, statusFilter]);

  const activeCount = prescriptions.filter(
    (item) => item.status === "Active"
  ).length;

  const addPrescription = (event) => {
    event.preventDefault();

    const newPrescription = {
      ...form,
      id: Date.now(),
      prescriptionId: `PRE-${Date.now().toString().slice(-6)}`,
      date: new Date().toISOString().slice(0, 10),
      status: "Active",
    };

    setPrescriptions((previous) => [newPrescription, ...previous]);

    setForm({
      patient: "",
      doctor: "",
      diagnosis: "",
      medicine: "",
      dosage: "",
      frequency: "",
      duration: "",
    });

    setShowForm(false);
  };

  const deletePrescription = (id) => {
    if (!window.confirm("Delete this prescription?")) return;

    setPrescriptions((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <span className="admin-eyebrow">ADMIN MANAGEMENT</span>
          <h1>Prescriptions</h1>
          <p>Manage patient prescriptions and medicine details.</p>
        </div>

        <button
          className="admin-primary-btn"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={17} /> Add Prescription
        </button>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <Pill className="blue-icon" size={25} />
          <div>
            <p>Total Prescriptions</p>
            <h2>{prescriptions.length}</h2>
          </div>
        </div>

        <div className="admin-stat-card">
          <Pill className="green-icon" size={25} />
          <div>
            <p>Active Prescriptions</p>
            <h2>{activeCount}</h2>
          </div>
        </div>

        <div className="admin-stat-card">
          <Pill className="orange-icon" size={25} />
          <div>
            <p>Completed Prescriptions</p>
            <h2>{prescriptions.length - activeCount}</h2>
          </div>
        </div>
      </div>

      {showForm && (
        <form className="admin-form-card" onSubmit={addPrescription}>
          <div className="admin-section-heading">
            <h2>Add New Prescription</h2>
            <button type="button" onClick={() => setShowForm(false)}>
              <X size={19} />
            </button>
          </div>

          <div className="admin-form-grid">
            {[
              ["patient", "Patient Name"],
              ["doctor", "Doctor Name"],
              ["diagnosis", "Diagnosis"],
              ["medicine", "Medicine Name"],
              ["dosage", "Dosage"],
              ["frequency", "Frequency"],
              ["duration", "Duration"],
            ].map(([key, label]) => (
              <label key={key}>
                {label}
                <input
                  required
                  value={form[key]}
                  onChange={(e) =>
                    setForm({ ...form, [key]: e.target.value })
                  }
                  placeholder={`Enter ${label.toLowerCase()}`}
                />
              </label>
            ))}
          </div>

          <button className="admin-primary-btn" type="submit">
            Save Prescription
          </button>
        </form>
      )}

      <div className="admin-panel">
        <div className="admin-section-heading">
          <div>
            <h2>All Prescriptions</h2>
            <p>Prescription records and medicine information.</p>
          </div>
          <button className="admin-secondary-btn" onClick={resetFilters}>
            <RefreshCw size={15} /> Reset
          </button>
        </div>

        <div className="admin-toolbar">
          <div className="admin-search">
            <Search size={18} />
            <input
              placeholder="Search patient, doctor or medicine..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Prescription ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Medicine</th>
                <th>Dosage</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td>{item.prescriptionId}</td>
                  <td>{item.patient}</td>
                  <td>{item.doctor}</td>
                  <td>{item.medicine}</td>
                  <td>{item.dosage}</td>
                  <td>{new Date(item.date + "T00:00:00").toLocaleDateString("en-IN")}</td>
                  <td>
                    <span className={`admin-status ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <div className="admin-actions">
                      <button
                        className="admin-icon-btn view"
                        title="View"
                        onClick={() => setSelected(item)}
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        className="admin-icon-btn delete"
                        title="Delete"
                        onClick={() => deletePrescription(item.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="admin-empty">
              <Pill size={35} />
              <h3>No Prescriptions Found</h3>
              <p>Try another search or filter.</p>
            </div>
          )}
        </div>
      </div>

      {selected && (
        <div className="admin-modal-overlay" onClick={() => setSelected(null)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-section-heading">
              <h2>Prescription Details</h2>
              <button onClick={() => setSelected(null)}>
                <X size={20} />
              </button>
            </div>

            {Object.entries(selected)
              .filter(([key]) => key !== "id")
              .map(([key, value]) => (
                <div className="admin-detail-row" key={key}>
                  <span>{key.replace(/([A-Z])/g, " $1")}</span>
                  <strong>{value}</strong>
                </div>
              ))}

            <button
              className="admin-primary-btn admin-full-btn"
              onClick={() => setSelected(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPrescriptions;
