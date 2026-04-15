import { useState, useEffect } from "react";
import { useNotifications } from "../notifications/NotificationContext";

// ⏳ TIME FUNCTION
function getTimeAgo(timestamp) {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);

  if (seconds < 60) return "Just now";
  if (seconds < 3600) return Math.floor(seconds / 60) + " min ago";
  if (seconds < 86400) return Math.floor(seconds / 3600) + " hr ago";

  return Math.floor(seconds / 86400) + " days ago";
}

export default function Notifications() {
  const {
    notifications,
    markAsRead,
    markAllRead,
    clearAll
  } = useNotifications();

  const unreadCount = notifications.filter((n) => !n.read).length;

  // ⏳ AUTO REFRESH TIME
  const [, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTick(t => t + 1);
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  // 🎨 TYPE COLORS
  const getTypeStyle = (type) => {
    if (type === "lead") {
      return {
        bg: "linear-gradient(135deg,#4f46e5,#6366f1)",
        icon: "📊"
      };
    }
    if (type === "task") {
      return {
        bg: "linear-gradient(135deg,#f59e0b,#fbbf24)",
        icon: "📝"
      };
    }
    return {
      bg: "linear-gradient(135deg,#10b981,#34d399)",
      icon: "👤"
    };
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f5f7fb" }}>

      <div className="p-4">

        {/* 🔥 HEADER */}
        <div
          className="d-flex justify-content-between align-items-center mb-4 p-4 rounded-4 shadow-sm"
          style={{
            background: "#1E3A8A",
            color: "#fff"
          }}
        >
          <div>
            <h3 className="fw-bold mb-1">🔔 Notifications</h3>
            <small className="text-light">
              Manage all system activities
            </small>
          </div>

          <div className="text-end">
            <div
              style={{
                background: "#ffffff20",
                padding: "8px 16px",
                borderRadius: "10px",
                fontWeight: "600"
              }}
            >
              {unreadCount} Unread
            </div>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="d-flex gap-2 mb-4">
          <button
            onClick={markAllRead}
            style={outlineBtn}
          >
            ✔ Mark All Read
          </button>

          <button
            onClick={clearAll}
            style={dangerBtn}
          >
            <i class="bi bi-trash"></i> Clear All
          </button>
        </div>

        {/* 🔔 NOTIFICATIONS LIST */}
        {notifications.length === 0 ? (
          <div className="text-center text-muted mt-5">
            <h5>No notifications yet</h5>
          </div>
        ) : (
          notifications.map((n) => {
            const style = getTypeStyle(n.type);

            return (
              <div
                key={n.id}
                className="mb-3 p-3 rounded-4 shadow-sm d-flex justify-content-between align-items-center"
                style={{
                  background: "#fff",
                  borderLeft: `6px solid ${style.bg}`,
                  transition: "0.3s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#f0f4ff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#fff";
                }}
              >
                {/* LEFT */}
                <div className="d-flex align-items-center gap-3">

                  {/* ICON */}
                  <div
                    style={{
                      background: style.bg,
                      color: "#fff",
                      width: "45px",
                      height: "45px",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "18px"
                    }}
                  >
                    {style.icon}
                  </div>

                  {/* TEXT */}
                  <div>
                    <div className={!n.read ? "fw-bold" : ""}>
                      {n.text}
                    </div>

                    <small className="text-muted">
                      ⏰ {getTimeAgo(n.createdAt)}
                    </small>
                  </div>
                </div>

                {/* RIGHT */}
                {!n.read && (
                  <button
                    onClick={() => markAsRead(n.id)}
                    style={primaryBtn}
                  >
                    Mark Read
                  </button>
                )}
              </div>
            );
          })
        )}

      </div>
    </div>
  );
}

// 🎨 BUTTONS
const primaryBtn = {
  background: "#1E1E2F",
  color: "#fff",
  border: "none",
  padding: "6px 14px",
  borderRadius: "8px",
  fontSize: "13px",
};

const outlineBtn = {
  background: "transparent",
  border: "1px solid #1E1E2F",
  color: "#1E1E2F",
  padding: "6px 14px",
  borderRadius: "8px",
};

const dangerBtn = {
  background: "#dc3545",
  color: "#fff",
  border: "none",
  padding: "6px 14px",
  borderRadius: "8px",
};