
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  MapPin,
  Users,
  Plus,
  Eye,
  Pencil,
  Trash2,
  RefreshCw,
  Activity,
} from "lucide-react";

import { getDepartments, deleteDepartment } from "../../services/api";
import useAuth from "../../hooks/useAuth";
import "./DepartmentList.css";

export default function DepartmentList() {
  const { user } = useAuth();

  const role = String(user?.role || "").toLowerCase();
  const isAdmin = role === "admin";

  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDepartments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getDepartments();
      const result = response?.data;

      const list = Array.isArray(result)
        ? result
        : Array.isArray(result?.departments)
        ? result.departments
        : Array.isArray(result?.data)
        ? result.data
        : Array.isArray(result?.data?.departments)
        ? result.data.departments
        : [];

      setDepartments(list);
    } catch (err) {
      console.error("Department loading error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to load departments. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const handleDelete = async (id, name) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${name} department?`
    );

    if (!confirmDelete) return;

    try {
      await deleteDepartment(id);
      await loadDepartments();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Unable to delete department."
      );
    }
  };

  const activeDepartments = departments.filter(
    (department) =>
      String(department.status || "Active").toLowerCase() === "active"
  );

  const getDoctorCount = (department) => {
    if (Array.isArray(department.doctors)) {
      return department.doctors.length;
    }

    return (
      department.doctorCount ??
      department.totalDoctors ??
      null
    );
  };

  return (
    <div className="department-page">
      {/* PAGE HEADER */}
      <div className="department-page-header">
        <div>
          <span className="department-label">
            HOSPITAL MANAGEMENT
          </span>

          <h1>Departments</h1>

          <p>
            View and manage hospital departments.
          </p>
        </div>

        <div className="department-header-actions">
          <button
            className="department-refresh-btn"
            onClick={loadDepartments}
            disabled={loading}
            type="button"
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          {isAdmin && (
            <Link
              to="/departments/add"
              className="department-add-btn"
            >
              <Plus size={18} />
              Add Department
            </Link>
          )}
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="department-error">
          {error}
          <button onClick={loadDepartments} type="button">
            Retry
          </button>
        </div>
      )}

      {/* SUMMARY CARDS */}
      <section className="department-summary-grid">
        <div className="department-summary-card">
          <div className="department-summary-icon blue">
            <Building2 size={25} />
          </div>

          <div>
            <span>Total Departments</span>
            <h2>{loading ? "..." : departments.length}</h2>
          </div>
        </div>

        <div className="department-summary-card">
          <div className="department-summary-icon green">
            <Activity size={25} />
          </div>

          <div>
            <span>Active Departments</span>
            <h2>{loading ? "..." : activeDepartments.length}</h2>
          </div>
        </div>
      </section>

      {/* DEPARTMENT LIST */}
      <section className="department-list-section">
        <div className="department-section-header">
          <div>
            <h2>All Departments</h2>
            <p>Explore hospital departments and their information.</p>
          </div>

          <span className="department-count">
            {departments.length} Departments
          </span>
        </div>

        {loading ? (
          <div className="department-message">
            Loading departments...
          </div>
        ) : error ? (
          <div className="department-message">
            Unable to display departments.
          </div>
        ) : departments.length === 0 ? (
          <div className="department-empty">
            <Building2 size={42} />
            <h3>No Departments Found</h3>
            <p>
              No departments are available in the hospital.
            </p>

            {isAdmin && (
              <Link
                to="/departments/add"
                className="department-add-btn"
              >
                <Plus size={17} />
                Add First Department
              </Link>
            )}
          </div>
        ) : (
          <div className="department-cards-grid">
            {departments.map((department) => {
              const doctorCount = getDoctorCount(department);

              const status = department.status || "Active";

              return (
                <article
                  className="department-card"
                  key={department._id}
                >
                  <div className="department-card-top">
                    <div className="department-card-icon">
                      <Building2 size={25} />
                    </div>

                    <span
                      className={`department-status ${
                        String(status).toLowerCase() === "active"
                          ? "active"
                          : "inactive"
                      }`}
                    >
                      {status}
                    </span>
                  </div>

                  <h3>{department.name || "Unnamed Department"}</h3>

                  <p className="department-description">
                    {department.description ||
                      "No department description available."}
                  </p>

                  <div className="department-card-info">
                    <div>
                      <MapPin size={16} />
                      <span>
                        {department.location || "Location not available"}
                      </span>
                    </div>

                    <div>
                      <Users size={16} />
                      <span>
                        {doctorCount !== null
                          ? `${doctorCount} Doctors`
                          : "Doctor count not available"}
                      </span>
                    </div>
                  </div>

                  <div className="department-card-actions">
                    <Link
                      to={`/departments/${department._id}`}
                      className="department-view-btn"
                    >
                      <Eye size={16} />
                      View Details
                    </Link>

                    {isAdmin && (
                      <>
                        <Link
                          to={`/departments/edit/${department._id}`}
                          className="department-edit-btn"
                          title="Edit department"
                        >
                          <Pencil size={17} />
                        </Link>

                        <button
                          type="button"
                          className="department-delete-btn"
                          title="Delete department"
                          onClick={() =>
                            handleDelete(
                              department._id,
                              department.name
                            )
                          }
                        >
                          <Trash2 size={17} />
                        </button>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
