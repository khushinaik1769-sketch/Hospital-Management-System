
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  UserRound,
  Stethoscope,
  Clock,
  FileText,
  Pencil,
  Trash2,
  RefreshCw,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";
import {
  getAppointmentById,
  deleteAppointment,
} from "../../services/api";

function AppointmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadAppointment = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAppointmentById(id);
        const result = response.data?.data ?? response.data;
        const appointmentData = result?.appointment ?? result;

        if (
          !appointmentData ||
          !(appointmentData._id || appointmentData.id)
        ) {
          throw new Error("Appointment record was not found.");
        }

        if (active) {
          setAppointment(appointmentData);
        }
      } catch (err) {
        console.error("Loading appointment details failed:", err);

        if (active) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load appointment details."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    if (id) loadAppointment();

    return () => {
      active = false;
    };
  }, [id]);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this appointment? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setError("");

      await deleteAppointment(id);

      navigate("/appointments", {
        replace: true,
        state: { message: "Appointment deleted successfully." },
      });
    } catch (err) {
      console.error("Deleting appointment failed:", err);

      setError(
        err.response?.data?.message ||
          "Unable to delete appointment. Please try again."
      );
    }
  };

  const getPatientName = () => {
    if (
      appointment?.patient &&
      typeof appointment.patient === "object"
    ) {
      return (
        appointment.patient.name ||
        appointment.patient.fullName ||
        "Unknown Patient"
      );
    }

    return appointment?.patientName || "Unknown Patient";
  };

  const getDoctorName = () => {
    if (
      appointment?.doctor &&
      typeof appointment.doctor === "object"
    ) {
      return (
        appointment.doctor.name ||
        appointment.doctor.fullName ||
        "Unknown Doctor"
      );
    }

    return appointment?.doctorName || "Unknown Doctor";
  };

  const getStatusInfo = (status) => {
    const normalizedStatus = String(status || "pending").toLowerCase();

    if (normalizedStatus === "completed") {
      return {
        label: "Completed",
        className: "status-completed",
        icon: CheckCircle,
      };
    }

    if (
      normalizedStatus === "cancelled" ||
      normalizedStatus === "canceled"
    ) {
      return {
        label: "Cancelled",
        className: "status-cancelled",
        icon: XCircle,
      };
    }

    if (normalizedStatus === "confirmed") {
      return {
        label: "Confirmed",
        className: "status-confirmed",
        icon: CheckCircle,
      };
    }

    return {
      label: status || "Pending",
      className: "status-pending",
      icon: AlertCircle,
    };
  };

  if (loading) {
    return (
      <main className="management-page">
        <div className="management-empty-state">
          <RefreshCw size={24} />
          <p>Loading appointment details...</p>
        </div>
      </main>
    );
  }

  if (error && !appointment) {
    return (
      <main className="management-page">
        <section className="management-header">
          <div>
            <h1>Appointment Details</h1>
            <p>Unable to open this appointment record.</p>
          </div>

          <Link to="/appointments" className="btn btn-secondary">
            <ArrowLeft size={17} />
            Back to Appointments
          </Link>
        </section>

        <div className="auth-error-box" role="alert">
          {error}
        </div>
      </main>
    );
  }

  if (!appointment) return null;

  const date =
    appointment.date || appointment.appointmentDate || "";

  const statusInfo = getStatusInfo(appointment.status);
  const StatusIcon = statusInfo.icon;

  const details = [
    {
      label: "Patient",
      value: getPatientName(),
      icon: UserRound,
    },
    {
      label: "Doctor",
      value: getDoctorName(),
      icon: Stethoscope,
    },
    {
      label: "Appointment Date",
      value: date
        ? new Date(date).toLocaleDateString()
        : "Not scheduled",
      icon: CalendarDays,
    },
    {
      label: "Appointment Time",
      value: appointment.time || "Not specified",
      icon: Clock,
    },
    {
      label: "Reason for Visit",
      value:
        appointment.reason ||
        appointment.type ||
        "General consultation",
      icon: FileText,
    },
  ];

  return (
    <main className="management-page">
      <section className="management-header">
        <div>
          <div className="management-eyebrow">
            <CalendarDays size={17} />
            APPOINTMENT MANAGEMENT
          </div>

          <h1>Appointment Details</h1>
          <p>View the complete appointment information.</p>
        </div>

        <Link to="/appointments" className="btn btn-secondary">
          <ArrowLeft size={17} />
          Back to Appointments
        </Link>
      </section>

      {location.state?.message && (
        <div className="auth-success-box" role="status">
          {location.state.message}
        </div>
      )}

      {error && (
        <div className="auth-error-box" role="alert">
          {error}
        </div>
      )}

      <section className="management-detail-card">
        <div className="patient-profile-header">
          <div className="patient-profile-avatar appointment-profile-avatar">
            <CalendarDays size={32} />
          </div>

          <div className="patient-profile-info">
            <h2>Appointment</h2>

            <p>
              ID: {appointment._id || appointment.id}
            </p>

            <span
              className={`appointment-status ${statusInfo.className}`}
            >
              <StatusIcon size={15} />
              {statusInfo.label}
            </span>
          </div>

          <div className="management-header-actions">
            <Link
              to={`/appointments/edit/${appointment._id || appointment.id}`}
              className="btn btn-primary"
            >
              <Pencil size={17} />
              Edit Appointment
            </Link>

            <button
              type="button"
              className="btn btn-danger"
              onClick={handleDelete}
            >
              <Trash2 size={17} />
              Delete
            </button>
          </div>
        </div>

        <div className="management-detail-section">
          <h3>Appointment Information</h3>

          <div className="management-detail-grid">
            {details.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  className="management-detail-item"
                  key={item.label}
                >
                  <div className="management-detail-icon">
                    <Icon size={20} />
                  </div>

                  <div>
                    <span>{item.label}</span>
                    <p>{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="management-detail-footer">
          <span>
            Created:{" "}
            {appointment.createdAt
              ? new Date(appointment.createdAt).toLocaleDateString()
              : "Not available"}
          </span>

          <span>
            Last updated:{" "}
            {appointment.updatedAt
              ? new Date(appointment.updatedAt).toLocaleDateString()
              : "Not available"}
          </span>
        </div>
      </section>
    </main>
  );
}

export default AppointmentDetails;
