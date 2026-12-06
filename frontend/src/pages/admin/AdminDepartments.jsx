
import React, { useMemo, useState } from "react";
import {
  Building2,
  Search,
  Plus,
  Pencil,
  Trash2,
  Eye,
  X,
  Users,
  Activity,
  RefreshCw,
  MapPin,
} from "lucide-react";
import "./AdminDepartments.css";

const initialDepartments = [
  {
    id: 1,
    name: "Cardiology",
    description: "Heart and cardiovascular treatment department",
    location: "Ground Floor",
    head: "Dr. Rahul Sharma",
    status: "Active",
    doctors: 5,
  },
  {
    id: 2,
    name: "Neurology",
    description: "Brain, nerves and nervous system treatment",
    location: "First Floor",
    head: "Dr. Priya Patil",
    status: "Active",
    doctors: 4,
  },
  {
    id: 3,
    name: "Orthopedics",
    description: "Bone, joint and muscle treatment department",
    location: "Second Floor",
    head: "Dr. Amit Deshmukh",
    status: "Active",
    doctors: 3,
  },
  {
    id: 4,
    name: "Pediatrics",
    description: "Medical care for infants and children",
    location: "First Floor",
    head: "Dr. Sneha Kulkarni",
    status: "Active",
    doctors: 4,
  },
  {
    id: 5,
    name: "Dermatology",
    description: "Skin, hair and nail treatment department",
    location: "Third Floor",
    head: "Dr. Neha Joshi",
    status: "Inactive",
    doctors: 2,
  },
];

const emptyForm = {
  name: "",
  description: "",
  location: "",
  head: "",
  status: "Active",
  doctors: 0,
};

function AdminDepartments() {
  const [departments, setDepartments] = useState(initialDepartments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");

  const filteredDepartments = useMemo(() => {
    return departments.filter((department) => {
      const query = search.toLowerCase();

      const matchesSearch =
        department.name.toLowerCase().includes(query) ||
        department.description.toLowerCase().includes(query) ||
        department.head.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" ||
        department.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [departments, search, statusFilter]);

  const activeCount = departments.filter(
    (department) => department.status === "Active"
  ).length;

  const inactiveCount = departments.filter(
    (department) => department.status === "Inactive"
  ).length;

  const totalDoctors = departments.reduce(
    (total, department) => total + Number(department.doctors || 0),
    0
  );

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFormError("");
    setShowModal(true);
  };

  const openEditModal = (department) => {
    setEditingId(department.id);
    setForm({
      name: department.name,
      description: department.description,
      location: department.location,
      head: department.head,
      status: department.status,
      doctors: department.doctors,
    });
    setFormError("");
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setForm(emptyForm);
    setFormError("");
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: name === "doctors" ? Number(value) : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.description.trim()) {
      setFormError("Department name and description are required.");
      return;
    }

    const duplicate = departments.some(
      (department) =>
        department.name.toLowerCase() === form.name.trim().toLowerCase() &&
        department.id !== editingId
    );

    if (duplicate) {
      setFormError("This department already exists.");
      return;
    }

    if (editingId !== null) {
      setDepartments((previous) =>
        previous.map((department) =>
          department.id === editingId
            ? { ...department, ...form, name: form.name.trim() }
            : department
        )
      );
    } else {
      const newDepartment = {
        id: Date.now(),
        ...form,
        name: form.name.trim(),
      };

      setDepartments((previous) => [...previous, newDepartment]);
    }

    closeModal();
  };

  const handleDelete = (department) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${department.name}?`
    );

    if (!confirmed) return;

    setDepartments((previous) =>
      previous.filter((item) => item.id !== department.id)
    );

    if (selectedDepartment?.id === department.id) {
      setSelectedDepartment(null);
    }
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
  };

  return (
    <div className="admin-departments-page">
      {/* Header */}
      <div className="departments-header">
        <div>
          <span className="departments-eyebrow">ADMIN MANAGEMENT</span>
          <h1>Department Management</h1>
          <p>Manage hospital departments and their information.</p>
        </div>

        <button className="add-department-btn" onClick={openAddModal}>
          <Plus size={18} />
          Add Department
        </button>
      </div>

      {/* Statistics */}
      <div className="departments-stats">
        <div className="department-stat-card">
          <div className="department-stat-icon blue">
            <Building2 size={23} />
          </div>
          <div>
            <p>Total Departments</p>
            <h2>{departments.length}</h2>
          </div>
        </div>

        <div className="department-stat-card">
          <div className="department-stat-icon green">
            <Activity size={23} />
          </div>
          <div>
            <p>Active Departments</p>
            <h2>{activeCount}</h2>
          </div>
        </div>

        <div className="department-stat-card">
          <div className="department-stat-icon orange">
            <Building2 size={23} />
          </div>
          <div>
            <p>Inactive Departments</p>
            <h2>{inactiveCount}</h2>
          </div>
        </div>

        <div className="department-stat-card">
          <div className="department-stat-icon purple">
            <Users size={23} />
          </div>
          <div>
            <p>Total Doctors</p>
            <h2>{totalDoctors}</h2>
          </div>
        </div>
      </div>

      {/* Department List */}
      <div className="departments-panel">
        <div className="departments-panel-header">
          <div>
            <h2>All Departments</h2>
            <p>View and manage hospital departments.</p>
          </div>

          <button
            className="departments-reset-btn"
            onClick={resetFilters}
            title="Reset filters"
          >
            <RefreshCw size={16} />
            Reset
          </button>
        </div>

        {/* Search and Filter */}
        <div className="departments-toolbar">
          <div className="departments-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search department, description or head..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            className="departments-filter"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        {/* Table */}
        <div className="departments-table-wrapper">
          <table className="departments-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Department Head</th>
                <th>Location</th>
                <th>Doctors</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredDepartments.map((department) => (
                <tr key={department.id}>
                  <td>
                    <div className="department-name-cell">
                      <div className="department-table-icon">
                        <Building2 size={19} />
                      </div>
                      <div>
                        <strong>{department.name}</strong>
                        <small>{department.description}</small>
                      </div>
                    </div>
                  </td>

                  <td>{department.head || "Not assigned"}</td>

                  <td>
                    <span className="department-location">
                      <MapPin size={14} />
                      {department.location || "Not specified"}
                    </span>
                  </td>

                  <td>
                    <span className="department-doctor-count">
                      {department.doctors}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`department-status ${
                        department.status === "Active"
                          ? "active"
                          : "inactive"
                      }`}
                    >
                      {department.status}
                    </span>
                  </td>

                  <td>
                    <div className="department-actions">
                      <button
                        className="department-action view"
                        title="View Department"
                        onClick={() => setSelectedDepartment(department)}
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        className="department-action edit"
                        title="Edit Department"
                        onClick={() => openEditModal(department)}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        className="department-action delete"
                        title="Delete Department"
                        onClick={() => handleDelete(department)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredDepartments.length === 0 && (
            <div className="departments-empty">
              <Building2 size={42} />
              <h3>No Departments Found</h3>
              <p>Try changing your search or filters.</p>
              <button onClick={resetFilters}>Clear Filters</button>
            </div>
          )}
        </div>
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="department-modal-overlay" onClick={closeModal}>
          <div
            className="department-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="department-modal-header">
              <div>
                <h2>
                  {editingId !== null
                    ? "Edit Department"
                    : "Add New Department"}
                </h2>
                <p>Enter department information below.</p>
              </div>

              <button onClick={closeModal} className="department-modal-close">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {formError && (
                <div className="department-form-error">{formError}</div>
              )}

              <div className="department-form-group">
                <label>Department Name *</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleInputChange}
                  placeholder="Enter department name"
                  required
                />
              </div>

              <div className="department-form-group">
                <label>Description *</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleInputChange}
                  placeholder="Enter department description"
                  rows="3"
                  required
                />
              </div>

              <div className="department-form-row">
                <div className="department-form-group">
                  <label>Department Head</label>
                  <input
                    name="head"
                    value={form.head}
                    onChange={handleInputChange}
                    placeholder="Enter doctor name"
                  />
                </div>

                <div className="department-form-group">
                  <label>Location</label>
                  <input
                    name="location"
                    value={form.location}
                    onChange={handleInputChange}
                    placeholder="e.g. First Floor"
                  />
                </div>
              </div>

              <div className="department-form-row">
                <div className="department-form-group">
                  <label>Number of Doctors</label>
                  <input
                    type="number"
                    name="doctors"
                    min="0"
                    value={form.doctors}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="department-form-group">
                  <label>Status</label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleInputChange}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="department-modal-actions">
                <button
                  type="button"
                  className="department-cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button type="submit" className="department-save-btn">
                  {editingId !== null
                    ? "Update Department"
                    : "Save Department"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Department Modal */}
      {selectedDepartment && (
        <div
          className="department-modal-overlay"
          onClick={() => setSelectedDepartment(null)}
        >
          <div
            className="department-modal department-view-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="department-modal-header">
              <div>
                <h2>Department Details</h2>
                <p>Department information</p>
              </div>

              <button
                className="department-modal-close"
                onClick={() => setSelectedDepartment(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="department-detail-icon">
              <Building2 size={30} />
            </div>

            <h3 className="department-detail-name">
              {selectedDepartment.name}
            </h3>

            <p className="department-detail-description">
              {selectedDepartment.description}
            </p>

            <div className="department-detail-list">
              <div>
                <span>Department Head</span>
                <strong>{selectedDepartment.head || "Not assigned"}</strong>
              </div>

              <div>
                <span>Location</span>
                <strong>{selectedDepartment.location || "Not specified"}</strong>
              </div>

              <div>
                <span>Number of Doctors</span>
                <strong>{selectedDepartment.doctors}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong>{selectedDepartment.status}</strong>
              </div>
            </div>

            <button
              className="department-save-btn department-view-done"
              onClick={() => setSelectedDepartment(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDepartments;
