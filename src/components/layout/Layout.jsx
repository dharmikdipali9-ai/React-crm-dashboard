import { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import "./Layout.css";


function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="d-flex layout-container">

      {/* ✅ Desktop Sidebar ONLY */}
      <div className="d-none d-md-block sidebar">
        <Sidebar />
      </div>

      {/* ✅ Mobile Sidebar (overlay) */}
      {isSidebarOpen && (
        <>
          <div
            className="mobile-overlay"
            onClick={() => setIsSidebarOpen(false)}
          ></div>

          <div className="mobile-sidebar">
            <Sidebar closeSidebar={() => setIsSidebarOpen(false)} />
          </div>
        </>
      )}

      {/* ✅ Main Content */}
      <div className="flex-grow-1 d-flex flex-column main-content">

        <Topbar toggleSidebar={() => setIsSidebarOpen(true)} />

        <div className="content-scroll p-4">
          <Outlet />
        </div>

        <Footer />
      </div>
    </div>
  );
}

export default Layout;