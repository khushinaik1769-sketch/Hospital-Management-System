import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  RefreshCw,
  UserRound,
  ChevronRight,
} from "lucide-react";
import { getAppointments } from "../services/api";
import useAuth from "../hooks/useAuth";
import "./DoctorSchedule.css";

function DoctorSchedule() {
  const { user } = useAuth();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getId = (value) => {
    if (!value) return "";
    if (typeof value === "object") {
      return String(value._id || value.id || "");
    }
    return String(value);
  };

  const getAppointmentDate = (appointment) =>
    appointment.appointmentDate ||
    appointment.date ||
    appointment.scheduledAt ||
    appointment.appointment?.date ||
    "";

  const getAppointmentTime = (appointment) =>
    appointment.appointmentTime ||
    appointment.time ||
    appointment.scheduledTime ||
    appointment.appointment?.time ||
    "";

  const getPatientName = (appointment) => {
    const patient = appointment.patient;

    if (patient && typeof patient === "object") {
      return (
        patient.fullName ||
        patient.name ||
        patient.username ||
        appointment.patientName ||
        "Patient"
      );
    }

    return appointment.patientName || "Patient";
  };

  const getStatus = (appointment) =>
    String(appointment.status || "Pending").toLowerCase();

  const loadAppointments = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAppointments();
      const data = response?.data;

      const list = Array.isArray(data)
        ? data
        : data?.appointments ??
          data?.data?.appointments ??
          data?.data?.data ??
          data?.data ??
          [];

      if (!Array.isArray(list)) {
        throw new Error("Unexpected appointments response");
      }

      setAppointments(list);
    } catch (err) {
      console.error("Failed to load schedule:", err);
      setError("Appointments load hot nahit. Please refresh and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  const myAppointments = useMemo(() => {
    const doctorId = getId(user?._id || user?.id || user?.userId);

    // If the login user has an ID, show appointments assigned to that doctor.
    // If no ID is available, don't accidentally display all doctors' appointments.
    if (!doctorId) return [];

    return appointments.filter((appointment) => {
      const doctor =
        appointment.doctor ||
        appointment.doctorId ||
        appointment.assignedDoctor;

      return getId(doctor) === doctorId;
    });
  }, [appointments, user]);

  const todayAppointments = useMemo(() => {
    const now = new Date();

    return myAppointments
      .filter((appointment) => {
        const dateValue = getAppointmentDate(appointment);
        if (!dateValue) return false;

        const date = new Date(dateValue);
        if (Number.isNaN(date.getTime())) return false;

        return (
          date.getFullYear() === now.getFullYear() &&
          date.getMonth() === now.getMonth() &&
          date.getDate() === now.getDate()
        );
      })
      .sort((a, b) => {
        const timeA = getAppointmentTime(a);
        const timeB = getAppointmentTime(b);

        return String(timeA).localeCompare(String(timeB));
      });
  }, [myAppointments]);

  const formatTime = (appointment) => {
    const time = getAppointmentTime(appointment);

    if (time) {
      const match = String(time).match(/^(\d{1,2}):(\d{2})/);

      if (match) {
        const date = new Date();
        date.setHours(Number(match[1]), Number(match[2]), 0, 0);

        return date.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
      }

      return String(time);
    }

    const dateValue = getAppointmentDate(appointment);

    if (dateValue) {
      const date = new Date(dateValue);

      if (!Number.isNaN(date.getTime())) {
        return date.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
      }
    }

    return "Time not set";
  };

  const formatStatus = (status) =>
    status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <section className="doctor-schedule-card">
      <div className="doctor-schedule-header">
        <div>
          <h2>Today's Schedule</h2>
          <p>Your appointments at a glance</p>
        </div>

        <button
          type="button"
          className="doctor-schedule-refresh"
          onClick={loadAppointments}
          disabled={loading}
          title="Refresh schedule"
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>

      <div className="doctor-schedule-columns">
        <span>Time</span>
        <span>Patient</span>
        <span>Status</span>
      </div>

      {loading ? (
        <div className="doctor-schedule-message">
          <RefreshCw size={24} className="doctor-schedule-spinner" />
          <p>Loading appointments...</p>
        </div>
      ) : error ? (
        <div className="doctor-schedule-message doctor-schedule-error">
          <p>{error}</p>
          <button type="button" onClick={loadAppointments}>
            Try Again
          </button>
        </div>
      ) : todayAppointments.length === 0 ? (
        <div className="doctor-schedule-message">
          <CalendarDays size={36} />
          <p>No appointments found for today.</p>
          <span>Today's scheduled appointments will appear here.</span>
        </div>
      ) : (
        <div className="doctor-schedule-list">
          {todayAppointments.map((appointment, index) => {
            const status = getStatus(appointment);

            return (
              <div
                className="doctor-schedule-row"
                key={appointment._id || appointment.id || index}
              >
                <div className="doctor-schedule-time">
                  <Clock size={15} />
                  <span>{formatTime(appointment)}</span>
                </div>

                <div className="doctor-schedule-patient">
                  <div className="doctor-schedule-patient-icon">
                    <UserRound size={18} />
                  </div>
                  <div>
                    <strong>{getPatientName(appointment)}</strong>
                    <span>
                      {appointment.reason ||
                        appointment.problem ||
                        appointment.department ||
                        "Consultation"}
                    </span>
                  </div>
                </div>

                <div>
                  <span
                    className={`doctor-schedule-status status-${status.replace(
                      /[^a-z0-9-]/g,
                      ""
                    )}`}
                  >
                    {formatStatus(status)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Link
        to="/doctor-appointments"
        className="doctor-schedule-view-all"
      >
        View all appointments
        <ChevronRight size={17} />
      </Link>
    </section>
  );
}

export default DoctorSchedule;