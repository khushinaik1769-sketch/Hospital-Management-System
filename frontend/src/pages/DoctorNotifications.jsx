
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Bell,
  CalendarDays,
  CheckCheck,
  Clock,
  Info,
  Trash2,
  UserRound,
} from "lucide-react";
import "./DoctorNotifications.css";

const initialNotifications = [
  {
    id: 1,
    title: "Appointment Reminder",
    message: "Please review your upcoming appointments.",
    time: "Today",
    type: "appointment",
    read: false,
  },
  {
    id: 2,
    title: "Patient Records",
    message: "Review patient records before the next consultation.",
    time: "Today",
    type: "patient",
    read: false,
  },
  {
    id: 3,
    title: "Welcome to Medicare",
    message: "Your doctor workspace is ready to use.",
    time: "Recently",
    type: "system",
    read: true,
  },
];

function DoctorNotifications() {
  const [notifications, setNotifications] = useState(() => {
    try {
      const stored = localStorage.getItem("doctor-notifications");
      return stored ? JSON.parse(stored) : initialNotifications;
    } catch {
      return initialNotifications;
    }
  });

  const [filter, setFilter] = useState("all");

  const updateNotifications = (next) => {
    setNotifications(next);
    localStorage.setItem("doctor-notifications", JSON.stringify(next));
  };

  const markAllRead = () => {
    updateNotifications(
      notifications.map((item) => ({ ...item, read: true }))
    );
  };

  const markRead = (id) => {
    updateNotifications(
      notifications.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  const deleteNotification = (id) => {
    updateNotifications(notifications.filter((item) => item.id !== id));
  };

  const unreadCount = notifications.filter((item) => !item.read).length;

  const visibleNotifications = notifications.filter((item) => {
    if (filter === "unread") return !item.read;
    if (filter === "read") return item.read;
    return true;
  });

  const getIcon = (type) => {
    if (type === "appointment") return CalendarDays;
    if (type === "patient") return UserRound;
    return Info;
  };

  return (
    <main className="doctor-notifications-page">
      <header className="notifications-header">
        <Link to="/doctor-dashboard" className="notifications-back">
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="notifications-title-row">
          <div>
            <h1>
              <Bell size={27} />
              Notifications
            </h1>
            <p>View and manage your notifications.</p>
          </div>

          <span className="notifications-count">
            {unreadCount} unread
          </span>
        </div>
      </header>

      <section className="notifications-card">
        <div className="notifications-toolbar">
          <div className="notifications-filters">
            {["all", "unread", "read"].map((item) => (
              <button
                key={item}
                type="button"
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="notifications-mark-all"
            onClick={markAllRead}
            disabled={unreadCount === 0}
          >
            <CheckCheck size={17} />
            Mark all read
          </button>
        </div>

        {visibleNotifications.length === 0 ? (
          <div className="notifications-empty">
            <Bell size={42} />
            <h2>No notifications</h2>
            <p>There are no notifications in this category.</p>
          </div>
        ) : (
          <div className="notifications-list">
            {visibleNotifications.map((item) => {
              const Icon = getIcon(item.type);

              return (
                <article
                  key={item.id}
                  className={`notification-item ${
                    item.read ? "is-read" : "is-unread"
                  }`}
                >
                  <div className={`notification-icon ${item.type}`}>
                    <Icon size={22} />
                  </div>

                  <div className="notification-content">
                    <div className="notification-heading">
                      <h2>{item.title}</h2>
                      {!item.read && (
                        <span className="notification-dot" />
                      )}
                    </div>

                    <p>{item.message}</p>

                    <span className="notification-time">
                      <Clock size={14} />
                      {item.time}
                    </span>
                  </div>

                  <div className="notification-actions">
                    {!item.read && (
                      <button
                        type="button"
                        title="Mark as read"
                        aria-label={`Mark ${item.title} as read`}
                        onClick={() => markRead(item.id)}
                      >
                        <CheckCheck size={17} />
                      </button>
                    )}

                    <button
                      type="button"
                      title="Delete notification"
                      aria-label={`Delete ${item.title}`}
                      onClick={() => deleteNotification(item.id)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

export default DoctorNotifications;
