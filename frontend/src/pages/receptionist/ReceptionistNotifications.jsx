
import React, { useState } from "react";
import {
  Bell,
  CalendarDays,
  UserRound,
  CreditCard,
  CheckCheck,
  Trash2,
  Clock,
  Check,
} from "lucide-react";
import ReceptionistSidebar from "./ReceptionistSidebar";
import ReceptionistNavbar from "./ReceptionistNavbar";
import "./ReceptionistNotifications.css";

const initialNotifications = [
  {
    id: 1,
    title: "New Appointment Booked",
    message: "A new patient appointment has been scheduled.",
    time: "10 minutes ago",
    type: "appointment",
    read: false,
  },
  {
    id: 2,
    title: "New Patient Registered",
    message: "A new patient has registered in the hospital system.",
    time: "30 minutes ago",
    type: "patient",
    read: false,
  },
  {
    id: 3,
    title: "Payment Received",
    message: "A patient payment has been successfully recorded.",
    time: "1 hour ago",
    type: "billing",
    read: true,
  },
  {
    id: 4,
    title: "Appointment Reminder",
    message: "Please verify today's upcoming appointments.",
    time: "2 hours ago",
    type: "appointment",
    read: true,
  },
];

const ReceptionistNotifications = () => {
  const [notifications, setNotifications] = useState(
    initialNotifications
  );
  const [filter, setFilter] = useState("all");

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const filteredNotifications = notifications.filter((notification) => {
    if (filter === "unread") return !notification.read;
    if (filter === "read") return notification.read;
    return true;
  });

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
    setNotifications((previous) =>
      previous.filter((notification) => notification.id !== id)
    );
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case "appointment":
        return <CalendarDays size={20} />;
      case "patient":
        return <UserRound size={20} />;
      case "billing":
        return <CreditCard size={20} />;
      default:
        return <Bell size={20} />;
    }
  };

  return (
    <div className="receptionist-layout">
      <ReceptionistSidebar />

      <div className="receptionist-main">
        <ReceptionistNavbar />

        <main className="receptionist-notifications-page">
          <div className="notifications-heading">
            <div>
              <h1>Notifications</h1>
              <p>Stay updated with hospital activities</p>
            </div>

            <button
              className="mark-all-read-btn"
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
            >
              <CheckCheck size={18} />
              Mark All as Read
            </button>
          </div>

          <div className="notification-overview">
            <div className="notification-overview-icon">
              <Bell size={25} />
            </div>
            <div>
              <span>Unread Notifications</span>
              <h2>{unreadCount}</h2>
            </div>
          </div>

          <section className="notifications-card">
            <div className="notifications-toolbar">
              <h3>Recent Notifications</h3>

              <div className="notification-tabs">
                <button
                  className={filter === "all" ? "active" : ""}
                  onClick={() => setFilter("all")}
                >
                  All
                </button>

                <button
                  className={filter === "unread" ? "active" : ""}
                  onClick={() => setFilter("unread")}
                >
                  Unread
                </button>

                <button
                  className={filter === "read" ? "active" : ""}
                  onClick={() => setFilter("read")}
                >
                  Read
                </button>
              </div>
            </div>

            {filteredNotifications.length === 0 ? (
              <div className="notifications-empty">
                <Bell size={40} />
                <h3>No notifications found</h3>
                <p>There are no notifications in this category.</p>
              </div>
            ) : (
              <div className="notifications-list">
                {filteredNotifications.map((notification) => (
                  <div
                    className={`notification-item ${
                      !notification.read ? "unread" : ""
                    }`}
                    key={notification.id}
                  >
                    <div
                      className={`notification-icon ${notification.type}`}
                    >
                      {getNotificationIcon(notification.type)}
                    </div>

                    <div className="notification-details">
                      <div className="notification-title-row">
                        <h4>{notification.title}</h4>

                        {!notification.read && (
                          <span className="unread-dot" />
                        )}
                      </div>

                      <p>{notification.message}</p>

                      <span className="notification-time">
                        <Clock size={13} />
                        {notification.time}
                      </span>
                    </div>

                    <div className="notification-actions">
                      {!notification.read && (
                        <button
                          title="Mark as read"
                          onClick={() => markAsRead(notification.id)}
                        >
                          <Check size={17} />
                        </button>
                      )}

                      <button
                        title="Delete notification"
                        onClick={() =>
                          deleteNotification(notification.id)
                        }
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
};

export default ReceptionistNotifications;
