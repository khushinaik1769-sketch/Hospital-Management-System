
import { NavLink } from "react-router-dom";

const menuItems = [
  { label: "Dashboard", path: "/dashboard", icon: "▦" },
  { label: "Patients", path: "/patients", icon: "♙" },
  { label: "Doctors", path: "/doctors", icon: "⚕" },
  { label: "Appointments", path: "/appointments", icon: "▣" },
  { label: "Departments", path: "/departments", icon: "⊞" },
];

export default function Sidebar() {
  return (
    <aside className="medicare-sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-logo">✚</div>
        <div className="sidebar-brand-text">
          <h2>MediCare</h2>
          <span>Hospital Management</span>
        </div>
      </div>

      <div className="sidebar-menu-heading">WORKSPACE</div>

      <nav className="sidebar-navigation">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.label}</span>
            <span className="sidebar-link-arrow">›</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-help">
        <div className="sidebar-help-icon">♥</div>
        <div>
          <strong>Care starts here</strong>
          <p>Manage your hospital easily.</p>
        </div>
      </div>

      <div className="sidebar-footer">
        <span className="sidebar-footer-dot" />
        <span>MediCare HMS</span>
        <span className="sidebar-version">v1.0</span>
      </div>
    </aside>
  );
}
