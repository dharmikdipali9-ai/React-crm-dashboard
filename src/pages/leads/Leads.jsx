import { useState, useEffect } from "react";
import { useNotifications } from "../notifications/NotificationContext";
import "bootstrap-icons/font/bootstrap-icons.css";

function Leads() {
  const { addNotification } = useNotifications();

  const [leads, setLeads] = useState(() => {
    const saved = localStorage.getItem("leads");
    return saved ? JSON.parse(saved) : [];
  });

  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [filterPlatform, setFilterPlatform] = useState("All");
  const [openId, setOpenId] = useState(null);

  const [newLead, setNewLead] = useState({
    name: "",
    email: "",
    phone: "",
    platform: "Website",
    status: "New",
  });

  useEffect(() => {
    localStorage.setItem("leads", JSON.stringify(leads));
  }, [leads]);

  const handleChange = (e) => {
    setNewLead({ ...newLead, [e.target.name]: e.target.value });
  };

  const handleAddLead = () => {
    if (!newLead.name || !newLead.email) return;
    const lead = { ...newLead, id: Date.now() };
    setLeads([lead, ...leads]);
    addNotification(`New lead: ${lead.name}`, "lead");
    setShowModal(false);
  };

  const convertToCustomer = (lead) => {
    const customers = JSON.parse(localStorage.getItem("customers")) || [];
    const newCustomer = {
      id: Date.now(),
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      status: "Active",
    };
    localStorage.setItem("customers", JSON.stringify([...customers, newCustomer]));
    const updatedLeads = leads.map((l) =>
      l.id === lead.id ? { ...l, status: "Converted" } : l
    );
    setLeads(updatedLeads);
  };

  const filteredLeads = leads.filter((l) => {
    const matchSearch =
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.email.toLowerCase().includes(search.toLowerCase());
    const matchPlatform = filterPlatform === "All" || l.platform === filterPlatform;
    return matchSearch && matchPlatform;
  });

  const total = leads.length;
  const newLeads = leads.filter((l) => l.status === "New").length;
  const converted = leads.filter((l) => l.status === "Converted").length;

  const getPlatformIcon = (platform) => {
    switch (platform) {
      case "Facebook": return "bi-facebook";
      case "Instagram": return "bi-instagram";
      case "WhatsApp": return "bi-whatsapp";
      case "LinkedIn": return "bi-linkedin";
      default: return "bi-globe";
    }
  };

  const toggleAccordion = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div style={pageStyle}>
      {/* KPI Cards */}
      <div className="row g-4 mb-4">
        <KpiCard title="Total Leads" value={total} icon="bi-bar-chart" color="linear-gradient(135deg, #3B82F6, #1D4ED8)" />
        <KpiCard title="New Leads" value={newLeads} icon="bi-person-plus" color="linear-gradient(135deg, #22C55E, #15803D)" />
        <KpiCard title="Converted" value={converted} icon="bi-check-circle" color="linear-gradient(135deg, #F59E0B, #EA580C)" />
      </div>

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <h4 className="fw-bold m-0">Leads</h4>
        <button style={primaryBtn} onClick={() => setShowModal(true)}>
          <i className="bi bi-plus-lg me-2"></i> Add Lead
        </button>
      </div>

      {/* Filters */}
      <div className="d-flex flex-column flex-md-row gap-3 mb-3">
        <input
          className="form-control"
          style={inputStyle}
          placeholder="Search leads..."
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="form-select"
          style={inputStyle}
          onChange={(e) => setFilterPlatform(e.target.value)}
        >
          <option value="All">All Platforms</option>
          <option>Website</option>
          <option>Facebook</option>
          <option>Instagram</option>
          <option>WhatsApp</option>
          <option>LinkedIn</option>
        </select>
      </div>

      {/* DESKTOP TABLE */}
      <div style={card} className="d-none d-md-block">
        <div className="table-responsive">
          <table className="table align-middle text-nowrap">
            <thead>
              <tr className="text-muted">
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Platform</th>
                <th>Status</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((l) => (
                <tr key={l.id}>
                  <td><strong>{l.name}</strong></td>
                  <td>{l.email}</td>
                  <td>{l.phone}</td>
                  <td>
                    <span style={platformBadge}>
                      <i className={`bi ${getPlatformIcon(l.platform)} me-1`}></i>
                      {l.platform}
                    </span>
                  </td>
                  <td>
                    <span style={getStatusStyle(l.status)}>{l.status}</span>
                  </td>
                  <td className="text-end">
                    {l.status !== "Converted" && (
                      <button style={convertBtn} onClick={() => convertToCustomer(l)}>
                        Convert
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {filteredLeads.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center text-muted py-4">No leads found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MOBILE ACCORDION */}
      <div className="d-md-none">
        {filteredLeads.length === 0 && (
          <div style={{ ...card, textAlign: "center", color: "#94A3B8", padding: "30px" }}>
            No leads found.
          </div>
        )}
        {filteredLeads.map((l) => {
          const isOpen = openId === l.id;
          return (
            <div key={l.id} style={accordionCard}>
              <div style={accordionHeader} onClick={() => toggleAccordion(l.id)}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", flex: 1, minWidth: 0 }}>
                  <div style={accordionIconStyle(isOpen)}>
                    <i className={`bi ${isOpen ? "bi-dash" : "bi-plus"}`} style={{ fontSize: "14px" }}></i>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: "14px", color: "#0F172A", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {l.name}
                    </div>
                    <div style={{ fontSize: "12px", color: "#64748B", marginTop: "2px" }}>
                      <i className={`bi ${getPlatformIcon(l.platform)} me-1`}></i>
                      {l.platform}
                    </div>
                  </div>
                </div>
                <span style={getStatusStyle(l.status)}>{l.status}</span>
              </div>

              {isOpen && (
                <div style={accordionBody}>
                  <div style={detailRow}>
                    <span style={detailLabel}>Email</span>
                    <span style={detailValue}>{l.email}</span>
                  </div>
                  <div style={detailRow}>
                    <span style={detailLabel}>Phone</span>
                    <span style={detailValue}>{l.phone || "—"}</span>
                  </div>
                  <div style={detailRow}>
                    <span style={detailLabel}>Platform</span>
                    <span style={platformBadge}>
                      <i className={`bi ${getPlatformIcon(l.platform)} me-1`}></i>
                      {l.platform}
                    </span>
                  </div>
                  <div style={{ ...detailRow, borderBottom: "none" }}>
                    <span style={detailLabel}>Status</span>
                    <span style={getStatusStyle(l.status)}>{l.status}</span>
                  </div>
                  {l.status !== "Converted" && (
                    <button
                      style={{ ...convertBtn, width: "100%", marginTop: "12px", padding: "9px" }}
                      onClick={() => convertToCustomer(l)}
                    >
                      <i className="bi bi-person-check me-2"></i>Convert to Customer
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* MODAL */}
      {showModal && (
        <div style={modalBackdrop}>
          <div style={modalBox}>
            <h5 className="mb-3 fw-semibold">Add New Lead</h5>
            <input name="name" placeholder="Name" style={{ ...inputStyle, maxWidth: "100%", marginBottom: "10px" }} onChange={handleChange} />
            <input name="email" placeholder="Email" style={{ ...inputStyle, maxWidth: "100%", marginBottom: "10px" }} onChange={handleChange} />
            <input name="phone" placeholder="Phone" style={{ ...inputStyle, maxWidth: "100%", marginBottom: "10px" }} onChange={handleChange} />
            <select name="platform" style={{ ...inputStyle, maxWidth: "100%", marginBottom: "10px" }} onChange={handleChange}>
              <option>Website</option>
              <option>Facebook</option>
              <option>Instagram</option>
              <option>WhatsApp</option>
              <option>LinkedIn</option>
            </select>
            <div className="d-flex flex-column flex-md-row justify-content-end gap-2 mt-3">
              <button style={secondaryBtn} onClick={() => setShowModal(false)}>Cancel</button>
              <button style={primaryBtn} onClick={handleAddLead}>Add Lead</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function KpiCard({ title, value, icon, color }) {
  return (
    <div className="col-12 col-sm-6 col-md-4">
      <div style={{ ...kpiCard, background: color, color: "#fff" }}>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <small style={{ opacity: 0.8 }}>{title}</small>
            <h3 className="fw-bold mb-0">{value}</h3>
          </div>
          <div style={iconBox}>
            <i className={`bi ${icon}`} style={{ fontSize: "20px" }}></i>
          </div>
        </div>
      </div>
    </div>
  );
}

const pageStyle = { background: "#F1F5F9", minHeight: "100vh", padding: "20px" };
const kpiCard = { padding: "20px", borderRadius: "16px", boxShadow: "0 6px 20px rgba(0,0,0,0.05)" };
const iconBox = { background: "rgba(255,255,255,0.2)", width: "45px", height: "45px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" };
const card = { background: "#fff", padding: "20px", borderRadius: "16px", boxShadow: "0 6px 20px rgba(0,0,0,0.05)" };
const inputStyle = { width: "100%", maxWidth: "250px", borderRadius: "10px", border: "1px solid #E2E8F0", padding: "8px" };
const primaryBtn = { background: "#3B82F6", color: "white", border: "none", borderRadius: "10px", padding: "8px 16px", cursor: "pointer" };
const secondaryBtn = { background: "#E5E7EB", border: "none", borderRadius: "10px", padding: "8px 16px", cursor: "pointer" };
const convertBtn = { background: "#22C55E", color: "white", border: "none", borderRadius: "8px", padding: "5px 12px", cursor: "pointer" };
const platformBadge = { background: "#E5E7EB", color: "#374151", padding: "5px 10px", borderRadius: "20px", fontSize: "12px" };
const getStatusStyle = (status) => ({ background: status === "New" ? "#DBEAFE" : "#DCFCE7", color: status === "New" ? "#1E3A8A" : "#166534", padding: "5px 10px", borderRadius: "20px", fontSize: "12px", whiteSpace: "nowrap" });
const modalBackdrop = { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 };
const modalBox = { background: "#fff", padding: "25px", borderRadius: "16px", width: "90%", maxWidth: "400px" };
const accordionCard = { background: "#fff", borderRadius: "14px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", marginBottom: "10px", overflow: "hidden" };
const accordionHeader = { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", cursor: "pointer", gap: "10px" };
const accordionIconStyle = (isOpen) => ({ width: "28px", height: "28px", borderRadius: "50%", background: isOpen ? "#3B82F6" : "#EFF6FF", color: isOpen ? "#fff" : "#3B82F6", border: `1px solid ${isOpen ? "#3B82F6" : "#BFDBFE"}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 });
const accordionBody = { padding: "0 16px 14px 16px", borderTop: "1px solid #F1F5F9", background: "#FAFBFF" };
const detailRow = { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", fontSize: "13px", borderBottom: "1px solid #F1F5F9" };
const detailLabel = { color: "#64748B", fontWeight: 500 };
const detailValue = { color: "#0F172A", fontWeight: 500, textAlign: "right", wordBreak: "break-all" };

export default Leads;