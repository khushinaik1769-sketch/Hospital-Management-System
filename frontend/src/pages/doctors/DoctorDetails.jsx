
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Stethoscope,
  UserRound,
  Mail,
  Phone,
  GraduationCap,
  Building2,
  BriefcaseMedical,
  IndianRupee,
  Pencil,
  Trash2,
  RefreshCw,
  CalendarDays,
} from "lucide-react";
import {
  getDoctorById,
  deleteDoctor,
} from "../../services/api";

function DoctorDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadDoctor = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getDoctorById(id);
        const result = response.data?.data ?? response.data;
        const doctorData = result?.doctor ?? result;

        if (!doctorData || !(doctorData._id || doctorData.id)) {
          throw new Error("Doctor record was not found.");
        }

        if (active) {
          setDoctor(doctorData);
        }
      } catch (err) {
        console.error("Loading doctor details failed:", err);

        if (active) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load doctor details."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    if (id) loadDoctor();

    return () => {
      active = false;
    };
  }, [id]);

  const handleDelete = async () => {
    const name = doctor?.name || doctor?.fullName || "this doctor";

    const confirmed = window.confirm(
      `Are you sure you want to delete ${name}? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setError("");

      await deleteDoctor(id);

      navigate("/doctors", {
        replace: true,
        state: { message: "Doctor deleted successfully." },
      });
    } catch (err) {
      console.error("Deleting doctor failed:", err);

      setError(
        err.response?.data?.message ||
          "Unable to delete doctor. Please try again."
      );
    }
  };

  if (loading) {
    return (
      <main className="management-page">
        <div className="management-empty-state">
          <RefreshCw size={24} />
          <p>Loading doctor details...</p>
        </div>
      </main>
    );
  }

  if (error && !doctor) {
    return (
      <main className="management-page">
        <section className="management-header">
          <div>
            <h1>Doctor Details</h1>
            <p>Unable to open this doctor record.</p>
          </div>

          <Link to="/doctors" className="btn btn-secondary">
            <ArrowLeft size={17} />
            Back to Doctors
          </Link>
        </section>

        <div className="auth-error-box" role="alert">
          {error}
        </div>
      </main>
    );
  }

  if (!doctor) return null;

  const doctorName = doctor.name || doctor.fullName || "Unnamed Doctor";

  const departmentName =
    typeof doctor.department === "object"
      ? doctor.department?.name || "Not assigned"
      : doctor.department || "Not assigned";

  const details = [
    {
      label: "Email Address",
      value: doctor.email || "Not provided",
      icon: Mail,
    },
    {
      label: "Mobile Number",
      value: doctor.phone || doctor.mobile || "Not provided",
      icon: Phone,
    },
    {
      label: "Specialization",
      value: doctor.specialization || "Not specified",
      icon: BriefcaseMedical,
    },
    {
      label: "Qualification",
      value: doctor.qualification || "Not provided",
      icon: GraduationCap,
    },
    {
      label: "Experience",
      value:
        doctor.experience !== undefined && doctor.experience !== null
          ? `${doctor.experience} years`
          : "Not provided",
      icon: CalendarDays,
    },
    {
      label: "Department",
      value: departmentName,
      icon: Building2,
    },
    {
      label: "Consultation Fee",
      value:
        doctor.consultationFee !== undefined &&
        doctor.consultationFee !== null
          ? `₹${Number(doctor.consultationFee).toLocaleString("en-IN")}`
          : "Not provided",
      icon: IndianRupee,
    },
  ];

  return (
    <main className="management-page">
      <section className="management-header">
        <div>
          <div className="management-eyebrow">
            <Stethoscope size={17} />
            DOCTOR MANAGEMENT
          </div>

          <h1>Doctor Details</h1>
          <p>View the doctor's professional information.</p>
        </div>

        <Link to="/doctors" className="btn btn-secondary">
          <ArrowLeft size={17} />
          Back to Doctors
        </Link>
      </section>

      {error && (
        <div className="auth-error-box" role="alert">
          {error}
        </div>
      )}

      <section className="management-detail-card">
        <div className="patient-profile-header">
          <div className="patient-profile-avatar doctor-profile-avatar">
            <Stethoscope size={32} />
          </div>

          <div className="patient-profile-info">
            <h2>{doctorName}</h2>

            <p>
              {doctor.qualification || "Medical professional"}
            </p>

            <span className="patient-profile-badge">
              {doctor.specialization || "Doctor"}
            </span>
          </div>

          <div className="management-header-actions">
            <Link
              to={`/doctors/edit/${doctor._id || doctor.id}`}
              className="btn btn-primary"
            >
              <Pencil size={17} />
              Edit Doctor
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
          <h3>Professional Information</h3>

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
            {doctor.createdAt
              ? new Date(doctor.createdAt).toLocaleDateString()
              : "Not available"}
          </span>

          <span>
            Last updated:{" "}
            {doctor.updatedAt
              ? new Date(doctor.updatedAt).toLocaleDateString()
              : "Not available"}
          </span>
        </div>
      </section>
    </main>
  );
}

export default DoctorDetails;
