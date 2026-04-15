import { Link, useLocation } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./Sidebar.css";

function Sidebar({ closeSidebar }) {
  const location = useLocation(); // 🔥 detect current route

  const menu = [
    { name: "Dashboard Home", path: "/app", icon: "bi-house" },
    { name: "Customers Page", path: "/app/customers", icon: "bi-people" },
    { name: "Leads Page", path: "/app/leads", icon: "bi-flag" },
    { name: "Sales Page", path: "/app/sales", icon: "bi-bar-chart" },
    { name: "Tasks / To-Do Page", path: "/app/tasks", icon: "bi-check2-square" },
    { name: "Reports", path: "/app/reports", icon: "bi-pie-chart" },
    { name: "Notifications Page", path: "/app/notifications", icon: "bi-bell" },
    { name: "Settings Page", path: "/app/settings", icon: "bi-gear" },
  ];

  return (
    <div 
      style={{
        fontWeight: "400",
        width: "250px",
        background: "#1E3A5F",
        color: "#ffffff",
        height: "100%",
        padding: "20px",
        fontFamily: '"Segoe UI", Arial, sans-serif',
      }}
    >
      {/* Logo */}
      <h5 className="fw-bold d-flex align-items-center m-0 p-0">
        <img
          src="/crm-logo.png"
          alt="CRM Logo"
          style={{
            height: "100px",
            width: "150px",
            display: "block",
          }}
        />
      </h5>

      <hr />

      <nav className="d-flex flex-column gap-2">
        {menu.map((item, index) => {
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={index}
              to={item.path}
              className="d-flex align-items-center text-decoration-none"
              style={{
                padding: "10px 12px",
                borderRadius: "10px",
                color: "#ffffff",
                background: isActive
                  ? "#3B82F6"
                  : "transparent",
                transition: "0.3s",
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = "#2A4A6F";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = "transparent";
                }
              }}
              onClick={closeSidebar}
            >
              <i className={`bi ${item.icon} me-2`}></i>
              <span>{item.name}</span>
              
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export default Sidebar;