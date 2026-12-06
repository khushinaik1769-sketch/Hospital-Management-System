
import React, { useEffect, useMemo, useState } from "react";
import {
  Stethoscope,
  Search,
  RefreshCw,
  Plus,
  Eye,
  Pencil,
  Trash2,
  Mail,
  Phone,
  Filter,
  AlertCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getDoctors, deleteDoctor } from "../../services/api";
import "./AdminDoctors.css";

function AdminDoctors() {
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [specializationFilter, setSpecializationFilter] = useState("All");

  // Fetch doctors from backend
  const fetchDoctors = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getDoctors();
      const result = response.data;

      const doctorList = Array.isArray(result.data)
        ? result.data
        : Array.isArray(result)
        ? result
        : [];

      setDoctors(doctorList);
    } catch (err) {
      console.error("Fetch doctors error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to load doctors. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // Get unique specializations for filter
  const specializations = useMemo(() => {
    return [
      ...new Set(
        doctors
          .map((doctor) => doctor.specialization)
          .filter(Boolean)
      ),
    ];
  }, [doctors]);

  // Search and filters
  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const fullName =
        `${doctor.firstName || ""} ${doctor.lastName || ""}`.toLowerCase();

      const searchValue = search.toLowerCase();

      const matchesSearch =
        fullName.includes(searchValue) ||
        (doctor.email || "").toLowerCase().includes(searchValue) ||
        (doctor.phone || "").includes(searchValue) ||
        (doctor.doctorId || "").toLowerCase().includes(searchValue) ||
        (doctor.specialization || "").toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" ||
        (doctor.status || "").toLowerCase() === statusFilter.toLowerCase();

      const matchesSpecialization =
        specializationFilter === "All" ||
        doctor.specialization === specializationFilter;

      return matchesSearch && matchesStatus && matchesSpecialization;
    });
  }, [doctors, search, statusFilter, specializationFilter]);

  // Delete doctor
  const handleDelete = async (doctor) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete Dr. ${doctor.firstName} ${doctor.lastName}?`
    );

    if (!confirmed) return;

    try {
      await deleteDoctor(doctor._id);

      setDoctors((previous) =>
        previous.filter((item) => item._id !== doctor._id)
      );

      alert("Doctor deleted successfully.");
    } catch (err) {
      console.error("Delete doctor error:", err);
      alert(
        err.response?.data?.message || "Unable to delete doctor."
      );
    }
  };

  const handleAddDoctor = () => {
    navigate("/doctors/add");
  };

  const handleEditDoctor = (id) => {
    navigate(`/doctors/edit/${id}`);
  };

  const handleViewDoctor = (id) => {
    navigate(`/doctors/${id}`);
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case "available":
        return "doctor-status-available";
      case "on leave":
        return "doctor-status-leave";
      default:
        return "doctor-status-unavailable";
    }
  };

  return (
    <div className="admin-doctors-page">
      {/* PAGE HEADER */}
      <div className="doctors-page-header">
        <div>
          <span className="doctors-eyebrow">ADMIN MANAGEMENT</span>
          <h1>Doctor Management</h1>
          <p>Manage doctors, specializations and availability.</p>
        </div>

        <div className="doctors-header-actions">
          <button
            className="doctors-refresh-btn"
            onClick={fetchDoctors}
            disabled={loading}
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          <button className="doctors-add-btn" onClick={handleAddDoctor}>
            <Plus size={18} />
            Add Doctor
          </button>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="doctors-summary-grid">
        <div className="doctors-summary-card">
          <div className="doctors-summary-icon blue">
            <Stethoscope size={23} />
          </div>
          <div>
            <p>Total Doctors</p>
            <h2>{loading ? "..." : doctors.length}</h2>
          </div>
        </div>

        <div className="doctors-summary-card">
          <div className="doctors-summary-icon green">
            <Stethoscope size={23} />
          </div>
          <div>
            <p>Available</p>
            <h2>
              {loading
                ? "..."
                : doctors.filter(
                    (doctor) =>
                      doctor.status?.toLowerCase() === "available"
                  ).length}
            </h2>
          </div>
        </div>

        <div className="doctors-summary-card">
          <div className="doctors-summary-icon orange">
            <Stethoscope size={23} />
          </div>
          <div>
            <p>Unavailable / On Leave</p>
            <h2>
              {loading
                ? "..."
                : doctors.filter(
                    (doctor) =>
                      doctor.status?.toLowerCase() !== "available"
                  ).length}
            </h2>
          </div>
        </div>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="doctors-error">
          <AlertCircle size={18} />
          <span>{error}</span>
          <button onClick={fetchDoctors}>Try Again</button>
        </div>
      )}

      {/* DOCTORS TABLE */}
      <div className="doctors-table-panel">
        <div className="doctors-table-heading">
          <div>
            <h2>All Doctors</h2>
            <p>
              Showing {filteredDoctors.length} of {doctors.length} doctors
            </p>
          </div>
        </div>

        {/* SEARCH AND FILTERS */}
        <div className="doctors-toolbar">
          <div className="doctors-search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search name, email, phone, ID or specialization..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="doctors-filter-box">
            <Filter size={17} />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Available">Available</option>
              <option value="Unavailable">Unavailable</option>
              <option value="On Leave">On Leave</option>
            </select>
          </div>

          <div className="doctors-filter-box">
            <select
              value={specializationFilter}
              onChange={(e) => setSpecializationFilter(e.target.value)}
            >
              <option value="All">All Specializations</option>
              {specializations.map((specialization) => (
                <option key={specialization} value={specialization}>
                  {specialization}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* LOADING / EMPTY / TABLE */}
        {loading ? (
          <div className="doctors-loading">
            <RefreshCw size={28} className="doctors-loading-icon" />
            <p>Loading doctors...</p>
          </div>
        ) : filteredDoctors.length === 0 ? (
          <div className="doctors-empty">
            <Stethoscope size={45} />
            <h3>No Doctors Found</h3>
            <p>No doctors match your search or selected filters.</p>
            <button
              onClick={() => {
                setSearch("");
                setStatusFilter("All");
                setSpecializationFilter("All");
              }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="doctors-table-wrapper">
            <table className="doctors-table">
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Doctor ID</th>
                  <th>Contact</th>
                  <th>Specialization</th>
                  <th>Department</th>
                  <th>Experience</th>
                  <th>Fee</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredDoctors.map((doctor) => (
                  <tr key={doctor._id}>
                    <td>
                      <div className="doctor-name-cell">
                        <div className="doctor-avatar">
                          {doctor.firstName?.charAt(0)?.toUpperCase() || "D"}
                        </div>
                        <div>
                          <strong>
                            Dr. {doctor.firstName} {doctor.lastName}
                          </strong>
                          <small>{doctor.qualification || "Qualification N/A"}</small>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className="doctor-id">
                        {doctor.doctorId || "N/A"}
                      </span>
                    </td>

                    <td>
                      <div className="doctor-contact">
                        <span>
                          <Mail size={13} />
                          {doctor.email || "N/A"}
                        </span>
                        <span>
                          <Phone size={13} />
                          {doctor.phone || "N/A"}
                        </span>
                      </div>
                    </td>

                    <td>{doctor.specialization || "N/A"}</td>

                    <td>
                      {doctor.department?.name ||
                        (typeof doctor.department === "string"
                          ? "Department assigned"
                          : "Not Assigned")}
                    </td>

                    <td>{doctor.experience ?? 0} years</td>

                    <td>₹{doctor.consultationFee ?? 0}</td>

                    <td>
                      <span
                        className={`doctor-status ${getStatusClass(
                          doctor.status
                        )}`}
                      >
                        {doctor.status || "Unavailable"}
                      </span>
                    </td>

                    <td>
                      <div className="doctor-action-buttons">
                        <button
                          className="doctor-action view"
                          title="View Doctor"
                          onClick={() => handleViewDoctor(doctor._id)}
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          className="doctor-action edit"
                          title="Edit Doctor"
                          onClick={() => handleEditDoctor(doctor._id)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          className="doctor-action delete"
                          title="Delete Doctor"
                          onClick={() => handleDelete(doctor)}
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

export default AdminDoctors;
