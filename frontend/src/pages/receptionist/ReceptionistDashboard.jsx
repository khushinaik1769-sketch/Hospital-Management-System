
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Users,
  Stethoscope,
  CalendarCheck,
  Building2,
  RefreshCw,
  ArrowUpRight,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  UserPlus,
  CalendarPlus,
  Search,
  Activity,
} from "lucide-react";

import {
  getPatients,
  getDoctors,
  getAppointments,
  getDepartments,
  getDashboardStats,
} from "../../services/api";

import ReceptionistSidebar from "./ReceptionistSidebar";
import ReceptionistNavbar from "./ReceptionistNavbar";

import "./ReceptionistDashboard.css";

const getArray = (response) => {
  const result = response?.data;

  if (Array.isArray(result)) return result;
  if (Array.isArray(result?.data)) return result.data;
  if (Array.isArray(result?.data?.data)) return result.data.data;

  return [];
};

const getCount = (response) => {
  const result = response?.data;

  if (typeof result?.count === "number") {
    return result.count;
  }

  if (Array.isArray(result)) return result.length;
  if (Array.isArray(result?.data)) return result.data.length;

  return 0;
};

function ReceptionistDashboard() {
  const [stats, setStats] = useState({
    patients: 0,
    doctors: 0,
    appointments: 0,
    departments: 0,
    todayAppointments: 0,
  });

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Dashboard Data
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const results = await Promise.allSettled([
        getPatients(),
        getDoctors(),
        getAppointments(),
        getDepartments(),
        getDashboardStats(),
      ]);

      const patientResponse =
        results[0].status === "fulfilled"
          ? results[0].value
          : null;

      const doctorResponse =
        results[1].status === "fulfilled"
          ? results[1].value
          : null;

      const appointmentResponse =
        results[2].status === "fulfilled"
          ? results[2].value
          : null;

      const departmentResponse =
        results[3].status === "fulfilled"
          ? results[3].value
          : null;

      const dashboardResponse =
        results[4].status === "fulfilled"
          ? results[4].value
          : null;

      const patientList = getArray(patientResponse);
      const doctorList = getArray(doctorResponse);
      const appointmentList = getArray(appointmentResponse);
      const departmentList = getArray(departmentResponse);

      const serverStats =
        dashboardResponse?.data?.data ||
        dashboardResponse?.data ||
        {};

      // Calculate Today's Appointments
      const today = new Date();

      const todayAppointments = appointmentList.filter((item) => {
        if (!item.appointmentDate) return false;

        const appointmentDate = new Date(item.appointmentDate);

        return (
          appointmentDate.getDate() === today.getDate() &&
          appointmentDate.getMonth() === today.getMonth() &&
          appointmentDate.getFullYear() === today.getFullYear()
        );
      });

      setStats({
        patients:
          serverStats.totalPatients ??
          serverStats.patients ??
          getCount(patientResponse),

        doctors:
          serverStats.totalDoctors ??
          serverStats.doctors ??
          getCount(doctorResponse),

        appointments:
          serverStats.totalAppointments ??
          serverStats.appointments ??
          getCount(appointmentResponse),

        departments:
          serverStats.totalDepartments ??
          serverStats.departments ??
          getCount(departmentResponse),

        todayAppointments:
          serverStats.todayAppointments ??
          todayAppointments.length,
      });

      setAppointments(
        appointmentList.length > 0
          ? appointmentList
          : Array.isArray(serverStats.recentAppointments)
          ? serverStats.recentAppointments
          : []
      );

      if (results.every((item) => item.status === "rejected")) {
        setError(
          "Unable to load dashboard data. Please check your API."
        );
      }
    } catch (err) {
      console.error("Receptionist Dashboard Error:", err);
      setError("Something went wrong while loading dashboard.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Format Date
  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Status Class
  const getStatusClass = (status) => {
    const value = status?.toLowerCase();

    if (value === "confirmed" || value === "completed") {
      return "receptionist-status-success";
    }

    if (value === "cancelled") {
      return "receptionist-status-danger";
    }

    return "receptionist-status-warning";
  };

  // Status Icon
  const getStatusIcon = (status) => {
    const value = status?.toLowerCase();

    if (value === "confirmed" || value === "completed") {
      return <CheckCircle size={14} />;
    }

    if (value === "cancelled") {
      return <XCircle size={14} />;
    }

    return <Clock size={14} />;
  };

  // Dashboard Cards
  const cards = [
    {
      title: "Total Patients",
      value: stats.patients,
      icon: <Users size={23} />,
      color: "blue",
      description: "Registered patients",
    },
    {
      title: "Total Doctors",
      value: stats.doctors,
      icon: <Stethoscope size={23} />,
      color: "green",
      description: "Available doctor records",
    },
    {
      title: "Today's Appointments",
      value: stats.todayAppointments,
      icon: <CalendarCheck size={23} />,
      color: "purple",
      description: "Scheduled for today",
    },
    {
      title: "Departments",
      value: stats.departments,
      icon: <Building2 size={23} />,
      color: "orange",
      description: "Hospital departments",
    },
  ];

  return (
    <div className="receptionist-dashboard-layout">

      {/* SIDEBAR */}
      <ReceptionistSidebar />

      {/* MAIN CONTENT */}
      <main className="receptionist-dashboard-main">

        {/* NAVBAR */}
        <ReceptionistNavbar />

        <div className="receptionist-dashboard">

          {/* HEADER */}
          <div className="receptionist-dashboard-header">
            <div>
              <span className="receptionist-eyebrow">
                RECEPTIONIST PANEL
              </span>

              <h1>Dashboard Overview</h1>

              <p>
                Welcome! Manage patient registrations and
                hospital appointments from here.
              </p>
            </div>

            <button
              className="receptionist-refresh-btn"
              onClick={fetchDashboardData}
              disabled={loading}
            >
              <RefreshCw
                size={17}
                className={loading ? "receptionist-spin" : ""}
              />

              {loading ? "Refreshing..." : "Refresh"}
            </button>
          </div>

          {/* ERROR */}
          {error && (
            <div className="receptionist-dashboard-error">
              <AlertCircle size={19} />
              {error}
            </div>
          )}

          {/* STATISTICS */}
          <div className="receptionist-stats-grid">
            {cards.map((card) => (
              <div
                className="receptionist-stat-card"
                key={card.title}
              >
                <div
                  className={`receptionist-stat-icon ${card.color}`}
                >
                  {card.icon}
                </div>

                <div className="receptionist-stat-content">
                  <p>{card.title}</p>

                  <h2>
                    {loading ? "..." : card.value}
                  </h2>

                  <span>{card.description}</span>
                </div>

                <ArrowUpRight
                  className="receptionist-stat-arrow"
                  size={20}
                />
              </div>
            ))}
          </div>

          {/* QUICK ACTIONS */}
          <section className="receptionist-panel">
            <div className="receptionist-panel-header">
              <div>
                <h2>Quick Actions</h2>
                <p>Frequently used receptionist operations</p>
              </div>
            </div>

            <div className="receptionist-quick-grid">

              <Link
                to="/receptionist/patients"
                className="receptionist-quick-card"
              >
                <div className="receptionist-quick-icon blue">
                  <UserPlus size={24} />
                </div>

                <div>
                  <h3>Register Patient</h3>
                  <p>Add a new patient</p>
                </div>

                <ArrowUpRight size={19} />
              </Link>

              <Link
                to="/receptionist/appointments"
                className="receptionist-quick-card"
              >
                <div className="receptionist-quick-icon green">
                  <CalendarPlus size={24} />
                </div>

                <div>
                  <h3>Book Appointment</h3>
                  <p>Schedule a patient visit</p>
                </div>

                <ArrowUpRight size={19} />
              </Link>

              <Link
                to="/receptionist/doctors"
                className="receptionist-quick-card"
              >
                <div className="receptionist-quick-icon purple">
                  <Stethoscope size={24} />
                </div>

                <div>
                  <h3>View Doctors</h3>
                  <p>Check doctor information</p>
                </div>

                <ArrowUpRight size={19} />
              </Link>

              <Link
                to="/receptionist/patients"
                className="receptionist-quick-card"
              >
                <div className="receptionist-quick-icon orange">
                  <Search size={24} />
                </div>

                <div>
                  <h3>Find Patient</h3>
                  <p>Search patient records</p>
                </div>

                <ArrowUpRight size={19} />
              </Link>

            </div>
          </section>

          {/* RECENT APPOINTMENTS */}
          <section className="receptionist-panel receptionist-recent-panel">

            <div className="receptionist-panel-header">
              <div>
                <h2>Recent Appointments</h2>
                <p>Latest hospital appointment records</p>
              </div>

              <Link
                to="/receptionist/appointments"
                className="receptionist-view-all"
              >
                View All
                <ArrowUpRight size={16} />
              </Link>
            </div>

            {loading ? (
              <div className="receptionist-empty-state">
                Loading appointments...
              </div>
            ) : appointments.length === 0 ? (
              <div className="receptionist-empty-state">
                <CalendarCheck size={38} />

                <h3>No Appointments Found</h3>

                <p>
                  New appointments will appear here.
                </p>
              </div>
            ) : (
              <div className="receptionist-table-wrapper">
                <table className="receptionist-table">

                  <thead>
                    <tr>
                      <th>Appointment ID</th>
                      <th>Patient</th>
                      <th>Doctor</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {appointments.slice(0, 6).map((item, index) => (
                      <tr key={item._id || index}>
                        <td>
                          <strong>
                            {item.appointmentId ||
                              item._id?.slice(-7) ||
                              "N/A"}
                          </strong>
                        </td>

                        <td>
                          {item.patient?.firstName
                            ? `${item.patient.firstName} ${
                                item.patient.lastName || ""
                              }`
                            : item.patient?.fullName || "Patient"}
                        </td>

                        <td>
                          {item.doctor?.firstName
                            ? `Dr. ${item.doctor.firstName} ${
                                item.doctor.lastName || ""
                              }`
                            : item.doctor?.fullName || "Doctor"}
                        </td>

                        <td>
                          {formatDate(item.appointmentDate)}
                        </td>

                        <td>
                          <span
                            className={`receptionist-status ${getStatusClass(
                              item.status
                            )}`}
                          >
                            {getStatusIcon(item.status)}
                            {item.status || "Scheduled"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>

                </table>
              </div>
            )}
          </section>

          {/* BOTTOM INFORMATION */}
          <section className="receptionist-bottom-panel">
            <div className="receptionist-bottom-icon">
              <Activity size={24} />
            </div>

            <div>
              <h3>Hospital Reception Management</h3>
              <p>
                Manage patient information, appointments and
                daily reception activities efficiently.
              </p>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}

export default ReceptionistDashboard;
