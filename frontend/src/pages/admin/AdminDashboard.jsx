
import { useEffect, useState } from "react";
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
  Activity,
} from "lucide-react";
import { Link } from "react-router-dom";

import {
  getPatients,
  getDoctors,
  getAppointments,
  getDepartments,
  getDashboardStats,
} from "../../services/api";

import AdminSidebar from "./AdminSidebar";
import "./AdminDashboard.css";

const getArray = (response) => {
  const result = response?.data;

  if (Array.isArray(result)) return result;
  if (Array.isArray(result?.data)) return result.data;
  if (Array.isArray(result?.data?.data)) return result.data.data;

  return [];
};

const getCount = (response) => {
  const result = response?.data;

  if (typeof result?.count === "number") return result.count;
  if (Array.isArray(result?.data)) return result.data.length;
  if (Array.isArray(result)) return result.length;

  return 0;
};

function AdminDashboard() {
  const [stats, setStats] = useState({
    patients: 0,
    doctors: 0,
    appointments: 0,
    departments: 0,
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

      const patientsResponse =
        results[0].status === "fulfilled"
          ? results[0].value
          : null;

      const doctorsResponse =
        results[1].status === "fulfilled"
          ? results[1].value
          : null;

      const appointmentsResponse =
        results[2].status === "fulfilled"
          ? results[2].value
          : null;

      const departmentsResponse =
        results[3].status === "fulfilled"
          ? results[3].value
          : null;

      const dashboardResponse =
        results[4].status === "fulfilled"
          ? results[4].value
          : null;

      const patientList = getArray(patientsResponse);
      const doctorList = getArray(doctorsResponse);
      const appointmentList = getArray(appointmentsResponse);
      const departmentList = getArray(departmentsResponse);

      const serverStats =
        dashboardResponse?.data?.data ||
        dashboardResponse?.data ||
        {};

      setStats({
        patients:
          serverStats.totalPatients ??
          serverStats.patients ??
          patientList.length ??
          getCount(patientsResponse),

        doctors:
          serverStats.totalDoctors ??
          serverStats.doctors ??
          doctorList.length ??
          getCount(doctorsResponse),

        appointments:
          serverStats.totalAppointments ??
          serverStats.appointments ??
          appointmentList.length ??
          getCount(appointmentsResponse),

        departments:
          serverStats.totalDepartments ??
          serverStats.departments ??
          departmentList.length ??
          getCount(departmentsResponse),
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
      console.error("Dashboard Error:", err);
      setError(
        "Something went wrong while loading dashboard."
      );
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
      return "admin-status-success";
    }

    if (value === "cancelled") {
      return "admin-status-danger";
    }

    return "admin-status-warning";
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
      description: "Registered doctors",
    },
    {
      title: "Appointments",
      value: stats.appointments,
      icon: <CalendarCheck size={23} />,
      color: "purple",
      description: "Total appointments",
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
    <div className="admin-dashboard-layout">

      {/* ADMIN SIDEBAR */}
      <AdminSidebar />

      {/* MAIN DASHBOARD */}
      <main className="admin-dashboard-main">
        <div className="admin-dashboard">

          {/* PAGE HEADER */}
          <div className="admin-dashboard-header">
            <div>
              <span className="admin-eyebrow">
                ADMIN PANEL
              </span>

              <h1>Dashboard Overview</h1>

              <p>
                Welcome back! Here is your hospital activity
                overview.
              </p>
            </div>

            <button
              className="admin-refresh-btn"
              onClick={fetchDashboardData}
              disabled={loading}
            >
              <RefreshCw
                size={17}
                className={loading ? "admin-spin" : ""}
              />

              {loading ? "Refreshing..." : "Refresh"}
            </button>
          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <div className="admin-dashboard-error">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          {/* STATISTICS CARDS */}
          <div className="admin-stats-grid">
            {cards.map((card) => (
              <div
                className="admin-stat-card"
                key={card.title}
              >
                <div
                  className={`admin-stat-icon ${card.color}`}
                >
                  {card.icon}
                </div>

                <div className="admin-stat-content">
                  <p>{card.title}</p>

                  <h2>
                    {loading ? "..." : card.value}
                  </h2>

                  <span>{card.description}</span>
                </div>

                <ArrowUpRight
                  className="admin-stat-arrow"
                  size={20}
                />
              </div>
            ))}
          </div>

          {/* RECENT APPOINTMENTS */}
          <div className="admin-dashboard-content">
            <section className="admin-panel admin-recent-panel">

              <div className="admin-panel-header">
                <div>
                  <h2>Recent Appointments</h2>
                  <p>Latest hospital appointments</p>
                </div>

                <Link
                  to="/admin/appointments"
                  className="admin-view-all"
                >
                  View All
                  <ArrowUpRight size={16} />
                </Link>
              </div>

              {loading ? (
                <div className="admin-empty-state">
                  Loading appointments...
                </div>
              ) : appointments.length === 0 ? (
                <div className="admin-empty-state">
                  <CalendarCheck size={38} />

                  <h3>No Appointments Found</h3>

                  <p>
                    Appointments will appear here when available.
                  </p>
                </div>
              ) : (
                <div className="admin-table-wrapper">
                  <table className="admin-table">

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
                              className={`admin-status ${getStatusClass(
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
          </div>

          {/* BOTTOM INFORMATION */}
          <section className="admin-bottom-panel">
            <div className="admin-bottom-icon">
              <Activity size={23} />
            </div>

            <div>
              <h3>Hospital Management System</h3>

              <p>
                Monitor hospital operations, manage resources and
                keep patient services organized.
              </p>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
