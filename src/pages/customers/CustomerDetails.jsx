import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

function CustomerDetails() {
  const { id } = useParams();

  const [customer, setCustomer] = useState(null);
  const [notes, setNotes] = useState("");
  const [allNotes, setAllNotes] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("customers")) || [];
    const found = data.find((c) => c.id === Number(id));
    setCustomer(found);
  }, [id]);

  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem(`notes_${id}`)) || [];
    setAllNotes(savedNotes);
  }, [id]);

  const addNote = () => {
    if (!notes) return;

    const updated = [...allNotes, notes];
    setAllNotes(updated);
    localStorage.setItem(`notes_${id}`, JSON.stringify(updated));
    setNotes("");
  };

  if (!customer) return <h4>Customer not found</h4>;

  return (
    <div style={pageStyle}>

      {/* 🔥 HEADER */}
      <div style={headerCard}>
        <div className="d-flex align-items-center gap-3">
          
          <div style={avatar}>
            {customer.name[0].toUpperCase()}
          </div>

          <div>
            <h4 className="mb-0 fw-bold">{customer.name}</h4>
            <small className="text-muted">{customer.email}</small>
          </div>
        </div>

        <span style={getStatusStyle(customer.status)}>
          {customer.status}
        </span>
      </div>

      <div className="row g-4">

        {/* LEFT */}
        <div className="col-lg-4">

          {/* CONTACT */}
          <div style={card}>
            <h6 className="mb-3 text-muted">Contact Information</h6>

            <p className="mb-3">
              <strong>Email</strong><br />
              <span className="text-muted">{customer.email}</span>
            </p>

            <p>
              <strong>Phone</strong><br />
              <span className="text-muted">{customer.phone || "N/A"}</span>
            </p>
          </div>

          {/* NOTES */}
          <div style={card} className="mt-4">
            <h6 className="mb-3 text-muted">Notes</h6>

            <textarea
              className="form-control mb-2"
              placeholder="Write a note..."
              style={input}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />

            <button style={primaryBtn} onClick={addNote}>
              + Add Note
            </button>

            <div style={{ maxHeight: "200px", overflowY: "auto", marginTop: "10px" }}>
              {allNotes.length === 0 ? (
                <p className="text-muted small">No notes yet</p>
              ) : (
                allNotes.map((n, i) => (
                  <div key={i} style={noteBox}>
                    {n}
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

        {/* RIGHT */}
        <div className="col-lg-8">

          <div style={card}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="mb-0 text-muted">Purchase History</h6>

              <span style={badgeLight}>
                2 Records
              </span>
            </div>

            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr className="text-muted">
                    <th>Product</th>
                    <th>Amount</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>
                  <tr className="crm-row">
                    <td>CRM Subscription</td>
                    <td style={{ color: "#22C55E", fontWeight: "600" }}>₹2000</td>
                    <td className="text-muted">10 Jan 2025</td>
                  </tr>

                  <tr className="crm-row">
                    <td>Marketing Tool</td>
                    <td style={{ color: "#22C55E", fontWeight: "600" }}>₹1500</td>
                    <td className="text-muted">15 Feb 2025</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

/* 🎨 STYLES */

const pageStyle = {
  background: "#F1F5F9",
  minHeight: "100vh",
  padding: "20px",
};

const card = {
  background: "#fff",
  padding: "20px",
  borderRadius: "16px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.05)",
};

const headerCard = {
  ...card,
  marginBottom: "20px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const avatar = {
  width: "55px",
  height: "55px",
  borderRadius: "50%",
  background: "#3B82F6",
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: "600",
  fontSize: "20px",
};

const input = {
  borderRadius: "10px",
  border: "1px solid #E2E8F0",
};

const primaryBtn = {
  background: "#3B82F6",
  color: "white",
  border: "none",
  borderRadius: "10px",
  padding: "6px 12px",
};

const noteBox = {
  background: "#F8FAFC",
  padding: "8px",
  borderRadius: "8px",
  marginBottom: "6px",
  fontSize: "13px",
};

const badgeLight = {
  background: "#E5E7EB",
  padding: "5px 10px",
  borderRadius: "20px",
  fontSize: "12px",
};

const getStatusStyle = (status) => ({
  background: status === "Active" ? "#DCFCE7" : "#E5E7EB",
  color: status === "Active" ? "#166534" : "#374151",
  padding: "6px 12px",
  borderRadius: "20px",
  fontSize: "13px",
  fontWeight: "500",
});

export default CustomerDetails;