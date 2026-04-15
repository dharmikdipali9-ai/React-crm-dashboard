import { createContext, useContext, useState, useEffect } from "react";

const NotificationContext = createContext();

export function NotificationProvider({ children }) {

  // ✅ Load from localStorage
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem("notifications");
    return saved ? JSON.parse(saved) : [];
  });

  // ✅ Save to localStorage
  useEffect(() => {
    localStorage.setItem("notifications", JSON.stringify(notifications));
  }, [notifications]);

  // ⏱ TIME AGO
  function getTimeAgo(timestamp) {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);

    if (seconds < 60) return "Just now";
    if (seconds < 3600) return Math.floor(seconds / 60) + " min ago";
    if (seconds < 86400) return Math.floor(seconds / 3600) + " hr ago";

    return Math.floor(seconds / 86400) + " days ago";
  }

  // 🎯 PLATFORM ICONS
  const getPlatformIcon = (platform) => {
    switch (platform) {
      case "Facebook": return "📘";
      case "Instagram": return "📸";
      case "WhatsApp": return "💬";
      case "LinkedIn": return "💼";
      case "Website": return "🌐";
      default: return "📌";
    }
  };

  // 🔔 ADD NOTIFICATION (UPDATED)
  const addNotification = (text, type, platform = null) => {

    let finalText = text;

    // ✅ Add platform info automatically
    if (platform) {
      const icon = getPlatformIcon(platform);
      finalText = `${icon} ${text}`;
    }

    const newNotification = {
      id: Date.now(),
      text: finalText,
      type,
      platform,
      read: false,
      createdAt: Date.now(),
    };

    setNotifications((prev) => [newNotification, ...prev]);
  };

  // ✅ MARK SINGLE
  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, read: true } : n
      )
    );
  };

  // ✅ MARK ALL
  const markAllRead = () => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, read: true }))
    );
  };

  // 🧹 CLEAR ALL
  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        addNotification,
        markAsRead,
        markAllRead,
        clearAll,
        getTimeAgo // ✅ expose this
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export const useNotifications = () => useContext(NotificationContext);