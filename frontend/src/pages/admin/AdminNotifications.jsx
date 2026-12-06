
import React, { useMemo, useState } from "react";
import {
  Bell,
  Search,
  CheckCheck,
  Trash2,
  CalendarDays,
  UserRound,
  AlertTriangle,
  Info,
  CheckCircle,
  XCircle,
  Filter,
  RefreshCw,
} from "lucide-react";
import "./AdminNotifications.css";

const initialNotifications = [
  {
    id: 1,
    title: "New Patient Registration",
    message: "A new patient named Sanjay Chavan has registered.",
    type: "Patient",
    date: "2026-12-06T09:30:00",
    read: false,
  },
  {
    id: 2,
    title: "Appointment Scheduled",
    message: "A new appointment has been scheduled with Dr. Rahul Sharma.",
    type: "Appointment",
    date: "2026-12-06T08:45:00",
    read: false,
  },
  {
    id: 3,
    title: "Payment Received",
    message: "A patient payment has been successfully recorded.",
    type: "Billing",
    date: "2026-12-05T15:20:00",
    read: true,
  },
  {
    id: 4,
    title: "New Doctor Added",
    message: "Dr. Rahul Sharma has been added to the hospital system.",
    type: "Staff",
    date: "2026-12-05T12:40:00",
    read: true,
  },
  {
    id: 5,
    title: "System Maintenance",
    message: "Scheduled system maintenance is coming soon.",
    type: "System",
    date: "2026-12-04T11:00:00",
    read: false,
  },
  {
    id: 6,
    title: "Appointment Cancelled",
    message: "An appointment has been cancelled by a patient.",
    type: "Appointment",
    date: "2026-12-03T14:10:00",
    read: true,
  },
];

function AdminNotifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [readFilter, setReadFilter] = useState("All");

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const readCount = notifications.filter(
    (notification) => notification.read
  ).length;

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notification) => {
      const query = search.toLowerCase();

      const matchesSearch =
        notification.title.toLowerCase().includes(query) ||
        notification.message.toLowerCase().includes(query) ||
        notification.type.toLowerCase().includes(query);

      const matchesType =
        typeFilter === "All" || notification.type === typeFilter;

      const matchesRead =
        readFilter === "All" ||
        (readFilter === "Unread" && !notification.read) ||
        (readFilter === "Read" && notification.read);

      return matchesSearch && matchesType && matchesRead;
    });
  }, [notifications, search, typeFilter, readFilter]);

  const markAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const deleteNotification = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this notification?"
    );

    if (!confirmed) return;

    setNotifications((previous) =>
      previous.filter((notification) => notification.id !== id)
    );
  };

  const clearReadNotifications = () => {
    const confirmed = window.confirm(
      "Delete all read notifications?"
    );

    if (!confirmed) return;

    setNotifications((previous) =>
      previous.filter((notification) => !notification.read)
    );
  };

  const resetFilters = () => {
    setSearch("");
    setTypeFilter("All");
    setReadFilter("All");
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case "Patient":
        return <UserRound size={19} />;
      case "Appointment":
        return <CalendarDays size={19} />;
      case "Billing":
        return <CheckCircle size={19} />;
      case "Staff":
        return <Info size={19} />;
      case "System":
        return <AlertTriangle size={19} />;
      default:
        return <Bell size={19} />;
    }
  };

  return (
    <div className="admin-notifications-page">
      {/* Header */}
      <div className="admin-notifications-header">
        <div>
          <span className="notifications-eyebrow">ADMIN MANAGEMENT</span>
          <h1>Notifications</h1>
          <p>Stay updated with hospital activities and alerts.</p>
        </div>

        <button
          className="mark-all-read-btn"
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
        >
          <CheckCheck size={17} />
          Mark All as Read
        </button>
      </div>

      {/* Statistics */}
      <div className="notifications-stats">
        <div className="notification-stat-card">
          <div className="notification-stat-icon blue">
            <Bell size={22} />
          </div>
          <div>
            <p>Total Notifications</p>
            <h2>{notifications.length}</h2>
          </div>
        </div>

        <div className="notification-stat-card">
          <div className="notification-stat-icon orange">
            <AlertTriangle size={22} />
          </div>
          <div>
            <p>Unread Notifications</p>
            <h2>{unreadCount}</h2>
          </div>
        </div>

        <div className="notification-stat-card">
          <div className="notification-stat-icon green">
            <CheckCircle size={22} />
          </div>
          <div>
            <p>Read Notifications</p>
            <h2>{readCount}</h2>
          </div>
        </div>
      </div>

      {/* Notification List */}
      <div className="notifications-panel">
        <div className="notifications-panel-header">
          <div>
            <h2>All Notifications</h2>
            <p>View your recent hospital updates.</p>
          </div>

          <button
            className="clear-read-btn"
            onClick={clearReadNotifications}
            disabled={readCount === 0}
          >
            <Trash2 size={15} />
            Clear Read
          </button>
        </div>

        {/* Search and Filters */}
        <div className="notifications-toolbar">
          <div className="notifications-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search notifications..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="notifications-filter">
            <Filter size={16} />
            <select
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Patient">Patient</option>
              <option value="Appointment">Appointment</option>
              <option value="Billing">Billing</option>
              <option value="Staff">Staff</option>
              <option value="System">System</option>
            </select>
          </div>

          <select
            className="notifications-read-filter"
            value={readFilter}
            onChange={(event) => setReadFilter(event.target.value)}
          >
            <option value="All">All Notifications</option>
            <option value="Unread">Unread</option>
            <option value="Read">Read</option>
          </select>

          <button
            className="notifications-reset-btn"
            onClick={resetFilters}
            title="Reset filters"
          >
            <RefreshCw size={16} />
          </button>
        </div>

        {/* List */}
        <div className="notifications-list">
          {filteredNotifications.map((notification) => (
            <div
              className={`notification-item ${
                notification.read ? "is-read" : "is-unread"
              }`}
              key={notification.id}
            >
              <div
                className={`notification-item-icon ${notification.type.toLowerCase()}`}
              >
                {getNotificationIcon(notification.type)}
              </div>

              <div className="notification-item-content">
                <div className="notification-item-heading">
                  <h3>{notification.title}</h3>

                  {!notification.read && (
                    <span className="notification-unread-dot" />
                  )}
                </div>

                <p>{notification.message}</p>

                <div className="notification-item-meta">
                  <span className="notification-category">
                    {notification.type}
                  </span>
                  <span className="notification-date">
                    <CalendarDays size={13} />
                    {formatDate(notification.date)}
                  </span>
                  <span
                    className={`notification-read-label ${
                      notification.read ? "read" : "unread"
                    }`}
                  >
                    {notification.read ? "Read" : "Unread"}
                  </span>
                </div>
              </div>

              <div className="notification-item-actions">
                {!notification.read && (
                  <button
                    title="Mark as read"
                    className="notification-read-btn"
                    onClick={() => markAsRead(notification.id)}
                  >
                    <CheckCheck size={17} />
                  </button>
                )}

                <button
                  title="Delete notification"
                  className="notification-delete-btn"
                  onClick={() => deleteNotification(notification.id)}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))}

          {filteredNotifications.length === 0 && (
            <div className="notifications-empty">
              <Bell size={42} />
              <h3>No Notifications Found</h3>
              <p>There are no notifications matching your filters.</p>
              <button onClick={resetFilters}>Clear Filters</button>
            </div>
          )}
        </div>

        <div className="notifications-footer">
          Showing {filteredNotifications.length} of {notifications.length}{" "}
          notifications
        </div>
      </div>
    </div>
  );
}

export default AdminNotifications;
