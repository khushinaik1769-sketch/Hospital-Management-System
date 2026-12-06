
import React, { useEffect, useState } from "react";
import { Building2, Search, RefreshCw, MapPin, UserRound } from "lucide-react";
import API from "../../services/api";
import "./PatientDepartments.css";

const PatientDepartments = () => {
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDepartments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/departments");
      const result = response.data?.data || response.data || [];

      setDepartments(Array.isArray(result) ? result : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load departments. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const filteredDepartments = departments.filter((department) =>
    `${department.name || ""} ${department.description || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="patient-departments-page">
      <div className="pd-page-header">
        <div>
          <h1>Hospital Departments</h1>
          <p>Explore the medical departments available in our hospital.</p>
        </div>

        <button className="pd-refresh-btn" onClick={fetchDepartments}>
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      <div className="pd-search-box">
        <Search size={20} />
        <input
          type="text"
          placeholder="Search departments..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="pd-message">Loading departments...</div>
      ) : error ? (
        <div className="pd-error">
          <p>{error}</p>
          <button onClick={fetchDepartments}>Try Again</button>
        </div>
      ) : filteredDepartments.length === 0 ? (
        <div className="pd-empty">
          <Building2 size={42} />
          <h3>No Departments Found</h3>
          <p>
            {search
              ? "Try searching with another department name."
              : "No departments are currently available."}
          </p>
        </div>
      ) : (
        <>
          <div className="pd-results-count">
            Showing {filteredDepartments.length} department(s)
          </div>

          <div className="pd-department-grid">
            {filteredDepartments.map((department) => (
              <div className="pd-department-card" key={department._id}>
                <div className="pd-card-icon">
                  <Building2 size={26} />
                </div>

                <div className="pd-card-content">
                  <h3>{department.name || "Department"}</h3>

                  <p className="pd-description">
                    {department.description || "No description available."}
                  </p>

                  <div className="pd-detail">
                    <MapPin size={16} />
                    <span>{department.location || "Location not specified"}</span>
                  </div>

                  <div className="pd-detail">
                    <UserRound size={16} />
                    <span>
                      {department.head?.firstName
                        ? `${department.head.firstName} ${department.head.lastName || ""}`
                        : "Department head not assigned"}
                    </span>
                  </div>

                  <span
                    className={`pd-status ${
                      department.status === "Active" ? "active" : "inactive"
                    }`}
                  >
                    {department.status || "Unknown"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default PatientDepartments;
