
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  UserRound,
  CalendarDays,
  Phone,
  Mail,
  FileText,
  Clock,
  RefreshCw,
} from "lucide-react";
import { getAppointments } from "../services/api";
import useAuth from "../hooks/useAuth";
import "./DoctorPatientDetails.css";

function DoctorPatientDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const [patient, setPatient] = useState(null);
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

  const loadDetails = async () => {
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

      if (!Array.isArray(list)) {
        throw new Error("Invalid appointments response");
      }

      const doctorId = getId(user?._id || user?.id);

      // Only appointments assigned to the logged-in doctor.
      const doctorAppointments = list.filter((item) => {
        const assignedDoctor =
          item.doctor || item.doctorId || item.assignedDoctor;

        return (
          doctorId &&
          getId(assignedDoctor) === doctorId
        );
      });

      const patientAppointments = doctorAppointments.filter(
        (item) => getId(item.patient) === id
      );

      if (patientAppointments.length === 0) {
        setPatient(null);
        setAppointments([]);
        setError(
          "Patient details could not be found in your appointments."
        );
        return;
      }

      const patientData = patientAppointments[0].patient;

      setPatient(
        typeof patientData === "object" ? patientData : null
      );
      setAppointments(
        patientAppointments.sort(
          (a, b) =>
            new Date(b.appointmentDate || 0) -
            new Date(a.appointmentDate || 0)
        )
      );
    } catch (err) {
      console.error("Patient details error:", err);
      setError("Unable to load patient details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetails();
  }, [id, user]);

  if (loading) {
    return (
      <div className="doctor-detail-page">
        <p className="doctor-detail-message">Loading patient details...</p>
      </div>
    );
  }

  if (error || !patient) {
    return (
      <div className="doctor-detail-page">
        <Link to="/doctor-patients" className="doctor-detail-back">
          <ArrowLeft size={17} /> Back to My Patients
        </Link>

        <div className="doctor-detail-message">
          <p>{error || "Patient not found."}</p>
          <button type="button" onClick={loadDetails}>
            <RefreshCw size={15} /> Try Again
          </button>
        </div>
      </div>
    );
  }

  const patientName =
    patient.fullName || patient.name || "Patient";

  const medicalHistory = patient.medicalHistory;

  return (
    <div className="doctor-detail-page">
      <header className="doctor-detail-header">
        <div>
          <Link to="/doctor-patients" className="doctor-detail-back">
            <ArrowLeft size={17} /> Back to My Patients
          </Link>
          <h1>Patient Details</h1>
          <p>Patient information and appointment history</p>
        </div>

        <button type="button" onClick={loadDetails}>
          <RefreshCw size={16} /> Refresh
        </button>
      </header>

      <section className="doctor-detail-profile">
        <div className="doctor-detail-avatar">
          {patientName.charAt(0).toUpperCase()}
        </div>

        <div className="doctor-detail-profile-info">
          <h2>{patientName}</h2>
          <p>
            {patient.gender || "Gender not provided"}
            {patient.age ? ` · ${patient.age} years` : ""}
          </p>
          <span className="doctor-detail-badge">Patient Record</span>
        </div>
      </section>

      <section className="doctor-detail-grid">
        <article className="doctor-detail-card">
          <div className="doctor-detail-card-title">
            <UserRound size={19} />
            <h3>Personal Information</h3>
          </div>

          <div className="doctor-detail-info-row">
            <Mail size={17} />
            <div>
              <span>Email</span>
              <strong>{patient.email || "Not provided"}</strong>
            </div>
          </div>

          <div className="doctor-detail-info-row">
            <Phone size={17} />
            <div>
              <span>Phone</span>
              <strong>
                {patient.phone ||
                  patient.phoneNumber ||
                  "Not provided"}
              </strong>
            </div>
          </div>

          <div className="doctor-detail-info-row">
            <UserRound size={17} />
            <div>
              <span>Gender</span>
              <strong>{patient.gender || "Not provided"}</strong>
            </div>
          </div>

          <div className="doctor-detail-info-row">
            <CalendarDays size={17} />
            <div>
              <span>Date of Birth</span>
              <strong>
                {patient.dateOfBirth
                  ? new Date(patient.dateOfBirth).toLocaleDateString()
                  : "Not provided"}
              </strong>
            </div>
          </div>

          <div className="doctor-detail-info-row">
            <UserRound size={17} />
            <div>
              <span>Address</span>
              <strong>
                {patient.address || "Not provided"}
              </strong>
            </div>
          </div>
        </article>

        <article className="doctor-detail-card">
          <div className="doctor-detail-card-title">
            <FileText size={19} />
            <h3>Medical History</h3>
          </div>

          <div className="doctor-detail-medical-history">
            {Array.isArray(medicalHistory) ? (
              medicalHistory.length > 0 ? (
                <ul>
                  {medicalHistory.map((item, index) => (
                    <li key={index}>
                      {typeof item === "string"
                        ? item
                        : item?.condition ||
                          item?.diagnosis ||
                          item?.description ||
                          "Medical record"}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No medical history available.</p>
              )
            ) : typeof medicalHistory === "string" ? (
              medicalHistory || "No medical history available."
            ) : (
              medicalHistory?.conditions ||
              medicalHistory?.diagnosis ||
              medicalHistory?.description ||
              "No medical history available."
            )}
          </div>

          <p className="doctor-detail-note">
            Only information saved in the patient record is displayed.
          </p>
        </article>
      </section>

      <section className="doctor-detail-card doctor-detail-appointments">
        <div className="doctor-detail-card-title">
          <CalendarDays size={19} />
          <h3>Appointment History</h3>
          <span>{appointments.length}</span>
        </div>

        {appointments.length === 0 ? (
          <p>No appointment history available.</p>
        ) : (
          <div className="doctor-detail-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Details</th>
                </tr>
              </thead>

              <tbody>
                {appointments.map((appointment) => (
                  <tr key={appointment._id}>
                    <td>
                      {appointment.appointmentDate
                        ? new Date(
                            appointment.appointmentDate
                          ).toLocaleDateString()
                        : "N/A"}
                    </td>

                    <td>
                      <Clock size={14} />
                      {appointment.appointmentTime || "N/A"}
                    </td>

                    <td>
                      {appointment.reason ||
                        appointment.visitType ||
                        "General Visit"}
                    </td>

                    <td>
                      <span
                        className={`doctor-detail-status ${
                          String(appointment.status || "pending")
                            .toLowerCase()
                        }`}
                      >
                        {appointment.status || "Pending"}
                      </span>
                    </td>

                    <td>
                      <Link
                        to={`/appointments/${appointment._id}`}
                      >
                        View
                      </Link>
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

export default DoctorPatientDetails;