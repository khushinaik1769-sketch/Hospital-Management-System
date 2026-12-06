
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Search,
  RefreshCw,
  Clock,
} from "lucide-react";
import { getAppointments } from "../services/api";
import useAuth from "../hooks/useAuth";
import "./DoctorAppointments.css";

function DoctorAppointments() {
  const { user } = useAuth();

  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getId = (value) => {
    if (!value) return "";
    if (typeof value === "object") {
      return String(value._id || value.id || "");
    }
    return String(value);
  };

  const loadAppointments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAppointments();
      const data = response.data;

      const list = Array.isArray(data)
        ? data
        : data?.appointments ??
          data?.data?.appointments ??
          data?.data?.data ??
          data?.data ??
          [];

      setAppointments(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error(err);
      setError("Unable to load appointments. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const doctorId = getId(user?._id || user?.id);

  const myAppointments = appointments.filter((item) => {
    const doctor =
      item.doctor || item.doctorId || item.assignedDoctor;

    return doctorId && getId(doctor) === doctorId;
  });

  const filteredAppointments = myAppointments.filter((item) => {
    const patientName =
      item.patient?.fullName ||
      item.patient?.name ||
      item.patientName ||
      "Patient";

    const matchesSearch = patientName
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      status === "all" ||
      String(item.status || "pending").toLowerCase() === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="doctor-appointments-page">
      <header className="doctor-appointments-header">
        <div>
          <Link to="/doctor-dashboard" className="doctor-appointments-back">
            <ArrowLeft size={17} /> Back to Dashboard
          </Link>
          <h1>My Appointments</h1>
          <p>Manage your patient appointments</p>
        </div>

        <button type="button" onClick={loadAppointments}>
          <RefreshCw size={16} /> Refresh
        </button>
      </header>

      <section className="doctor-appointments-summary">
        <CalendarDays size={28} />
        <div>
          <span>Total My Appointments</span>
          <strong>{myAppointments.length}</strong>
        </div>
      </section>

      <section className="doctor-appointments-panel">
        <div className="doctor-appointments-toolbar">
          <label>
            <Search size={17} />
            <input
              placeholder="Search patient..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {loading ? (
          <p className="doctor-appointments-message">Loading appointments...</p>
        ) : error ? (
          <div className="doctor-appointments-message">
            <p>{error}</p>
            <button type="button" onClick={loadAppointments}>Try Again</button>
          </div>
        ) : filteredAppointments.length === 0 ? (
          <div className="doctor-appointments-empty">
            <CalendarDays size={40} />
            <h3>No appointments found</h3>
            <p>Appointments assigned to your doctor account will appear here.</p>
          </div>
        ) : (
          <div className="doctor-appointments-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {filteredAppointments.map((item) => (
                  <tr key={item._id}>
                    <td>
                      {item.patient?.fullName ||
                        item.patient?.name ||
                        item.patientName ||
                        "Patient"}
                    </td>
                    <td>
                      {item.appointmentDate
                        ? new Date(item.appointmentDate).toLocaleDateString()
                        : "N/A"}
                    </td>
                    <td>
                      <Clock size={14} />
                      {item.appointmentTime || "N/A"}
                    </td>
                    <td>
                      {item.reason || item.visitType || "General Visit"}
                    </td>
                    <td>
                      <span
                        className={`doctor-appointment-status ${
                          String(item.status || "pending").toLowerCase()
                        }`}
                      >
                        {item.status || "Pending"}
                      </span>
                    </td>
                    <td>
                      <Link to={`/appointments/${item._id}`}>View</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default DoctorAppointments;
