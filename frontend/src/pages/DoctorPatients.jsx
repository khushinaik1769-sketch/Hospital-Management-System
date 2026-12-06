
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Search,
  ArrowLeft,
  UserRound,
  CalendarDays,
  FileText,
  RefreshCw,
} from "lucide-react";
import { getAppointments } from "../services/api";
import useAuth from "../hooks/useAuth";
import "./DoctorPatients.css";

function DoctorPatients() {
  const { user } = useAuth();

  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getId = (value) => {
    if (!value) return "";

    if (typeof value === "object") {
      return String(value._id || value.id || "");
    }

    return String(value);
  };

  const loadPatients = async () => {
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
      console.error("Unable to load doctor appointments:", err);
      setError("Unable to load patients. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPatients();
  }, []);

  const myPatients = useMemo(() => {
    const doctorId = getId(user?._id || user?.id);

    const myAppointments = appointments.filter((appointment) => {
      const appointmentDoctor =
        appointment.doctor ||
        appointment.doctorId ||
        appointment.assignedDoctor;

      return (
        doctorId &&
        getId(appointmentDoctor) === doctorId
      );
    });

    const patientMap = new Map();

    myAppointments.forEach((appointment) => {
      const patient = appointment.patient;

      if (!patient || typeof patient !== "object") return;

      const patientId = getId(patient);

      const patientName =
        patient.fullName ||
        patient.name ||
        appointment.patientName ||
        "Patient";

      const key =
        patientId ||
        appointment.patientEmail ||
        patientName;

      if (!patientMap.has(key)) {
        patientMap.set(key, {
          ...patient,
          _id: patientId,
          name: patientName,
          appointments: [],
        });
      }

      patientMap.get(key).appointments.push(appointment);
    });

    return Array.from(patientMap.values());
  }, [appointments, user]);

  const filteredPatients = myPatients.filter((patient) => {
    const query = search.toLowerCase();

    return (
      patient.name.toLowerCase().includes(query) ||
      String(patient.email || "").toLowerCase().includes(query) ||
      String(
        patient.phone || patient.phoneNumber || ""
      ).includes(query)
    );
  });

  return (
    <div className="doctor-patients-page">
      <header className="doctor-patients-header">
        <div>
          <Link
            to="/doctor-dashboard"
            className="doctor-patients-back"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>

          <h1>My Patients</h1>
          <p>Patients associated with your appointments</p>
        </div>

        <button
          type="button"
          className="doctor-patients-refresh"
          onClick={loadPatients}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </header>

      <section className="doctor-patients-summary">
        <div className="doctor-patients-summary-icon">
          <Users size={24} />
        </div>

        <div>
          <span>Total My Patients</span>
          <strong>{myPatients.length}</strong>
        </div>
      </section>

      <section className="doctor-patients-panel">
        <div className="doctor-patients-toolbar">
          <h2>Patient Records</h2>

          <label className="doctor-patients-search">
            <Search size={17} />

            <input
              type="search"
              placeholder="Search by name, email or phone..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />
          </label>
        </div>

        {loading ? (
          <p className="doctor-patients-message">
            Loading patients...
          </p>
        ) : error ? (
          <div className="doctor-patients-message">
            <p>{error}</p>

            <button type="button" onClick={loadPatients}>
              Try Again
            </button>
          </div>
        ) : filteredPatients.length === 0 ? (
          <div className="doctor-patients-empty">
            <Users size={38} />
            <h3>No patients found</h3>

            <p>
              Patients will appear here when they have
              appointments assigned to your doctor account.
            </p>
          </div>
        ) : (
          <div className="doctor-patients-grid">
            {filteredPatients.map((patient, index) => {
              const latestAppointment = [
                ...patient.appointments,
              ].sort(
                (a, b) =>
                  new Date(b.appointmentDate || 0) -
                  new Date(a.appointmentDate || 0)
              )[0];

              const history = patient.medicalHistory;

              return (
                <article
                  className="doctor-patient-card"
                  key={
                    patient._id ||
                    patient.email ||
                    `${patient.name}-${index}`
                  }
                >
                  <div className="doctor-patient-card-top">
                    <div className="doctor-patient-avatar">
                      {patient.name.charAt(0).toUpperCase()}
                    </div>

                    <div className="doctor-patient-identity">
                      <h3>{patient.name}</h3>

                      <span>
                        {patient.gender || "Gender not provided"}
                        {patient.age ? ` · ${patient.age} years` : ""}
                      </span>
                    </div>
                  </div>

                  <div className="doctor-patient-info">
                    <p>
                      <UserRound size={16} />
                      {patient.email || "Email not available"}
                    </p>

                    <p>
                      <FileText size={16} />
                      {patient.phone ||
                        patient.phoneNumber ||
                        "Phone not available"}
                    </p>

                    <p>
                      <CalendarDays size={16} />
                      {latestAppointment?.appointmentDate
                        ? new Date(
                            latestAppointment.appointmentDate
                          ).toLocaleDateString()
                        : "Date not available"}
                    </p>
                  </div>

                  <div className="doctor-patient-history">
                    <strong>Medical History</strong>

                    <p>
                      {Array.isArray(history)
                        ? history
                            .map((item) =>
                              typeof item === "string"
                                ? item
                                : item?.condition ||
                                  item?.diagnosis ||
                                  ""
                            )
                            .filter(Boolean)
                            .join(", ") ||
                          "No medical history available"
                        : typeof history === "string"
                        ? history
                        : history?.conditions ||
                          history?.diagnosis ||
                          "No medical history available"}
                    </p>
                  </div>

                  <div className="doctor-patient-card-actions">
                    {patient._id ? (
                      <Link
                        to={`/doctor-patients/${patient._id}`}
                      >
                        View Patient Details
                      </Link>
                    ) : (
                      <span>Patient ID unavailable</span>
                    )}

                    {latestAppointment?._id && (
                      <Link
                        to={`/appointments/${latestAppointment._id}`}
                      >
                        Appointment
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default DoctorPatients;
