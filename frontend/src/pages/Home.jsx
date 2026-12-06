
import { Link } from "react-router-dom";
import {
  HeartPulse,
  Users,
  Stethoscope,
  CalendarDays,
  Building2,
  ArrowRight,
  ShieldCheck,
  Clock,
  Activity,
  Mail,
  Phone,
  MapPin,
  CheckCircle,
} from "lucide-react";
import "./Home.css";

const features = [
  {
    icon: Users,
    title: "Patient Management",
    description:
      "Register patients and organize their personal and medical information.",
    color: "blue",
  },
  {
    icon: Stethoscope,
    title: "Doctor Management",
    description:
      "Manage doctor profiles, specializations and availability.",
    color: "green",
  },
  {
    icon: CalendarDays,
    title: "Appointment System",
    description:
      "Schedule and manage hospital appointments in one place.",
    color: "purple",
  },
  {
    icon: Building2,
    title: "Department Management",
    description:
      "Organize hospital departments and their information.",
    color: "orange",
  },
];

function Home() {
  return (
    <div className="home-page">
      {/* Navbar */}
      <header className="home-navbar">
        <Link to="/" className="home-brand">
          <span className="home-brand-icon">
            <HeartPulse size={32} />
          </span>
          <span className="home-brand-text">
            <strong>MediCare</strong>
            <small>Hospital Management System</small>
          </span>
        </Link>

        <nav className="home-nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="home-nav-buttons">
          <Link to="/login" className="home-login-btn">
            Login
          </Link>
          <Link to="/register" className="home-register-btn">
            Get Started
          </Link>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="home-hero" id="home">
          <div className="home-hero-content">
            <span className="home-badge">
              <ShieldCheck size={17} />
              Modern · Organized · Efficient
            </span>

            <h1>
              Better Hospital
              <span> Management Starts Here.</span>
            </h1>

            <p>
              Manage patients, doctors, appointments and
              departments with one simple hospital management
              application. Keep your hospital information
              organized and accessible.
            </p>

            <div className="home-hero-buttons">
              <Link to="/register" className="home-primary-btn">
                Get Started <ArrowRight size={19} />
              </Link>

              <a href="#features" className="home-secondary-btn">
                Explore Features
              </a>
            </div>

            <div className="home-trust">
              <CheckCircle size={19} />
              Simple, organized and easy-to-use management
            </div>
          </div>

          <div className="home-hero-visual">
            <div className="home-visual-background">
              <div className="home-hospital-icon">
                <Building2 size={94} strokeWidth={1.4} />
                <HeartPulse size={47} />
                <h2>MediCare</h2>
                <p>Care that matters</p>
              </div>
            </div>

            <div className="home-floating-card home-float-top">
              <span className="home-float-icon blue">
                <Users size={24} />
              </span>
              <span>
                <strong>Patients</strong>
                <small>Patient records</small>
              </span>
            </div>

            <div className="home-floating-card home-float-right">
              <span className="home-float-icon green">
                <Stethoscope size={24} />
              </span>
              <span>
                <strong>Doctors</strong>
                <small>Doctor information</small>
              </span>
            </div>

            <div className="home-floating-card home-float-bottom">
              <span className="home-float-icon purple">
                <CalendarDays size={24} />
              </span>
              <span>
                <strong>Appointments</strong>
                <small>Easy scheduling</small>
              </span>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="home-features" id="features">
          <div className="home-section-heading">
            <span>OUR FEATURES</span>
            <h2>Everything Your Hospital Needs</h2>
            <p>
              Access the essential tools for managing
              day-to-day hospital activities.
            </p>
          </div>

          <div className="home-feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  className="home-feature-card"
                  key={feature.title}
                >
                  <div className={`home-feature-icon ${feature.color}`}>
                    <Icon size={28} />
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>

                  <a href="#about" className="home-feature-link">
                    Learn more <ArrowRight size={17} />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        {/* About */}
        <section className="home-about" id="about">
          <div className="home-about-visual">
            <div className="home-about-main-icon">
              <Activity size={66} />
            </div>
            <div className="home-about-small-card">
              <HeartPulse size={25} />
              <span>
                <strong>Patient-first</strong>
                <small>Organized healthcare</small>
              </span>
            </div>
          </div>

          <div className="home-about-content">
            <span className="home-section-label">ABOUT MEDICARE</span>
            <h2>Healthcare Management Made Simpler</h2>
            <p>
              MediCare is a hospital management application
              designed to bring essential hospital operations
              together in one place.
            </p>

            <ul className="home-about-list">
              <li>
                <CheckCircle size={19} />
                Organized patient information
              </li>
              <li>
                <CheckCircle size={19} />
                Convenient doctor management
              </li>
              <li>
                <CheckCircle size={19} />
                Easy appointment scheduling
              </li>
              <li>
                <CheckCircle size={19} />
                Centralized department records
              </li>
            </ul>

            <Link to="/login" className="home-primary-btn">
              Explore MediCare <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* Contact */}
        <section className="home-contact-section" id="contact">
          <div className="home-section-heading">
            <span>CONTACT</span>
            <h2>Get Started with MediCare</h2>
            <p>
              Access the application or register an account
              to explore its hospital management features.
            </p>
          </div>

          <div className="home-contact-grid">
            <article className="home-contact-card">
              <div className="home-contact-icon">
                <Mail size={25} />
              </div>
              <h3>Email</h3>
              <p>For application-related enquiries</p>
              <a href="mailto:support@medicare.example">
                Contact via email
              </a>
            </article>

            <article className="home-contact-card">
              <div className="home-contact-icon">
                <Phone size={25} />
              </div>
              <h3>Phone</h3>
              <p>Contact details can be configured by your hospital.</p>
              <span>Hospital support</span>
            </article>

            <article className="home-contact-card">
              <div className="home-contact-icon">
                <MapPin size={25} />
              </div>
              <h3>Location</h3>
              <p>Hospital address and visiting information</p>
              <span>Contact your hospital</span>
            </article>
          </div>

          <div className="home-contact-cta">
            <div>
              <h3>Ready to get started?</h3>
              <p>Sign in or create an account to continue.</p>
            </div>

            <div className="home-contact-actions">
              <Link to="/login" className="home-contact-link">
                Login <ArrowRight size={18} />
              </Link>
              <Link to="/register" className="home-contact-register">
                Register
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="home-footer">
        <Link to="/" className="home-footer-brand">
          <HeartPulse size={25} />
          MediCare
        </Link>

        <p>
          © {new Date().getFullYear()} MediCare Hospital
          Management System.
        </p>

        <div className="home-footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </footer>
    </div>
  );
}

export default Home;
