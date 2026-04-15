import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { useState } from "react";

export default function Sales() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [openId, setOpenId] = useState(null);

  const data = [
    { id: 1023, customer: "Amit Sharma",  product: "Website Development",    status: "Completed", amount: 25000, date: "04/25/2026" },
    { id: 1022, customer: "Priya Verma",  product: "Mobile App Development", status: "Pending",   amount: 45000, date: "04/23/2026" },
    { id: 1018, customer: "Rahul Patel",  product: "UI/UX Design Service",   status: "Completed", amount: 18000, date: "04/19/2026" },
    { id: 1015, customer: "Sneha Iyer",   product: "Cloud Deployment (AWS)", status: "Refunded",  amount: 30000, date: "04/18/2026" },
    { id: 1012, customer: "Vikram Singh", product: "SEO Optimization",       status: "Completed", amount: 12000, date: "04/15/2026" },
    { id: 1010, customer: "Anjali Gupta", product: "E-commerce Development", status: "Completed", amount: 55000, date: "04/12/2026" },
    { id: 1008, customer: "Karan Mehta",  product: "CRM System Development", status: "Pending",   amount: 60000, date: "04/10/2026" },
  ];

  const filtered = data.filter((d) => {
    const matchName = d.customer.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All Status" || d.status === statusFilter;
    return matchName && matchStatus;
  });

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <div style={pageStyle}>

      {/* KPI CARDS */}
      <div className="row g-4 mb-4">
        <KpiCard title="Total Sales"  value="₹3,25,000"   icon="bi-currency-rupee"  gradient="linear-gradient(135deg, #3B82F6, #1D4ED8)" />
        <KpiCard title="Total Orders" value="120"          icon="bi-cart"            gradient="linear-gradient(135deg, #22C55E, #15803D)" />
        <KpiCard title="Top Service"  value="Development"  icon="bi-box-seam"        gradient="linear-gradient(135deg, #6366F1, #4F46E5)" />
        <KpiCard title="This Month"   value="April 2026"   icon="bi-calendar-event"  gradient="linear-gradient(135deg, #F59E0B, #EA580C)" />
      </div>

      {/* FILTER */}
      <div style={card} className="mb-4">
        <div className="d-flex flex-column flex-md-row gap-3">
          <input
            className="form-control"
            style={inputStyle}
            placeholder="Search customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="form-select"
            style={inputStyle}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option>All Status</option>
            <option>Completed</option>
            <option>Pending</option>
            <option>Refunded</option>
          </select>
          <input type="month" className="form-control" style={inputStyle} />
          <button style={primaryBtn}>Filter</button>
        </div>
      </div>

      {/* SALES RECORDS */}
      <div style={card}>
        <h5 className="fw-semibold mb-3">Sales Records</h5>

        {/* DESKTOP: normal table */}
        <div className="d-none d-md-block">
          <div className="table-responsive">
            <table className="table align-middle text-nowrap">
              <thead style={{ background: "#F8FAFC" }}>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Service</th>
                  <th>Status</th>
                  <th>Amount</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr
                    key={item.id}
                    style={{ cursor: "pointer", transition: "0.2s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#F1F5F9")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <td style={{ color: "#3B82F6", fontWeight: "600" }}>#{item.id}</td>
                    <td>{item.customer}</td>
                    <td>{item.product}</td>
                    <td><span style={getStatusStyle(item.status)}>{item.status}</span></td>
                    <td className="fw-bold">₹{item.amount.toLocaleString()}</td>
                    <td>{item.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* MOBILE: accordion list */}
        <div className="d-md-none">
          {filtered.length === 0 && (
            <p style={{ color: "#94A3B8", textAlign: "center", padding: "20px 0" }}>
              No records found.
            </p>
          )}
          {filtered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} style={accordionRow}>

                <div style={accordionHeader} onClick={() => toggle(item.id)}>
                  <button style={isOpen ? toggleBtnOpen : toggleBtnDefault} aria-label={isOpen ? "Collapse" : "Expand"}>
                    {isOpen ? "−" : "+"}
                  </button>
                  <span style={{ color: "#3B82F6", fontWeight: 600, fontSize: 13, flexShrink: 0 }}>
                    #{item.id}
                  </span>
                  <span style={{ flex: 1, fontWeight: 500, fontSize: 14, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {item.customer}
                  </span>
                  <span style={{ ...getStatusStyle(item.status), flexShrink: 0 }}>
                    {item.status}
                  </span>
                  <span style={{ fontWeight: 600, fontSize: 13, flexShrink: 0 }}>
                    ₹{item.amount.toLocaleString()}
                  </span>
                </div>

                {isOpen && (
                  <div style={detailPanel}>
                    <div style={detailGrid}>
                      <div style={{ ...detailItem, gridColumn: "1 / -1" }}>
                        <div style={detailLabel}>Service</div>
                        <div style={detailValue}>{item.product}</div>
                      </div>
                      <div style={detailItem}>
                        <div style={detailLabel}>Order ID</div>
                        <div style={{ ...detailValue, color: "#3B82F6" }}>#{item.id}</div>
                      </div>
                      <div style={detailItem}>
                        <div style={detailLabel}>Date</div>
                        <div style={detailValue}>{item.date}</div>
                      </div>
                      <div style={detailItem}>
                        <div style={detailLabel}>Amount</div>
                        <div style={{ ...detailValue, color: "#3B82F6" }}>₹{item.amount.toLocaleString()}</div>
                      </div>
                      <div style={detailItem}>
                        <div style={detailLabel}>Status</div>
                        <div style={detailValue}>
                          <span style={getStatusStyle(item.status)}>{item.status}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            );
          })}
        </div>
      </div>

      {/* BOTTOM SUMMARY */}
      <div className="row mt-4 g-4">
        <div className="col-12 col-md-6">
          <div style={card}>
            <h6 className="text-muted">Top Selling Service</h6>
            <h5 className="fw-bold">Website Development — 45 Orders</h5>
          </div>
        </div>
        <div className="col-12 col-md-6">
          <div style={card}>
            <h6 className="text-muted">Revenue This Month</h6>
            <h4 className="fw-bold">₹87,500</h4>
          </div>
        </div>
      </div>

    </div>
  );
}

function KpiCard({ title, value, icon, gradient }) {
  return (
    <div className="col-12 col-sm-6 col-md-3">
      <div
        style={{ background: gradient, color: "white", padding: "20px", borderRadius: "16px", boxShadow: "0 10px 25px rgba(0,0,0,0.1)", transition: "0.3s", cursor: "pointer" }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
      >
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <small style={{ opacity: 0.85 }}>{title}</small>
            <h4 className="fw-bold mb-0">{value}</h4>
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
const card = { background: "#fff", padding: "20px", borderRadius: "16px", boxShadow: "0 6px 20px rgba(0,0,0,0.05)" };
const inputStyle = { width: "100%", maxWidth: "220px", borderRadius: "10px", border: "1px solid #E2E8F0" };
const primaryBtn = { background: "#3B82F6", color: "white", border: "none", padding: "8px 16px", borderRadius: "10px" };
const iconBox = { background: "rgba(255,255,255,0.2)", width: "45px", height: "45px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" };

const accordionRow = { border: "1px solid #E2E8F0", borderRadius: "12px", marginBottom: "8px", overflow: "hidden" };
const accordionHeader = { display: "flex", alignItems: "center", gap: "10px", padding: "12px 14px", cursor: "pointer", background: "#fff", userSelect: "none" };
const toggleBtnBase = { width: "26px", height: "26px", borderRadius: "8px", border: "none", fontSize: "20px", fontWeight: "400", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, lineHeight: 1, cursor: "pointer" };
const toggleBtnDefault = { ...toggleBtnBase, background: "#EFF6FF", color: "#3B82F6" };
const toggleBtnOpen = { ...toggleBtnBase, background: "#DBEAFE", color: "#1D4ED8" };
const detailPanel = { borderTop: "1px solid #F1F5F9", padding: "12px 14px 14px", background: "#FAFAFA" };
const detailGrid = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" };
const detailItem = { background: "#fff", border: "1px solid #E2E8F0", borderRadius: "10px", padding: "10px 12px" };
const detailLabel = { fontSize: "11px", color: "#94A3B8", marginBottom: "3px" };
const detailValue = { fontSize: "13px", fontWeight: "500", color: "#1E293B" };

const getStatusStyle = (status) => ({
  background: status === "Completed" ? "#DCFCE7" : status === "Pending" ? "#FEF3C7" : "#FEE2E2",
  color: status === "Completed" ? "#166534" : status === "Pending" ? "#92400E" : "#991B1B",
  padding: "4px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "500",
});