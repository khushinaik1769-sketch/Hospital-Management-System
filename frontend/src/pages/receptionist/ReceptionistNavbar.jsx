
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Bell,
  UserRound,
  ChevronDown,
  LogOut,
  Settings,
  Menu,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import "./ReceptionistNavbar.css";

function ReceptionistNavbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [search, setSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const receptionistName = user?.fullName || "Receptionist";
  const firstLetter = receptionistName.charAt(0).toUpperCase();

  const handleSearch = (event) => {
    event.preventDefault();

    if (!search.trim()) return;

    navigate(
      `/receptionist/patients?search=${encodeURIComponent(search.trim())}`
    );
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="receptionist-navbar">

      {/* Left Section */}
      <div className="receptionist-navbar-left">
        <button
          className="receptionist-mobile-menu"
          type="button"
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

        <div className="receptionist-navbar-title">
          <h2>Reception Desk</h2>
          <p>Hospital Management System</p>
        </div>
      </div>

      {/* Search */}
      <form
        className="receptionist-navbar-search"
        onSubmit={handleSearch}
      >
        <Search size={19} />

        <input
          type="search"
          placeholder="Search patients..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <button type="submit">Search</button>
      </form>

      {/* Right Section */}
      <div className="receptionist-navbar-right">

        {/* Notification */}
        <button
          type="button"
          className="receptionist-notification-btn"
          aria-label="Notifications"
          onClick={() => navigate("/receptionist/notifications")}
        >
          <Bell size={21} />
          <span className="receptionist-notification-dot"></span>
        </button>

        {/* Profile */}
        <div className="receptionist-profile-wrapper">

          <button
            type="button"
            className="receptionist-profile-btn"
            onClick={() => setDropdownOpen((prev) => !prev)}
            aria-expanded={dropdownOpen}
          >
            <div className="receptionist-avatar">
              {firstLetter}
            </div>

            <div className="receptionist-profile-info">
              <strong>{receptionistName}</strong>
              <span>Receptionist</span>
            </div>

            <ChevronDown size={17} />
          </button>

          {dropdownOpen && (
            <div className="receptionist-profile-dropdown">

              <button
                type="button"
                onClick={() => {
                  setDropdownOpen(false);
                  navigate("/receptionist/profile");
                }}
              >
                <UserRound size={17} />
                My Profile
              </button>

              <button
                type="button"
                onClick={() => {
                  setDropdownOpen(false);
                  navigate("/receptionist/settings");
                }}
              >
                <Settings size={17} />
                Settings
              </button>

              <button
                type="button"
                className="receptionist-dropdown-logout"
                onClick={handleLogout}
              >
                <LogOut size={17} />
                Logout
              </button>

            </div>
          )}

        </div>
      </div>
    </header>
  );
}

export default ReceptionistNavbar;
