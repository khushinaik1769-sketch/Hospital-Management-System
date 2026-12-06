import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CircleHelp,
  Search,
  CalendarDays,
  Users,
  ClipboardList,
  UserRound,
  ChevronDown,
  Mail,
  MessageSquare,
} from "lucide-react";
import "./DoctorHelp.css";

const faqs = [
  {
    question: "How can I view my appointments?",
    answer:
      "Open the Appointments section from the doctor dashboard to view the appointments available to your account.",
  },
  {
    question: "How can I view my patients?",
    answer:
      "Select My Patients from the sidebar. Patient information depends on the appointments and records available to your account.",
  },
  {
    question: "How can I view my profile?",
    answer:
      "Click your profile avatar on the dashboard to open your doctor profile.",
  },
  {
    question: "How can I create a prescription?",
    answer:
      "Open Prescriptions from the sidebar. Verify patient details and all medication instructions before using a prescription in clinical practice.",
  },
  {
    question: "Why are my appointments showing zero?",
    answer:
      "Check whether appointments exist in the system, whether the API request succeeds, and whether the appointment's doctor ID matches your logged-in account.",
  },
  {
    question: "What should I do if a page does not open?",
    answer:
      "Check the route in App.jsx, verify the page import and file name, and review the browser console for errors.",
  },
];

function DoctorHelp() {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(0);

  const filteredFaqs = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return faqs;

    return faqs.filter(
      (faq) =>
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query)
    );
  }, [search]);

  const quickLinks = [
    {
      title: "Appointments",
      description: "View your appointment schedule",
      icon: CalendarDays,
      path: "/doctor-appointments",
    },
    {
      title: "My Patients",
      description: "Open your patient list",
      icon: Users,
      path: "/doctor-patients",
    },
    {
      title: "Prescriptions",
      description: "Open prescription drafts",
      icon: ClipboardList,
      path: "/doctor-prescriptions",
    },
    {
      title: "My Profile",
      description: "View your account information",
      icon: UserRound,
      path: "/doctor-profile",
    },
  ];

  return (
    <main className="doctor-help-page">
      <header className="doctor-help-header">
        <Link to="/doctor-dashboard" className="doctor-help-back">
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="doctor-help-title-icon">
          <CircleHelp size={27} />
        </div>

        <h1>Help & Support</h1>
        <p>Find guidance for using your doctor workspace.</p>

        <label className="doctor-help-search">
          <Search size={19} />
          <input
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setExpanded(0);
            }}
            placeholder="Search for help..."
          />
        </label>
      </header>

      <section className="doctor-help-section">
        <div className="doctor-help-section-heading">
          <h2>Quick Links</h2>
          <p>Open a section directly from here.</p>
        </div>

        <div className="doctor-help-links">
          {quickLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.path}
                className="doctor-help-link-card"
                key={item.title}
              >
                <div className="doctor-help-link-icon">
                  <Icon size={21} />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="doctor-help-section doctor-help-faq-section">
        <div className="doctor-help-section-heading">
          <h2>Frequently Asked Questions</h2>
          <p>Common questions about the doctor dashboard.</p>
        </div>

        {filteredFaqs.length === 0 ? (
          <div className="doctor-help-empty">
            No help articles found. Try a different search.
          </div>
        ) : (
          <div className="doctor-help-faqs">
            {filteredFaqs.map((faq, index) => (
              <article className="doctor-help-faq" key={faq.question}>
                <button
                  type="button"
                  onClick={() =>
                    setExpanded(expanded === index ? -1 : index)
                  }
                  aria-expanded={expanded === index}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={19}
                    className={expanded === index ? "expanded" : ""}
                  />
                </button>

                {expanded === index && (
                  <p className="doctor-help-answer">{faq.answer}</p>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="doctor-help-contact">
        <div className="doctor-help-contact-icon">
          <MessageSquare size={24} />
        </div>
        <div>
          <h2>Need more help?</h2>
          <p>
            Contact your hospital administrator for account access,
            appointment data, or technical problems.
          </p>
        </div>
        <a href="mailto:admin@hospital.com">
          <Mail size={17} />
          Contact Support
        </a>
      </section>

      <p className="doctor-help-note">
        This help page contains general guidance. The support email is a
        sample address; replace it with your hospital's real support email.
      </p>
    </main>
  );
}

export default DoctorHelp;