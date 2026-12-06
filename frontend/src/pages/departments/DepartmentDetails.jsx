
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  MapPin,
  FileText,
  UserRound,
  Pencil,
  Trash2,
  Loader2,
} from "lucide-react";

import {
  getDepartmentById,
  deleteDepartment,
} from "../../services/api";

const DepartmentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [department, setDepartment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchDepartment = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getDepartmentById(id);

        const data =
          response.data?.department ??
          response.data?.data?.department ??
          response.data?.data ??
          response.data;

        if (active) setDepartment(data);
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
              "Failed to load department details."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchDepartment();

    return () => {
      active = false;
    };
  }, [id]);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this department?"
    );

    if (!confirmed) return;

    try {
      setDeleting(true);
      setError("");

      await deleteDepartment(id);

      navigate("/departments", {
        state: { message: "Department deleted successfully." },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to delete department."
      );
    } finally {
      setDeleting(false);
    }
  };

  const departmentHead =
    typeof department?.head === "object"
      ? department?.head?.name || "Not Assigned"
      : department?.head || "Not Assigned";

  if (loading) {
    return (
      <div className="management-page">
        <div className="management-loading">
          <Loader2 size={30} />
          <p>Loading department details...</p>
        </div>
      </div>
    );
  }

  if (error && !department) {
    return (
      <div className="management-page">
        <div className="auth-error-box" role="alert">
          {error}
        </div>

        <Link to="/departments" className="management-back-link">
          <ArrowLeft size={18} />
          Back to Departments
        </Link>
      </div>
    );
  }

  if (!department) {
    return (
      <div className="management-page">
        <h2>Department not found.</h2>
        <Link to="/departments">Back to Departments</Link>
      </div>
    );
  }

  const doctorCount =
    department.doctorCount ??
    department.totalDoctors ??
    department.doctors?.length ??
    0;

  return (
    <div className="management-page">
      <div className="management-header">
        <div>
          <p className="management-eyebrow">
            DEPARTMENT MANAGEMENT
          </p>
          <h1>Department Details</h1>
          <p>View and manage department information.</p>
        </div>

        <Link
          to="/departments"
          className="management-back-link"
        >
          <ArrowLeft size={18} />
          Back to Departments
        </Link>
      </div>

      {error && (
        <div className="auth-error-box" role="alert">
          {error}
        </div>
      )}

      <div className="management-card">
        <div className="department-details-header">
          <div className="department-details-icon">
            <Building2 size={32} />
          </div>

          <div>
            <h2>{department.name || "Unnamed Department"}</h2>
            <p>Hospital Department Information</p>
          </div>
        </div>

        <div className="department-details-grid">
          <div className="department-detail-item">
            <div className="department-detail-label">
              <Building2 size={18} />
              <span>Department Name</span>
            </div>
            <p>{department.name || "N/A"}</p>
          </div>

          <div className="department-detail-item">
            <div className="department-detail-label">
              <MapPin size={18} />
              <span>Location</span>
            </div>
            <p>{department.location || "Not Specified"}</p>
          </div>

          <div className="department-detail-item">
            <div className="department-detail-label">
              <UserRound size={18} />
              <span>Department Head</span>
            </div>
            <p>{departmentHead}</p>
          </div>

          <div className="department-detail-item">
            <div className="department-detail-label">
              <UserRound size={18} />
              <span>Total Doctors</span>
            </div>
            <p>{doctorCount}</p>
          </div>
        </div>

        <div className="department-description">
          <div className="department-detail-label">
            <FileText size={18} />
            <span>Description</span>
          </div>

          <p>
            {department.description ||
              "No description available for this department."}
          </p>
        </div>

        <div className="management-form-actions">
          <Link
            to={`/departments/edit/${department._id || id}`}
            className="management-submit-button"
          >
            <Pencil size={18} />
            Edit Department
          </Link>

          <button
            type="button"
            className="management-delete-button"
            onClick={handleDelete}
            disabled={deleting}
          >
            <Trash2 size={18} />
            {deleting ? "Deleting..." : "Delete Department"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DepartmentDetails;
