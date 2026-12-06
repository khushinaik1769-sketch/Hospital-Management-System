
import React, { useEffect, useState } from "react";
import { CalendarDays, Clock, User, RefreshCw } from "lucide-react";
import API from "../../services/api";
import "./MyAppointments.css";
function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/appointments/my-appointments");
      const result = response.data;

      setAppointments(
        Array.isArray(result.data)
          ? result.data
          : Array.isArray(result)
          ? result
          : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load your appointments."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case "confirmed":
        return "status confirmed";
      case "completed":
        return "status completed";
      case "cancelled":
        return "status cancelled";
      default:
        return "status scheduled";
    }
  };

  if (loading) {
    return <div className="portal-loading">Loading appointments...</div>;
  }

  return (
    <div className="portal-page">
      <div className="portal-header">
        <div>
          <h2>My Appointments</h2>
          <p>View and manage your hospital appointments.</p>
        </div>

        <button className="refresh-btn" onClick={fetchAppointments}>
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {error && <div className="portal-error">{error}</div>}

      <div className="portal-summary">
        <h3>Total Appointments: {appointments.length}</h3>
      </div>

      {appointments.length === 0 ? (
        <div className="portal-empty">
          <CalendarDays size={40} />
          <h3>No Appointments Found</h3>
          <p>Your appointments will appear here.</p>
        </div>
      ) : (
        <div className="portal-list">
          {appointments.map((item) => (
            <div className="portal-card" key={item._id}>
              <div className="portal-card-top">
                <h3>{item.appointmentId || "Appointment"}</h3>
                <span className={getStatusClass(item.status)}>
                  {item.status || "Scheduled"}
                </span>
              </div>

              <p>
                <User size={16} /> Doctor:{" "}
                {item.doctor?.firstName
                  ? `Dr. ${item.doctor.firstName} ${item.doctor.lastName}`
                  : "Not assigned"}
              </p>

              <p>
                <CalendarDays size={16} /> Date:{" "}
                {item.appointmentDate
                  ? new Date(item.appointmentDate).toLocaleDateString()
                  : "Not available"}
              </p>

              <p>
                <Clock size={16} /> Time: {item.appointmentTime || "Not available"}
              </p>

              <p>Reason: {item.reason || "Not specified"}</p>
              <p>Department: {item.department?.name || "Not specified"}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyAppointments;
