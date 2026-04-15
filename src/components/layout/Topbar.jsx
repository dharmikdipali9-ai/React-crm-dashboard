import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom"; // ✅ ADDED
import { useNotifications } from "../../pages/notifications/NotificationContext";
import "./Topbar.css";
import GlobalSearch from "./GlobalSearch";

function Topbar({ toggleSidebar }) {
  const user = JSON.parse(localStorage.getItem("crm_user"));
  const { notifications, markAsRead, getTimeAgo } = useNotifications();

  const location = useLocation(); // ✅ ADDED

  const [showDropdown, setShowDropdown] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const unread = notifications.filter((n) => !n.read).length;

  // 🌙 DARK MODE
  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // 🔔 AUTO CLEAR WHEN OPEN NOTIFICATIONS PAGE ✅
  useEffect(() => {
    if (location.pathname === "/app/notifications") {
      notifications.forEach((n) => {
        if (!n.read) {
          markAsRead(n.id);
        }
      });
    }
  }, [location.pathname, notifications]);

  // 🔔 CLOSE DROPDOWNS
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".notification-wrapper")) {
        setShowDropdown(false);
      }
      if (!e.target.closest(".profile-wrapper")) {
        setShowProfile(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div
      className="topbar d-flex justify-content-between align-items-center px-3 py-3"
      style={{
        background: "#ffffff",
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      {/* 🔥 LEFT SIDE */}
      <div className="d-flex align-items-center flex-grow-1">

        {/* 🍔 Hamburger */}
        <button
          className="btn d-md-none me-2"
          onClick={toggleSidebar}
        >
          <i className="bi bi-list fs-3"></i>
        </button>

        {/* 🔍 Search */}
        <div className="d-none d-md-block">
          <GlobalSearch />
        </div>
      </div>

      {/* 🔥 RIGHT SIDE */}
      <div className="d-flex align-items-center ms-auto gap-3">

        {/* 🔔 Notification */}
        <div className="position-relative notification-wrapper">
          <div
            style={{ cursor: "pointer" }}
            onClick={() => {
              setShowDropdown(!showDropdown);
              notifications.forEach((n) => {
                if (!n.read) markAsRead(n.id);
              });
            }}
          >
            <i className="bi bi-bell fs-4"></i>

            {unread > 0 && (
              <span
                className="badge bg-danger position-absolute"
                style={{ top: "-5px", right: "-8px", fontSize: "10px" }}
              >
                {unread}
              </span>
            )}
          </div>

          {showDropdown && (
            <div className="notification-dropdown shadow">
              <strong>Notifications</strong>

              {notifications.length === 0 && (
                <p className="text-muted small">No notifications</p>
              )}

              {notifications.slice(0, 5).map((n) => (
                <div
                  key={n.id}
                  className={`dropdown-item-notif ${!n.read ? "unread" : ""}`}
                >
                  <div>{n.text}</div>
                  <small className="text-muted">
                    ⏰ {getTimeAgo(n.createdAt)}
                  </small>
                </div>
              ))}

              <div
                className="text-center mt-2 view-all"
                onClick={() =>
                  (window.location.href = "/app/notifications")
                }
              >
                View all
              </div>
            </div>
          )}
        </div>

        {/* 👤 Profile */}
        <div className="position-relative profile-wrapper d-flex align-items-center gap-2">

          <div className="d-none d-md-flex flex-column">
            <small className="text-muted">Welcome,</small>
            <strong>{user?.name}</strong>
          </div>

          <input
            type="file"
            accept="image/*"
            id="profileUpload"
            style={{ display: "none" }}
            onChange={(e) => {
              const file = e.target.files[0];
              if (!file) return;

              const imageUrl = URL.createObjectURL(file);
              const updatedUser = { ...user, profileImage: imageUrl };

              localStorage.setItem("crm_user", JSON.stringify(updatedUser));
              window.location.reload();
            }}
          />

          <img
            src={user?.profileImage || "/default-avatar.png"}
            className="rounded-circle"
            style={{
              width: "40px",
              height: "40px",
              objectFit: "cover",
              cursor: "pointer",
            }}
            onClick={() => setShowProfile(!showProfile)}
            onDoubleClick={() =>
              document.getElementById("profileUpload").click()
            }
          />

          {showProfile && (
            <div className="profile-dropdown shadow">
              <div className="text-center mb-2">
                <img
                  src={user?.profileImage || "/default-avatar.png"}
                  className="rounded-circle mb-2"
                  style={{ width: "60px", height: "60px" }}
                />
                <div className="fw-bold">{user?.name}</div>
              </div>

              <div
                className="dropdown-item"
                onClick={() =>
                  (window.location.href = "/app/edit-profile")
                }
              >
                ✏️ Edit Profile
              </div>

              <div
                className="dropdown-item text-danger cursor-pointer"
                onClick={() => {
                  localStorage.removeItem("isLoggedIn");
                  window.location.href = "/";
                }}
              >
                🚪 Logout
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Topbar;