
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Stethoscope,
  CreditCard,
  Bell,
  UserRound,
  Settings,
  LogOut,
  HeartPulse,
  Building2,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import "./ReceptionistSidebar.css";

function ReceptionistSidebar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const menuItems = [
    { title: "Dashboard", icon: LayoutDashboard, path: "/receptionist-dashboard" },
    { title: "Patients", icon: Users, path: "/receptionist/patients" },
    { title: "Appointments", icon: CalendarDays, path: "/receptionist/appointments" },
    { title: "Doctors", icon: Stethoscope, path: "/receptionist/doctors" },
    { title: "Departments", icon: Building2, path: "/departments" },
    { title: "Billing", icon: CreditCard, path: "/receptionist/billing" },
    { title: "Notifications", icon: Bell, path: "/receptionist/notifications" },
    { title: "My Profile", icon: UserRound, path: "/receptionist/profile" },
    { title: "Settings", icon: Settings, path: "/receptionist/settings" },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="receptionist-sidebar">
      <div className="receptionist-sidebar-logo">
        <div className="receptionist-logo-icon">
          <HeartPulse size={27} />
        </div>
        <div>
          <h2>MediCare</h2>
          <p>Receptionist Panel</p>
        </div>
      </div>

      <nav className="receptionist-sidebar-nav">
        <p className="receptionist-menu-heading">MAIN MENU</p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className={({ isActive }) =>
                `receptionist-nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={20} />
              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="receptionist-sidebar-bottom">
        <button
          type="button"
          className="receptionist-logout-btn"
          onClick={handleLogout}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>

        <div className="receptionist-sidebar-footer">
          <p>MediCare Hospital</p>
          <span>Receptionist Portal</span>
        </div>
      </div>
    </aside>
  );
}

export default ReceptionistSidebar;
