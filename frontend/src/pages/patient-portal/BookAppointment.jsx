
import React, { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  UserRound,
  Stethoscope,
  Building2,
  FileText,
  CheckCircle,
  AlertCircle,
  LoaderCircle,
  ArrowLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "./BookAppointment.css";

const getList = (response) => {
  const data = response?.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.doctors)) return data.doctors;
  if (Array.isArray(data?.departments)) return data.departments;

  return [];
};

function BookAppointment() {
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [patient, setPatient] = useState(null);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    doctor: "",
    department: "",
    appointmentDate: "",
    appointmentTime: "",
    reason: "",
    notes: "",
  });

  useEffect(() => {
    loadFormData();
  }, []);

  const loadFormData = async () => {
    try {
      setLoading(true);
      setError("");

      const [doctorResponse, departmentResponse, patientResponse] =
        await Promise.all([
          API.get("/doctors"),
          API.get("/departments"),
          API.get("/patients/me"),
        ]);

      setDoctors(getList(doctorResponse));
      setDepartments(getList(departmentResponse));

      const patientData =
        patientResponse.data?.data?.patient ||
        patientResponse.data?.data ||
        patientResponse.data?.patient;

      setPatient(patientData);
    } catch (err) {
      console.error("Booking form loading error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load booking details. Please login again or try later."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleDepartmentChange = (e) => {
    const value = e.target.value;

    setFormData((previous) => ({
      ...previous,
      department: value,
      doctor: "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!patient?._id) {
      setError("Patient profile not found. Please contact reception.");
      return;
    }

    if (
      !formData.doctor ||
      !formData.appointmentDate ||
      !formData.appointmentTime ||
      !formData.reason.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        patient: patient._id,
        doctor: formData.doctor,
        department: formData.department || undefined,
        appointmentDate: formData.appointmentDate,
        appointmentTime: formData.appointmentTime,
        reason: formData.reason.trim(),
        notes: formData.notes.trim(),
      };

      const response = await API.post("/appointments", payload);

      if (response.data?.success === false) {
        throw new Error(
          response.data.message || "Appointment booking failed."
        );
      }

      setSuccess(
        response.data?.message || "Appointment booked successfully!"
      );

      setFormData({
        doctor: "",
        department: "",
        appointmentDate: "",
        appointmentTime: "",
        reason: "",
        notes: "",
      });
    } catch (err) {
      console.error("Appointment booking error:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to book appointment. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const selectedDepartmentDoctors = doctors.filter((doctor) => {
    if (!formData.department) return true;

    const doctorDepartment =
      doctor.department?._id || doctor.department;

    return String(doctorDepartment) === String(formData.department);
  });

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  if (loading) {
    return (
      <div className="booking-loading">
        <LoaderCircle className="booking-spinner" size={35} />
        <p>Loading appointment form...</p>
      </div>
    );
  }

  return (
    <div className="book-appointment-page">
      <div className="booking-header">
        <div>
          <span className="booking-breadcrumb">
            Patient Portal / Book Appointment
          </span>

          <h1>Book an Appointment</h1>

          <p>
            Schedule your consultation with our experienced doctors.
          </p>
        </div>

        <button
          type="button"
          className="booking-back-btn"
          onClick={() => navigate("/patient-dashboard")}
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </button>
      </div>

      <div className="booking-layout">
        <div className="booking-form-card">
          <div className="booking-card-heading">
            <div className="booking-heading-icon">
              <CalendarDays size={23} />
            </div>

            <div>
              <h2>Appointment Details</h2>
              <p>Fill in the information below to book your visit.</p>
            </div>
          </div>

          {error && (
            <div className="booking-alert error">
              <AlertCircle size={19} />
              {error}
            </div>
          )}

          {success && (
            <div className="booking-alert success">
              <CheckCircle size={19} />
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="booking-field">
              <label>
                <Building2 size={16} />
                Select Department
              </label>

              <select
                name="department"
                value={formData.department}
                onChange={handleDepartmentChange}
              >
                <option value="">All Departments</option>

                {departments.map((department) => (
                  <option
                    key={department._id}
                    value={department._id}
                  >
                    {department.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="booking-field">
              <label>
                <Stethoscope size={16} />
                Select Doctor *
              </label>

              <select
                name="doctor"
                value={formData.doctor}
                onChange={handleChange}
                required
              >
                <option value="">Choose a doctor</option>

                {selectedDepartmentDoctors.map((doctor) => (
                  <option key={doctor._id} value={doctor._id}>
                    {doctor.fullName ||
                      doctor.name ||
                      doctor.firstName ||
                      "Doctor"}
                    {doctor.specialization
                      ? ` - ${doctor.specialization}`
                      : ""}
                  </option>
                ))}
              </select>

              {selectedDepartmentDoctors.length === 0 && (
                <small>No doctors available in this department.</small>
              )}
            </div>

            <div className="booking-two-columns">
              <div className="booking-field">
                <label>
                  <CalendarDays size={16} />
                  Appointment Date *
                </label>

                <input
                  type="date"
                  name="appointmentDate"
                  value={formData.appointmentDate}
                  onChange={handleChange}
                  min={minDate}
                  required
                />
              </div>

              <div className="booking-field">
                <label>
                  <Clock size={16} />
                  Appointment Time *
                </label>

                <input
                  type="time"
                  name="appointmentTime"
                  value={formData.appointmentTime}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="booking-field">
              <label>
                <FileText size={16} />
                Reason for Appointment *
              </label>

              <input
                type="text"
                name="reason"
                placeholder="Example: Regular health checkup"
                value={formData.reason}
                onChange={handleChange}
                maxLength={200}
                required
              />
            </div>

            <div className="booking-field">
              <label>
                <FileText size={16} />
                Additional Notes
              </label>

              <textarea
                name="notes"
                placeholder="Describe your symptoms or additional information..."
                value={formData.notes}
                onChange={handleChange}
                rows={4}
              />
            </div>

            <button
              type="submit"
              className="booking-submit-btn"
              disabled={submitting || !patient?._id}
            >
              {submitting ? (
                <>
                  <LoaderCircle
                    size={19}
                    className="booking-spinner"
                  />
                  Booking Appointment...
                </>
              ) : (
                <>
                  <CalendarDays size={19} />
                  Confirm Appointment
                </>
              )}
            </button>
          </form>
        </div>

        <aside className="booking-info-card">
          <div className="booking-info-icon">
            <UserRound size={27} />
          </div>

          <h2>Patient Information</h2>

          {patient ? (
            <div className="booking-patient-details">
              <div>
                <span>Patient Name</span>
                <strong>
                  {patient.firstName} {patient.lastName}
                </strong>
              </div>

              <div>
                <span>Patient ID</span>
                <strong>{patient.patientId || patient._id}</strong>
              </div>

              <div>
                <span>Email</span>
                <strong>{patient.email || "Not available"}</strong>
              </div>

              <div>
                <span>Phone</span>
                <strong>{patient.phone || "Not available"}</strong>
              </div>
            </div>
          ) : (
            <p className="booking-info-note">
              Your patient profile could not be loaded.
            </p>
          )}

          <div className="booking-info-divider" />

          <h3>Important Instructions</h3>

          <ul className="booking-instructions">
            <li>Select the correct department and doctor.</li>
            <li>Choose a future appointment date.</li>
            <li>Enter your preferred consultation time.</li>
            <li>Contact reception if you need assistance.</li>
          </ul>
        </aside>
      </div>
    </div>
  );
}

export default BookAppointment;
