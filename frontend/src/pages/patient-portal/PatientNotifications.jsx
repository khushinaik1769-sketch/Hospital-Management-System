
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  CalendarDays,
  Pill,
  FileText,
  CheckCheck,
  Trash2,
  ArrowLeft,
  Inbox,
} from "lucide-react";
import "./PatientNotifications.css";

const defaultNotifications = [
  {
    id: 1,
    title: "Welcome to Patient Portal",
    message: "Your patient portal account is ready to use.",
    type: "general",
    date: new Date().toISOString(),
    read: false,
  },
  {
    id: 2,
    title: "Appointment Reminder",
    message: "Check your appointment history for upcoming appointments.",
    type: "appointment",
    date: new Date().toISOString(),
    read: false,
  },
];

const PatientNotifications = () => {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem("patient_notifications");
      return saved ? JSON.parse(saved) : defaultNotifications;
    } catch {
      return defaultNotifications;
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "patient_notifications",
      JSON.stringify(notifications)
    );
  }, [notifications]);

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  const markAllRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, read: true }))
    );
  };

  const markRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  const deleteNotification = (id) => {
    setNotifications((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const getIcon = (type) => {
    switch (type) {
      case "appointment":
        return <CalendarDays size={21} />;
      case "prescription":
        return <Pill size={21} />;
      case "report":
        return <FileText size={21} />;
      default:
        return <Bell size={21} />;
    }
  };

  const formatDate = (date) => {
    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) return "Date unavailable";

    return parsedDate.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <div className="patient-notifications-page">
      <button
        className="notification-back-btn"
        onClick={() => navigate("/patient-dashboard")}
      >
        <ArrowLeft size={18} /> Back to Dashboard
      </button>

      <div className="notification-header">
        <div>
          <h1>Notifications</h1>
          <p>Stay updated with your patient portal activities.</p>
        </div>

        <div className="notification-bell">
          <Bell size={27} />
          {unreadCount > 0 && (
            <span>{unreadCount}</span>
          )}
        </div>
      </div>

      <div className="notification-summary">
        <div>
          <span>Total Notifications</span>
          <h2>{notifications.length}</h2>
        </div>
        <div>
          <span>Unread Notifications</span>
          <h2>{unreadCount}</h2>
        </div>
      </div>

      <div className="notification-toolbar">
        <h2>Recent Notifications</h2>

        <div>
          <button onClick={markAllRead} disabled={unreadCount === 0}>
            <CheckCheck size={16} /> Mark all read
          </button>

          <button
            className="notification-clear-btn"
            onClick={clearAll}
            disabled={notifications.length === 0}
          >
            <Trash2 size={16} /> Clear all
          </button>
        </div>
      </div>

      {notifications.length === 0 ? (
        <div className="notification-empty">
          <Inbox size={45} />
          <h3>No Notifications</h3>
          <p>You are all caught up!</p>
        </div>
      ) : (
        <div className="notification-list">
          {notifications.map((item) => (
            <div
              className={`notification-item ${
                item.read ? "notification-read" : "notification-unread"
              }`}
              key={item.id}
            >
              <div className="notification-item-icon">
                {getIcon(item.type)}
              </div>

              <div className="notification-item-content">
                <h3>{item.title}</h3>
                <p>{item.message}</p>
                <span>{formatDate(item.date)}</span>
              </div>

              <div className="notification-item-actions">
                {!item.read && (
                  <button
                    title="Mark as read"
                    onClick={() => markRead(item.id)}
                  >
                    <CheckCheck size={18} />
                  </button>
                )}

                <button
                  title="Delete notification"
                  onClick={() => deleteNotification(item.id)}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PatientNotifications;
