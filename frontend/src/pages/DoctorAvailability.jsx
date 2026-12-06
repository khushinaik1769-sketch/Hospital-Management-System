
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Save,
  CheckCircle2,
} from "lucide-react";
import "./DoctorAvailability.css";

const defaultAvailability = {
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  startTime: "09:00",
  endTime: "17:00",
  duration: "30",
  breakStart: "13:00",
  breakEnd: "14:00",
};

const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function DoctorAvailability() {
  const [availability, setAvailability] = useState(defaultAvailability);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("doctor-availability");

      if (stored) {
        setAvailability({
          ...defaultAvailability,
          ...JSON.parse(stored),
        });
      }
    } catch (err) {
      console.error("Unable to load availability:", err);
    }
  }, []);

  const updateField = (field, value) => {
    setAvailability((previous) => ({
      ...previous,
      [field]: value,
    }));
    setSaved(false);
    setError("");
  };

  const toggleDay = (day) => {
    const selected = availability.days.includes(day);

    updateField(
      "days",
      selected
        ? availability.days.filter((item) => item !== day)
        : [...availability.days, day]
    );
  };

  const handleSave = (event) => {
    event.preventDefault();
    setSaved(false);
    setError("");

    if (availability.days.length === 0) {
      setError("Please select at least one available day.");
      return;
    }

    if (availability.startTime >= availability.endTime) {
      setError("End time must be later than start time.");
      return;
    }

    if (
      availability.breakStart &&
      availability.breakEnd &&
      availability.breakStart >= availability.breakEnd
    ) {
      setError("Break end time must be later than break start time.");
      return;
    }

    if (
      availability.breakStart &&
      availability.breakEnd &&
      availability.breakStart < availability.endTime &&
      availability.breakEnd > availability.startTime &&
      availability.breakStart < availability.endTime &&
      availability.breakEnd > availability.startTime &&
      availability.breakStart < availability.breakEnd
    ) {
      if (
        availability.breakStart < availability.startTime ||
        availability.breakEnd > availability.endTime
      ) {
        setError("Break time must be within your consultation hours.");
        return;
      }
    }

    try {
      localStorage.setItem(
        "doctor-availability",
        JSON.stringify(availability)
      );
      setSaved(true);
    } catch (err) {
      console.error("Unable to save availability:", err);
      setError("Could not save settings in this browser.");
    }
  };

  return (
    <main className="doctor-availability-page">
      <header className="availability-header">
        <Link to="/doctor-dashboard" className="availability-back">
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="availability-title">
          <div className="availability-title-icon">
            <CalendarDays size={26} />
          </div>
          <div>
            <h1>Doctor Availability</h1>
            <p>Manage your consultation schedule and working hours.</p>
          </div>
        </div>
      </header>

      <form className="availability-form" onSubmit={handleSave}>
        <section className="availability-card">
          <div className="availability-section-title">
            <CalendarDays size={21} />
            <div>
              <h2>Available Days</h2>
              <p>Select the days you are available for consultation.</p>
            </div>
          </div>

          <div className="availability-days">
            {weekdays.map((day) => (
              <label
                key={day}
                className={`availability-day ${
                  availability.days.includes(day) ? "selected" : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={availability.days.includes(day)}
                  onChange={() => toggleDay(day)}
                />
                <span>{day.slice(0, 3)}</span>
              </label>
            ))}
          </div>
        </section>

        <section className="availability-card">
          <div className="availability-section-title">
            <Clock size={21} />
            <div>
              <h2>Consultation Hours</h2>
              <p>Set your daily start and end time.</p>
            </div>
          </div>

          <div className="availability-fields">
            <div className="availability-field">
              <label htmlFor="startTime">Start Time</label>
              <input
                id="startTime"
                type="time"
                value={availability.startTime}
                onChange={(event) =>
                  updateField("startTime", event.target.value)
                }
                required
              />
            </div>

            <div className="availability-field">
              <label htmlFor="endTime">End Time</label>
              <input
                id="endTime"
                type="time"
                value={availability.endTime}
                onChange={(event) =>
                  updateField("endTime", event.target.value)
                }
                required
              />
            </div>

            <div className="availability-field">
              <label htmlFor="duration">Appointment Duration</label>
              <select
                id="duration"
                value={availability.duration}
                onChange={(event) =>
                  updateField("duration", event.target.value)
                }
              >
                <option value="15">15 minutes</option>
                <option value="20">20 minutes</option>
                <option value="30">30 minutes</option>
                <option value="45">45 minutes</option>
                <option value="60">60 minutes</option>
              </select>
            </div>
          </div>
        </section>

        <section className="availability-card">
          <div className="availability-section-title">
            <Clock size={21} />
            <div>
              <h2>Break Time</h2>
              <p>Set your preferred break during consultation hours.</p>
            </div>
          </div>

          <div className="availability-fields">
            <div className="availability-field">
              <label htmlFor="breakStart">Break Start</label>
              <input
                id="breakStart"
                type="time"
                value={availability.breakStart}
                onChange={(event) =>
                  updateField("breakStart", event.target.value)
                }
              />
            </div>

            <div className="availability-field">
              <label htmlFor="breakEnd">Break End</label>
              <input
                id="breakEnd"
                type="time"
                value={availability.breakEnd}
                onChange={(event) =>
                  updateField("breakEnd", event.target.value)
                }
              />
            </div>
          </div>
        </section>

        {error && <div className="availability-error">{error}</div>}

        <div className="availability-footer">
          {saved && (
            <span className="availability-success">
              <CheckCircle2 size={18} />
              Availability saved successfully!
            </span>
          )}

          <button type="submit" className="availability-save-button">
            <Save size={18} />
            Save Availability
          </button>
        </div>
      </form>
    </main>
  );
}

export default DoctorAvailability;
