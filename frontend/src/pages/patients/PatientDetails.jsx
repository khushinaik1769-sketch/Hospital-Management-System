
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  UserRound,
  Mail,
  Phone,
  Calendar,
  Droplets,
  MapPin,
  FileText,
  Pencil,
  Trash2,
  RefreshCw,
  Users,
} from "lucide-react";
import {
  getPatientById,
  deletePatient,
} from "../../services/api";

function PatientDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadPatient = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getPatientById(id);
        const result = response.data?.data ?? response.data;
        const patientData = result?.patient ?? result;

        if (!patientData || !(patientData._id || patientData.id)) {
          throw new Error("Patient record was not found.");
        }

        if (active) {
          setPatient(patientData);
        }
      } catch (err) {
        console.error("Loading patient details failed:", err);

        if (active) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load patient details."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    if (id) loadPatient();

    return () => {
      active = false;
    };
  }, [id]);

  const handleDelete = async () => {
    const name = patient?.name || patient?.fullName || "this patient";

    const confirmed = window.confirm(
      `Are you sure you want to delete ${name}? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setError("");

      await deletePatient(id);

      navigate("/patients", {
        replace: true,
        state: { message: "Patient deleted successfully." },
      });
    } catch (err) {
      console.error("Deleting patient failed:", err);

      setError(
        err.response?.data?.message ||
          "Unable to delete patient. Please try again."
      );
    }
  };

  if (loading) {
    return (
      <main className="management-page">
        <div className="management-empty-state">
          <RefreshCw size={24} />
          <p>Loading patient details...</p>
        </div>
      </main>
    );
  }

  if (error && !patient) {
    return (
      <main className="management-page">
        <section className="management-header">
          <div>
            <h1>Patient Details</h1>
            <p>Unable to open this patient record.</p>
          </div>

          <Link to="/patients" className="btn btn-secondary">
            <ArrowLeft size={17} />
            Back to Patients
          </Link>
        </section>

        <div className="auth-error-box" role="alert">
          {error}
        </div>
      </main>
    );
  }

  if (!patient) return null;

  const patientName = patient.name || patient.fullName || "Unnamed Patient";

  const details = [
    {
      label: "Email Address",
      value: patient.email || "Not provided",
      icon: Mail,
    },
    {
      label: "Mobile Number",
      value: patient.phone || patient.mobile || "Not provided",
      icon: Phone,
    },
    {
      label: "Age",
      value:
        patient.age !== undefined && patient.age !== null
          ? `${patient.age} years`
          : "Not provided",
      icon: Calendar,
    },
    {
      label: "Gender",
      value: patient.gender || "Not provided",
      icon: UserRound,
    },
    {
      label: "Blood Group",
      value: patient.bloodGroup || "Not provided",
      icon: Droplets,
    },
    {
      label: "Address",
      value: patient.address || "Not provided",
      icon: MapPin,
    },
  ];

  return (
    <main className="management-page">
      <section className="management-header">
        <div>
          <div className="management-eyebrow">
            <Users size={17} />
            PATIENT MANAGEMENT
          </div>

          <h1>Patient Details</h1>
          <p>View the patient's complete information.</p>
        </div>

        <Link to="/patients" className="btn btn-secondary">
          <ArrowLeft size={17} />
          Back to Patients
        </Link>
      </section>

      {error && (
        <div className="auth-error-box" role="alert">
          {error}
        </div>
      )}

      <section className="management-detail-card">
        <div className="patient-profile-header">
          <div className="patient-profile-avatar">
            {patientName.charAt(0).toUpperCase()}
          </div>

          <div className="patient-profile-info">
            <h2>{patientName}</h2>

            <p>
              Patient ID:{" "}
              {patient.patientId || patient._id || patient.id}
            </p>

            <span className="patient-profile-badge">
              Patient Record
            </span>
          </div>

          <div className="management-header-actions">
            <Link
              to={`/patients/edit/${patient._id || patient.id}`}
              className="btn btn-primary"
            >
              <Pencil size={17} />
              Edit Patient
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
          <h3>Personal Information</h3>

          <div className="management-detail-grid">
            {details.map((item) => {
              const Icon = item.icon;

              return (
                <div className="management-detail-item" key={item.label}>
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

        <div className="management-detail-section">
          <div className="management-detail-title">
            <FileText size={20} />
            <h3>Medical History</h3>
          </div>

          <div className="patient-medical-history">
            {patient.medicalHistory ||
              "No medical history has been recorded for this patient."}
          </div>
        </div>

        <div className="management-detail-footer">
          <span>
            Created:{" "}
            {patient.createdAt
              ? new Date(patient.createdAt).toLocaleDateString()
              : "Not available"}
          </span>

          <span>
            Last updated:{" "}
            {patient.updatedAt
              ? new Date(patient.updatedAt).toLocaleDateString()
              : "Not available"}
          </span>
        </div>
      </section>
    </main>
  );
}

export default PatientDetails;