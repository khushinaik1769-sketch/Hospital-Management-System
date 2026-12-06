
import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  Stethoscope,
  CalendarDays,
  UserRound,
  Phone,
  Mail,
  Clock,
  Filter,
  RefreshCw,
  AlertCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "./FindDoctor.css";

function FindDoctor() {
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Doctors and Departments
  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [doctorResponse, departmentResponse] = await Promise.all([
        API.get("/doctors"),
        API.get("/departments"),
      ]);

      const doctorData =
        doctorResponse.data?.data ||
        doctorResponse.data?.doctors ||
        doctorResponse.data;

      const departmentData =
        departmentResponse.data?.data ||
        departmentResponse.data?.departments ||
        departmentResponse.data;

      setDoctors(Array.isArray(doctorData) ? doctorData : []);
      setDepartments(
        Array.isArray(departmentData) ? departmentData : []
      );
    } catch (err) {
      console.error("Find Doctor Error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load doctors. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Get Doctor Name
  const getDoctorName = (doctor) => {
    if (doctor.name) return doctor.name;

    return `Dr. ${doctor.firstName || ""} ${doctor.lastName || ""}`.trim();
  };

  // Get Department Name
  const getDepartmentName = (doctor) => {
    if (typeof doctor.department === "object" && doctor.department) {
      return (
        doctor.department.name ||
        doctor.department.departmentName ||
        "General"
      );
    }

    const department = departments.find(
      (item) => item._id === doctor.department
    );

    return (
      department?.name ||
      department?.departmentName ||
      doctor.specialization ||
      "General"
    );
  };

  // Search and Department Filter
  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const doctorName = getDoctorName(doctor).toLowerCase();
      const specialization = (
        doctor.specialization ||
        doctor.speciality ||
        ""
      ).toLowerCase();
      const departmentName = getDepartmentName(doctor).toLowerCase();

      const searchText = search.toLowerCase();

      const matchesSearch =
        doctorName.includes(searchText) ||
        specialization.includes(searchText) ||
        departmentName.includes(searchText);

      const matchesDepartment =
        selectedDepartment === "All" ||
        departmentName === selectedDepartment.toLowerCase();

      return matchesSearch && matchesDepartment;
    });
  }, [doctors, search, selectedDepartment, departments]);

  // Book Appointment
  const handleBookAppointment = (doctor) => {
    navigate("/patient/book-appointment", {
      state: { selectedDoctor: doctor },
    });
  };

  return (
    <div className="find-doctor-page">

      {/* Header */}
      <div className="find-doctor-header">
        <div>
          <span className="find-doctor-label">
            PATIENT PORTAL
          </span>

          <h1>Find a Doctor</h1>

          <p>
            Search for experienced doctors and book your appointment.
          </p>
        </div>

        <div className="find-doctor-header-icon">
          <Stethoscope size={38} />
        </div>
      </div>

      {/* Search Section */}
      <div className="doctor-search-section">

        <div className="doctor-search-box">
          <Search size={21} />

          <input
            type="text"
            placeholder="Search doctor, specialization..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="clear-search-btn"
            >
              Clear
            </button>
          )}
        </div>

        <div className="doctor-filter-box">
          <Filter size={19} />

          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
          >
            <option value="All">All Departments</option>

            {departments.map((department) => (
              <option
                key={department._id}
                value={
                  department.name ||
                  department.departmentName
                }
              >
                {department.name ||
                  department.departmentName}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* Statistics */}
      <div className="doctor-results-info">
        <div>
          <h3>Available Doctors</h3>
          <p>
            {filteredDoctors.length} doctor(s) found
          </p>
        </div>

        <button
          type="button"
          className="refresh-doctors-btn"
          onClick={fetchData}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="doctor-loading">
          <div className="doctor-spinner"></div>
          <p>Loading doctors...</p>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="doctor-error">
          <AlertCircle size={22} />
          <p>{error}</p>

          <button type="button" onClick={fetchData}>
            Try Again
          </button>
        </div>
      )}

      {/* Doctor Cards */}
      {!loading && !error && (
        <>
          {filteredDoctors.length > 0 ? (
            <div className="doctors-grid">

              {filteredDoctors.map((doctor) => (
                <div
                  className="doctor-card"
                  key={doctor._id}
                >

                  {/* Doctor Card Header */}
                  <div className="doctor-card-top">

                    <div className="doctor-avatar">
                      <UserRound size={34} />
                    </div>

                    <div className="doctor-basic-info">
                      <h3>{getDoctorName(doctor)}</h3>

                      <span className="doctor-specialization">
                        {doctor.specialization ||
                          doctor.speciality ||
                          "Medical Specialist"}
                      </span>
                    </div>

                  </div>

                  {/* Department */}
                  <div className="doctor-department">
                    <Stethoscope size={17} />
                    <span>{getDepartmentName(doctor)}</span>
                  </div>

                  {/* Doctor Details */}
                  <div className="doctor-details-list">

                    <div>
                      <Clock size={17} />
                      <span>
                        Experience:{" "}
                        {doctor.experience
                          ? `${doctor.experience} years`
                          : "Not specified"}
                      </span>
                    </div>

                    <div>
                      <Phone size={17} />
                      <span>
                        {doctor.phone || "Phone not available"}
                      </span>
                    </div>

                    <div>
                      <Mail size={17} />
                      <span>
                        {doctor.email || "Email not available"}
                      </span>
                    </div>

                  </div>

                  {/* Appointment Button */}
                  <button
                    type="button"
                    className="book-doctor-btn"
                    onClick={() => handleBookAppointment(doctor)}
                  >
                    <CalendarDays size={18} />
                    Book Appointment
                  </button>

                </div>
              ))}

            </div>
          ) : (
            <div className="no-doctors-found">
              <Stethoscope size={45} />

              <h3>No Doctors Found</h3>

              <p>
                Try changing your search or department filter.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedDepartment("All");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </>
      )}

    </div>
  );
}

export default FindDoctor;
