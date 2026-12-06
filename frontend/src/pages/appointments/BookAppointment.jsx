
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CalendarPlus,
  UserRound,
  Stethoscope,
  CalendarDays,
  Clock,
  FileText,
  Save,
} from "lucide-react";
import {
  createAppointment,
  getPatients,
  getDoctors,
} from "../../services/api";

function BookAppointment() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    patient: "",
    doctor: "",
    date: "",
    time: "",
    reason: "",
    status: "pending",
  });

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const today = new Date();
  const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  useEffect(() => {
    let active = true;

    const loadOptions = async () => {
      try {
        setLoadingOptions(true);
        setError("");

        const [patientsResponse, doctorsResponse] = await Promise.all([
          getPatients(),
          getDoctors(),
        ]);

        const patientsResult =
          patientsResponse.data?.data ?? patientsResponse.data;

        const doctorsResult =
          doctorsResponse.data?.data ?? doctorsResponse.data;

        const patientList = Array.isArray(patientsResult)
          ? patientsResult
          : Array.isArray(patientsResult?.patients)
            ? patientsResult.patients
            : [];

        const doctorList = Array.isArray(doctorsResult)
          ? doctorsResult
          : Array.isArray(doctorsResult?.doctors)
            ? doctorsResult.doctors
            : [];

        if (active) {
          setPatients(patientList);
          setDoctors(doctorList);
        }
      } catch (err) {
        console.error("Loading patients and doctors failed:", err);

        if (active) {
          setError(
            err.response?.data?.message ||
              "Unable to load patients and doctors. Please try again."
          );
        }
      } finally {
        if (active) setLoadingOptions(false);
      }
    };

    loadOptions();

    return () => {
      active = false;
    };
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!formData.patient) {
      setError("Please select a patient.");
      return;
    }

    if (!formData.doctor) {
      setError("Please select a doctor.");
      return;
    }

    if (!formData.date || !formData.time) {
      setError("Please select the appointment date and time.");
      return;
    }

    if (formData.date < localToday) {
      setError("Appointment date cannot be in the past.");
      return;
    }

    try {
      setSubmitting(true);

      const appointmentData = {
        patient: formData.patient,
        doctor: formData.doctor,
        date: formData.date,
        time: formData.time,
        reason: formData.reason.trim() || undefined,
        status: formData.status,
      };

      await createAppointment(appointmentData);

      navigate("/appointments", {
        replace: true,
        state: { message: "Appointment booked successfully." },
      });
    } catch (err) {
      console.error("Booking appointment failed:", err);

      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Unable to book appointment. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const getPersonName = (person) =>
    person.name || person.fullName || "Unnamed";

  return (
    <main className="management-page">
      <section className="management-header">
        <div>
          <div className="management-eyebrow">
            <CalendarPlus size={17} />
            APPOINTMENT MANAGEMENT
          </div>

          <h1>Book Appointment</h1>

          <p>Schedule a consultation between a patient and a doctor.</p>
        </div>

        <Link to="/appointments" className="btn btn-secondary">
          <ArrowLeft size={17} />
          Back to Appointments
        </Link>
      </section>

      {error && (
        <div className="auth-error-box" role="alert">
          {error}
        </div>
      )}

      <section className="management-form-card">
        <div className="management-form-heading">
          <div className="management-form-icon">
            <CalendarDays size={24} />
          </div>

          <div>
            <h2>Appointment Information</h2>
            <p>Complete the details below to schedule an appointment.</p>
          </div>
        </div>

        {loadingOptions ? (
          <div className="management-empty-state">
            Loading patients and doctors...
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="management-form-grid">
              <div className="form-group">
                <label htmlFor="patient">Select Patient *</label>

                <div className="input-with-icon">
                  <UserRound size={18} />

                  <select
                    id="patient"
                    name="patient"
                    value={formData.patient}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Choose a patient</option>

                    {patients.map((patient) => (
                      <option
                        key={patient._id || patient.id}
                        value={patient._id || patient.id}
                      >
                        {getPersonName(patient)}
                      </option>
                    ))}
                  </select>
                </div>

                {patients.length === 0 && (
                  <small className="form-hint">
                    No patients found.{" "}
                    <Link to="/patients/add">Add a patient first</Link>.
                  </small>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="doctor">Select Doctor *</label>

                <div className="input-with-icon">
                  <Stethoscope size={18} />

                  <select
                    id="doctor"
                    name="doctor"
                    value={formData.doctor}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Choose a doctor</option>

                    {doctors.map((doctor) => (
                      <option
                        key={doctor._id || doctor.id}
                        value={doctor._id || doctor.id}
                      >
                        {getPersonName(doctor)}
                        {doctor.specialization
                          ? ` - ${doctor.specialization}`
                          : ""}
                      </option>
                    ))}
                  </select>
                </div>

                {doctors.length === 0 && (
                  <small className="form-hint">
                    No doctors found.{" "}
                    <Link to="/doctors/add">Add a doctor first</Link>.
                  </small>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="date">Appointment Date *</label>

                <div className="input-with-icon">
                  <CalendarDays size={18} />

                  <input
                    id="date"
                    name="date"
                    type="date"
                    min={localToday}
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="time">Appointment Time *</label>

                <div className="input-with-icon">
                  <Clock size={18} />

                  <input
                    id="time"
                    name="time"
                    type="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="status">Appointment Status</label>

                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div className="form-group management-full-width">
                <label htmlFor="reason">Reason for Visit</label>

                <div className="input-with-icon">
                  <FileText size={18} />

                  <textarea
                    id="reason"
                    name="reason"
                    rows={4}
                    placeholder="Describe the reason for the appointment"
                    value={formData.reason}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div className="management-form-actions">
              <Link to="/appointments" className="btn btn-secondary">
                Cancel
              </Link>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={
                  submitting ||
                  patients.length === 0 ||
                  doctors.length === 0
                }
              >
                <Save size={18} />
                {submitting ? "Booking..." : "Book Appointment"}
              </button>
            </div>
          </form>
        )}
      </section>
    </main>
  );
}

export default BookAppointment;
