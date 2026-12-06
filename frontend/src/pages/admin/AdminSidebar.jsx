
import { Link, useLocation } from "react-router-dom";
import {
  UserRoundPlus,
  Stethoscope,
  CalendarPlus,
  Building2,
  LayoutDashboard,
  Users,
  ClipboardList,
  CreditCard,
  FileText,
  BarChart3,
  Bell,
  Settings,
  UserCog,
} from "lucide-react";

import "./AdminSidebar.css";

function AdminSidebar() {
  const location = useLocation();

  const quickActions = [
    {
      title: "Add Patient",
      description: "Register a new patient",
      icon: UserRoundPlus,
      path: "/admin/patients",
      color: "blue",
    },
    {
      title: "Add Doctor",
      description: "Register a new doctor",
      icon: Stethoscope,
      path: "/admin/doctors",
      color: "green",
    },
    {
      title: "Book Appointment",
      description: "Create a new appointment",
      icon: CalendarPlus,
      path: "/admin/appointments",
      color: "purple",
    },
    {
      title: "Departments",
      description: "Manage departments",
      icon: Building2,
      path: "/admin/departments",
      color: "orange",
    },
  ];

  const menuItems = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/admin-dashboard",
    },
    {
      title: "Patients",
      icon: Users,
      path: "/admin/patients",
    },
    {
      title: "Doctors",
      icon: Stethoscope,
      path: "/admin/doctors",
    },
    {
      title: "Appointments",
      icon: ClipboardList,
      path: "/admin/appointments",
    },
    {
      title: "Departments",
      icon: Building2,
      path: "/admin/departments",
    },
    {
      title: "Staff",
      icon: UserCog,
      path: "/admin/staff",
    },
    {
      title: "Billing",
      icon: CreditCard,
      path: "/admin/billing",
    },
    {
      title: "Prescriptions",
      icon: FileText,
      path: "/admin/prescriptions",
    },
    {
      title: "Reports",
      icon: BarChart3,
      path: "/admin/reports",
    },
    {
      title: "Notifications",
      icon: Bell,
      path: "/admin/notifications",
    },
    {
      title: "Settings",
      icon: Settings,
      path: "/admin/settings",
    },
  ];

  return (
    <aside className="admin-sidebar">

      <div className="admin-sidebar-header">
        <div className="admin-sidebar-logo">
          <Stethoscope size={25} />
        </div>

        <div>
          <h2>MediCare</h2>
          <p>Admin Panel</p>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="admin-sidebar-menu">
        <p className="admin-sidebar-label">MAIN MENU</p>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`admin-menu-link ${
                isActive ? "active" : ""
              }`}
            >
              <Icon size={19} />
              <span>{item.title}</span>
            </Link>
          );
        })}
      </nav>

      {/* Quick Actions */}
      <div className="admin-quick-actions">
        <div className="admin-quick-heading">
          <h3>Quick Actions</h3>
          <p>Frequently used operations</p>
        </div>

        <div className="admin-quick-list">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.path}
                to={action.path}
                className="admin-quick-item"
              >
                <div
                  className={`admin-quick-icon ${action.color}`}
                >
                  <Icon size={27} />
                </div>

                <div className="admin-quick-content">
                  <h4>{action.title}</h4>
                  <p>{action.description}</p>
                </div>

                <span className="admin-quick-arrow">
                  ↗
                </span>
              </Link>
            );
          })}
        </div>
      </div>

    </aside>
  );
}

export default AdminSidebar;
