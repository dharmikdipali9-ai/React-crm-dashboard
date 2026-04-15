function Footer() {
  return (
    <footer
      className="px-4 py-3 mt-auto"
      style={{
        background: "#ffffff",
        borderTop: "1px solid #e5e7eb",
      }}
    >
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">

        {/* LEFT */}
        <div style={{ fontSize: "14px", color: "#6b7280" }}>
          © 2026{" "}
          <span style={{ color: "#1E1E2F", fontWeight: "600" }}>
            Customer Relationship Management
          </span>{" "}
          — All rights reserved.
        </div>

        {/* RIGHT */}
        <div style={{ fontSize: "14px", color: "#6b7280" }}>
          Designed & Developed by{" "}
          
            <a href="https://kavyainfoweb.com/" target="blank"><span
            style={{
              color: "blue",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >Kavya Infoweb Pvt. Ltd</span></a>
          
        </div>

      </div>

      {/* SUBTEXT */}
      <div
        className="text-center mt-2"
        style={{
          fontSize: "12px",
          color: "#9ca3af",
        }}
      >
    
      </div>
    </footer>
  );
}

export default Footer;