import { Bell, LogOut, Menu, UserCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Navbar = ({ onMenuClick }) => {
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          className="mobile-menu-btn"
          onClick={onMenuClick}
          type="button"
        >
          <Menu size={24} />
        </button>

        <div className="navbar-title">
          <h2>Hospital Management</h2>
        </div>
      </div>

      <div className="navbar-right">
        <button
          type="button"
          className="navbar-icon-btn"
          title="Notifications"
        >
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="navbar-user">
          <UserCircle size={32} />

          <div className="navbar-user-info">
            <strong>
              {user?.name || "User"}
            </strong>

            <span>
              {user?.role || "Administrator"}
            </span>
          </div>
        </div>

        <button
          type="button"
          className="logout-btn"
          onClick={handleLogout}
          title="Logout"
        >
          <LogOut size={19} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;