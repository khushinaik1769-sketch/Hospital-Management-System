import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ClipboardList,
  Plus,
  Trash2,
  Save,
  FileText,
} from "lucide-react";
import "./DoctorPrescriptions.css";

const emptyMedicine = {
  name: "",
  dosage: "",
  frequency: "Once daily",
  duration: "",
  instructions: "",
};

function DoctorPrescriptions() {
  const [patientName, setPatientName] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [notes, setNotes] = useState("");
  const [medicines, setMedicines] = useState([{ ...emptyMedicine }]);
  const [prescriptions, setPrescriptions] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("doctor-prescriptions") || "[]"
      );
    } catch {
      return [];
    }
  });
  const [message, setMessage] = useState("");

  const updateMedicine = (index, field, value) => {
    setMedicines((previous) =>
      previous.map((medicine, i) =>
        i === index ? { ...medicine, [field]: value } : medicine
      )
    );
  };

  const addMedicine = () => {
    setMedicines((previous) => [...previous, { ...emptyMedicine }]);
  };

  const removeMedicine = (index) => {
    setMedicines((previous) =>
      previous.length === 1
        ? previous
        : previous.filter((_, i) => i !== index)
    );
  };

  const savePrescription = (event) => {
    event.preventDefault();
    setMessage("");

    if (!patientName.trim() || !diagnosis.trim()) {
      setMessage("Please enter the patient name and diagnosis.");
      return;
    }

    if (medicines.some((medicine) => !medicine.name.trim())) {
      setMessage("Please enter a name for every medicine.");
      return;
    }

    const prescription = {
      id: `${Date.now()}`,
      patientName: patientName.trim(),
      diagnosis: diagnosis.trim(),
      notes: notes.trim(),
      medicines,
      createdAt: new Date().toISOString(),
    };

    const updated = [prescription, ...prescriptions];

    try {
      localStorage.setItem(
        "doctor-prescriptions",
        JSON.stringify(updated)
      );
      setPrescriptions(updated);
      setPatientName("");
      setDiagnosis("");
      setNotes("");
      setMedicines([{ ...emptyMedicine }]);
      setMessage("Prescription saved in this browser.");
    } catch {
      setMessage("Unable to save prescription in browser storage.");
    }
  };

  return (
    <main className="doctor-rx-page">
      <header className="doctor-rx-header">
        <Link to="/doctor-dashboard" className="doctor-rx-back">
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div>
          <span className="doctor-rx-eyebrow">DOCTOR WORKSPACE</span>
          <h1>Prescriptions</h1>
          <p>Create and review prescription drafts.</p>
        </div>
      </header>

      <section className="doctor-rx-card">
        <div className="doctor-rx-card-heading">
          <div className="doctor-rx-heading-icon">
            <ClipboardList size={22} />
          </div>
          <div>
            <h2>New Prescription</h2>
            <p>Enter patient and medication details.</p>
          </div>
        </div>

        <form onSubmit={savePrescription}>
          <div className="doctor-rx-form-grid">
            <label>
              Patient Name *
              <input
                value={patientName}
                onChange={(event) => setPatientName(event.target.value)}
                placeholder="Enter patient name"
                required
              />
            </label>

            <label>
              Diagnosis *
              <input
                value={diagnosis}
                onChange={(event) => setDiagnosis(event.target.value)}
                placeholder="Enter diagnosis"
                required
              />
            </label>
          </div>

          <div className="doctor-rx-medicine-heading">
            <h3>Medicines</h3>
            <button type="button" onClick={addMedicine}>
              <Plus size={16} /> Add Medicine
            </button>
          </div>

          {medicines.map((medicine, index) => (
            <div className="doctor-rx-medicine" key={index}>
              <div className="doctor-rx-medicine-title">
                <strong>Medicine {index + 1}</strong>
                <button
                  type="button"
                  className="doctor-rx-remove"
                  onClick={() => removeMedicine(index)}
                  disabled={medicines.length === 1}
                  aria-label={`Remove medicine ${index + 1}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="doctor-rx-form-grid">
                <label>
                  Medicine Name *
                  <input
                    value={medicine.name}
                    onChange={(event) =>
                      updateMedicine(index, "name", event.target.value)
                    }
                    placeholder="Medicine name"
                    required
                  />
                </label>

                <label>
                  Dosage
                  <input
                    value={medicine.dosage}
                    onChange={(event) =>
                      updateMedicine(index, "dosage", event.target.value)
                    }
                    placeholder="As prescribed"
                  />
                </label>

                <label>
                  Frequency
                  <select
                    value={medicine.frequency}
                    onChange={(event) =>
                      updateMedicine(index, "frequency", event.target.value)
                    }
                  >
                    <option>Once daily</option>
                    <option>Twice daily</option>
                    <option>Three times daily</option>
                    <option>As needed</option>
                    <option>As prescribed</option>
                  </select>
                </label>

                <label>
                  Duration
                  <input
                    value={medicine.duration}
                    onChange={(event) =>
                      updateMedicine(index, "duration", event.target.value)
                    }
                    placeholder="As prescribed"
                  />
                </label>

                <label className="doctor-rx-full-width">
                  Instructions
                  <input
                    value={medicine.instructions}
                    onChange={(event) =>
                      updateMedicine(
                        index,
                        "instructions",
                        event.target.value
                      )
                    }
                    placeholder="Instructions from the prescribing clinician"
                  />
                </label>
              </div>
            </div>
          ))}

          <label className="doctor-rx-notes">
            Additional Notes
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Additional clinical notes"
              rows={3}
            />
          </label>

          {message && (
            <p className="doctor-rx-message" role="status">
              {message}
            </p>
          )}

          <button className="doctor-rx-save" type="submit">
            <Save size={17} />
            Save Prescription Draft
          </button>
        </form>
      </section>

      <section className="doctor-rx-card doctor-rx-history">
        <div className="doctor-rx-card-heading">
          <div className="doctor-rx-heading-icon">
            <FileText size={22} />
          </div>
          <div>
            <h2>Saved Prescription Drafts</h2>
            <p>{prescriptions.length} draft(s) saved in this browser.</p>
          </div>
        </div>

        {prescriptions.length === 0 ? (
          <p className="doctor-rx-empty">
            No prescription drafts saved yet.
          </p>
        ) : (
          <div className="doctor-rx-history-list">
            {prescriptions.map((prescription) => (
              <article
                className="doctor-rx-history-item"
                key={prescription.id}
              >
                <div>
                  <h3>{prescription.patientName}</h3>
                  <p>Diagnosis: {prescription.diagnosis}</p>
                  <p>
                    Medicines:{" "}
                    {prescription.medicines
                      .map((medicine) => medicine.name)
                      .join(", ")}
                  </p>
                  <span>
                    {new Date(prescription.createdAt).toLocaleString()}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default DoctorPrescriptions;