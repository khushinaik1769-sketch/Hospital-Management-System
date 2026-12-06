
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  HelpCircle,
  Search,
  MessageCircle,
  Phone,
  Mail,
  ChevronDown,
  ArrowLeft,
  Send,
} from "lucide-react";
import "./PatientHelp.css";

const faqs = [
  {
    question: "How can I book an appointment?",
    answer:
      "Open Book Appointment from your patient dashboard, select a doctor, choose a date and time, enter your reason, and submit the form.",
  },
  {
    question: "How can I check my appointment status?",
    answer:
      "Open Appointment History to view your appointments and their current status.",
  },
  {
    question: "How can I view my medical records?",
    answer:
      "Open My Medical Records from your patient portal to check available medical information.",
  },
  {
    question: "How can I view my prescriptions?",
    answer:
      "Open My Prescriptions to view prescriptions added by your doctor.",
  },
  {
    question: "How can I update my profile?",
    answer:
      "Open Patient Profile to view your account details. Contact hospital support if you need to correct your information.",
  },
];

const PatientHelp = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [activeFaq, setActiveFaq] = useState(null);

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="patient-help-page">
      <button
        className="help-back-btn"
        onClick={() => navigate("/patient-dashboard")}
      >
        <ArrowLeft size={18} /> Back to Dashboard
      </button>

      <div className="help-hero">
        <div className="help-hero-icon">
          <HelpCircle size={36} />
        </div>
        <h1>How Can We Help You?</h1>
        <p>
          Find answers to common questions about your patient portal.
        </p>

        <div className="help-search">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search your questions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <section className="help-faq-section">
        <h2>Frequently Asked Questions</h2>
        <p className="help-section-subtitle">
          Find quick answers to common questions.
        </p>

        {filteredFaqs.length === 0 ? (
          <div className="help-empty">
            No matching questions found.
          </div>
        ) : (
          <div className="help-faq-list">
            {filteredFaqs.map((faq, index) => (
              <div className="help-faq-item" key={index}>
                <button
                  className="help-faq-question"
                  onClick={() =>
                    setActiveFaq(activeFaq === index ? null : index)
                  }
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={20}
                    className={activeFaq === index ? "faq-rotate" : ""}
                  />
                </button>

                {activeFaq === index && (
                  <div className="help-faq-answer">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="help-contact-section">
        <h2>Still Need Help?</h2>
        <p>Contact the hospital support team for assistance.</p>

        <div className="help-contact-grid">
          <div className="help-contact-card">
            <div className="help-contact-icon">
              <Phone size={23} />
            </div>
            <h3>Call Support</h3>
            <p>Contact the hospital reception.</p>
            <span>Contact hospital reception for phone support.</span>
          </div>

          <div className="help-contact-card">
            <div className="help-contact-icon">
              <Mail size={23} />
            </div>
            <h3>Email Support</h3>
            <p>Send your questions by email.</p>
            <span>Contact your hospital for its official support email.</span>
          </div>

          <div className="help-contact-card">
            <div className="help-contact-icon">
              <MessageCircle size={23} />
            </div>
            <h3>Patient Assistance</h3>
            <p>Visit the hospital reception.</p>
            <span>Our reception team can guide you.</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PatientHelp;
