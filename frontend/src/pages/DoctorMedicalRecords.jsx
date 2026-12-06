import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Search,
  RefreshCw,
  FileText,
  UserRound,
  CalendarDays,
  Eye,
} from "lucide-react";
import { getAppointments } from "../services/api";
import useAuth from "../hooks/useAuth";
import "./DoctorMedicalRecords.css";

function DoctorMedicalRecords() {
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

  const loadRecords = async () => {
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
        throw new Error("Invalid appointments response");
      }

      setAppointments(list);
    } catch (err) {
      console.error("Medical records error:", err);
      setError("Unable to load records. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecords();
  }, []);

  const records = useMemo(() => {
    const doctorId = getId(user?._id || user?.id || user?.userId);
    if (!doctorId) return [];

    const myAppointments = appointments.filter((item) => {
      const doctor =
        item.doctor || item.doctorId || item.assignedDoctor;
      return getId(doctor) === doctorId;
    });

    const uniquePatients = new Map();

    myAppointments.forEach((item) => {
      const patient =
        item.patient && typeof item.patient === "object"
          ? item.patient
          : null;

      const patientId = getId(patient || item.patientId);
      const name =
        patient?.fullName ||
        patient?.name ||
        item.patientName ||
        "Patient";

      const key = patientId || name;

      if (!uniquePatients.has(key)) {
        uniquePatients.set(key, {
          id: patientId,
          name,
          email: patient?.email || item.patientEmail || "",
          phone: patient?.phone || patient?.phoneNumber || "",
          medicalHistory:
            patient?.medicalHistory ||
            patient?.medicalRecords ||
            patient?.history ||
            "",
          appointments: [],
        });
      }

      uniquePatients.get(key).appointments.push(item);
    });

    return Array.from(uniquePatients.values());
  }, [appointments, user]);

  const filteredRecords = records.filter((record) => {
    const query = search.trim().toLowerCase();

    return (
      record.name.toLowerCase().includes(query) ||
      record.email.toLowerCase().includes(query) ||
      String(record.phone).includes(query)
    );
  });

  return (
    <main className="doctor-records-page">
      <header className="doctor-records-header">
        <Link to="/doctor-dashboard" className="doctor-records-back">
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <h1>Medical Records</h1>
        <p>Review patient information available to your account.</p>
      </header>

      <section className="doctor-records-card">
        <div className="doctor-records-toolbar">
          <div>
            <h2>Patient Records</h2>
            <p>{records.length} patient record(s)</p>
          </div>

          <button
            type="button"
            className="doctor-records-refresh"
            onClick={loadRecords}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <label className="doctor-records-search">
          <Search size={18} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by patient name, email or phone..."
          />
        </label>

        {loading ? (
          <div className="doctor-records-empty">
            <RefreshCw size={28} />
            <p>Loading medical records...</p>
          </div>
        ) : error ? (
          <div className="doctor-records-empty doctor-records-error">
            <p>{error}</p>
            <button type="button" onClick={loadRecords}>
              Try Again
            </button>
          </div>
        ) : filteredRecords.length === 0 ? (
          <div className="doctor-records-empty">
            <FileText size={36} />
            <p>No medical records found.</p>
            <span>
              Patient records will appear when matching appointments are
              available.
            </span>
          </div>
        ) : (
          <div className="doctor-records-list">
            {filteredRecords.map((record) => {
              const latestAppointment = [...record.appointments].sort(
                (a, b) =>
                  new Date(
                    b.appointmentDate || b.date || b.createdAt || 0
                  ) -
                  new Date(
                    a.appointmentDate || a.date || a.createdAt || 0
                  )
              )[0];

              return (
                <article
                  className="doctor-records-patient"
                  key={record.id || record.name}
                >
                  <div className="doctor-records-patient-icon">
                    <UserRound size={22} />
                  </div>

                  <div className="doctor-records-patient-info">
                    <h3>{record.name}</h3>
                    <p>{record.email || "Email not available"}</p>
                    <p>{record.phone || "Phone not available"}</p>

                    <div className="doctor-records-history">
                      <strong>Medical History</strong>
                      <p>
                        {typeof record.medicalHistory === "string"
                          ? record.medicalHistory || "No history recorded."
                          : record.medicalHistory
                            ? JSON.stringify(record.medicalHistory)
                            : "No history recorded."}
                      </p>
                    </div>

                    <span className="doctor-records-last-visit">
                      <CalendarDays size={14} />
                      Last appointment:{" "}
                      {latestAppointment
                        ? new Date(
                            latestAppointment.appointmentDate ||
                              latestAppointment.date ||
                              latestAppointment.createdAt
                          ).toLocaleDateString()
                        : "Not available"}
                    </span>
                  </div>

                  {record.id && (
                    <Link
                      to={`/doctor-patients/${record.id}`}
                      className="doctor-records-view"
                    >
                      <Eye size={16} />
                      View
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

export default DoctorMedicalRecords;