
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Stethoscope,
  RefreshCw,
  Eye,
  Mail,
  Phone,
} from "lucide-react";
import { getDoctors } from "../../services/api";
import ReceptionistSidebar from "./ReceptionistSidebar";
import ReceptionistNavbar from "./ReceptionistNavbar";
import "./ReceptionistDoctors.css";

const ReceptionistDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getDoctors();

      const data =
        response?.data?.doctors ||
        response?.data?.data ||
        response?.data ||
        [];

      setDoctors(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Doctors fetch error:", err);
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

  const getDoctorName = (doctor) =>
    doctor.fullName ||
    `${doctor.firstName || ""} ${doctor.lastName || ""}`.trim() ||
    doctor.name ||
    "Doctor";

  const filteredDoctors = useMemo(() => {
    const query = search.toLowerCase();

    return doctors.filter((doctor) => {
      const name = getDoctorName(doctor).toLowerCase();
      const email = String(doctor.email || "").toLowerCase();
      const specialization = String(
        doctor.specialization || doctor.speciality || ""
      ).toLowerCase();
      const department = String(
        doctor.department?.name || doctor.department || ""
      ).toLowerCase();

      return (
        name.includes(query) ||
        email.includes(query) ||
        specialization.includes(query) ||
        department.includes(query)
      );
    });
  }, [doctors, search]);

  return (
    <div className="receptionist-layout">
      <ReceptionistSidebar />

      <div className="receptionist-main">
        <ReceptionistNavbar />

        <main className="receptionist-doctors-page">
          <div className="doctors-page-heading">
            <div>
              <h1>Doctors</h1>
              <p>View hospital doctors and their details</p>
            </div>

            <div className="doctors-total-card">
              <Stethoscope size={23} />
              <div>
                <span>Total Doctors</span>
                <h2>{doctors.length}</h2>
              </div>
            </div>
          </div>

          <section className="doctors-list-card">
            <div className="doctors-toolbar">
              <div className="doctors-search-box">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search by name, email, specialization..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <button
                className="doctors-refresh-btn"
                onClick={fetchDoctors}
                title="Refresh doctors"
              >
                <RefreshCw size={17} />
                Refresh
              </button>
            </div>

            {error && <div className="doctors-error">{error}</div>}

            {loading ? (
              <div className="doctors-message">Loading doctors...</div>
            ) : filteredDoctors.length === 0 ? (
              <div className="doctors-empty">
                <Stethoscope size={40} />
                <h3>No doctors found</h3>
                <p>Try another search term.</p>
              </div>
            ) : (
              <div className="doctors-table-wrapper">
                <table className="doctors-table">
                  <thead>
                    <tr>
                      <th>Doctor</th>
                      <th>Specialization</th>
                      <th>Department</th>
                      <th>Contact</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredDoctors.map((doctor) => (
                      <tr key={doctor._id}>
                        <td>
                          <div className="doctor-name-cell">
                            <div className="doctor-avatar">
                              {getDoctorName(doctor).charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <strong>{getDoctorName(doctor)}</strong>
                              <small>{doctor.email || "No email"}</small>
                            </div>
                          </div>
                        </td>

                        <td>
                          {doctor.specialization ||
                            doctor.speciality ||
                            "Not specified"}
                        </td>

                        <td>
                          {doctor.department?.name ||
                            doctor.department ||
                            "Not assigned"}
                        </td>

                        <td>
                          <div className="doctor-contact">
                            <span>
                              <Mail size={14} />
                              {doctor.email || "N/A"}
                            </span>
                            <span>
                              <Phone size={14} />
                              {doctor.phone || "N/A"}
                            </span>
                          </div>
                        </td>

                        <td>
                          <Link
                            to={`/doctors/${doctor._id}`}
                            className="doctor-view-btn"
                            title="View doctor"
                          >
                            <Eye size={17} />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="doctors-footer">
              Showing {filteredDoctors.length} of {doctors.length} doctors
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default ReceptionistDoctors;
