import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Customers() {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState(() => {
    const saved = localStorage.getItem("customers");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [openId, setOpenId] = useState(null);

  const [newCustomer, setNewCustomer] = useState({
    id: null,
    name: "",
    email: "",
    phone: "",
    status: "Active",
  });

  useEffect(() => {
    localStorage.setItem("customers", JSON.stringify(customers));
  }, [customers]);

  const filteredData = customers.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());

    const matchFilter = filter === "All" || c.status === filter;

    return matchSearch && matchFilter;
  });

  const handleChange = (e) => {
    setNewCustomer({
      ...newCustomer,
      [e.target.name]: e.target.value,
    });
  };

  const handleSaveCustomer = () => {
    if (!newCustomer.name || !newCustomer.email) return;

    if (isEdit) {
      const updated = customers.map((c) =>
        c.id === newCustomer.id ? newCustomer : c
      );
      setCustomers(updated);
    } else {
      const newEntry = {
        ...newCustomer,
        id: Date.now(),
      };
      setCustomers([...customers, newEntry]);
    }

    setShowModal(false);
    setIsEdit(false);
    setNewCustomer({
      id: null,
      name: "",
      email: "",
      phone: "",
      status: "Active",
    });
  };

  const handleEdit = (customer, e) => {
    e.stopPropagation();
    setNewCustomer(customer);
    setIsEdit(true);
    setShowModal(true);
  };

  const handleDelete = (id, e) => {
    e.stopPropagation();
    if (window.confirm("Delete this customer?")) {
      setCustomers(customers.filter((c) => c.id !== id));
    }
  };

  return (
    <div style={pageStyle}>
      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold">Customers</h4>

        <button
          className="btn"
          style={primaryBtn}
          onClick={() => setShowModal(true)}
        >
          + Add Customer
        </button>
      </div>

      {/* SEARCH + FILTER */}
      <div className="d-flex flex-column flex-md-row gap-3 mb-4">
        <input
          type="text"
          placeholder="🔍 Search customers..."
          className="form-control"
          style={inputStyle}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="form-select"
          style={inputStyle}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* TABLE (Desktop) */}
      <div style={cardStyle} className="d-none d-md-block">
        <div className="table-responsive">
          <table className="table align-middle text-nowrap">
            <thead>
              <tr>
                <th>Name</th>
                <th className="d-none d-md-table-cell">Email</th>
                <th className="d-none d-md-table-cell">Phone</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.map((c) => (
                <tr
                  key={c.id}
                  style={{
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    borderLeft: "4px solid transparent",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#3B82F6";
                    e.currentTarget.style.transform = "scale(1.01)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.borderLeft =
                      "4px solid transparent";
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                  onClick={() => navigate(`/app/customers/${c.id}`)}
                >
                  <td>
                    <strong>{c.name}</strong>
                  </td>
                  <td className="d-none d-md-table-cell">{c.email}</td>
                  <td className="d-none d-md-table-cell">{c.phone}</td>

                  <td>
                    <span style={getStatusStyle(c.status)}>
                      {c.status}
                    </span>
                  </td>

                  <td className="text-end">
                    <button
                      style={editBtn}
                      onClick={(e) => handleEdit(c, e)}
                    >
                      ✏️
                    </button>

                    <button
                      style={deleteBtn}
                      onClick={(e) => handleDelete(c.id, e)}
                    >
                      <i class="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}

              {filteredData.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-muted">
                    No customers found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MOBILE VIEW (Accordion) */}
<div className="d-md-none">
  {filteredData.map((c) => (
    <div key={c.id} style={mobileCard}>

      {/* HEADER */}
      <div
        style={mobileHeader}
        onClick={() => setOpenId(openId === c.id ? null : c.id)}
      >
        <strong>{c.name}</strong>

        <span style={{ fontSize: "20px" }}>
          {openId === c.id ? "−" : "+"}
        </span>
      </div>

      {/* CONTENT */}
      {openId === c.id && (
        <div style={mobileBody}>

          <p><strong>Email:</strong> {c.email}</p>
          <p><strong>Phone:</strong> {c.phone}</p>

          <p>
            <strong>Status:</strong>{" "}
            <span style={getStatusStyle(c.status)}>
              {c.status}
            </span>
          </p>

          <div className="d-flex justify-content-between mt-2">
            <button style={editBtn} onClick={(e) => handleEdit(c, e)}>✏️ Edit</button>
            <button style={deleteBtn} onClick={(e) => handleDelete(c.id, e)}>🗑 Delete</button>
          </div>

        </div>
      )}
    </div>
  ))}
</div>

      {/* MODAL */}
      {showModal && (
        <div style={modalBackdrop}>
          <div style={modalBox}>
            <h5 className="mb-3">
              {isEdit ? "Edit Customer" : "Add Customer"}
            </h5>

            <input
              name="name"
              placeholder="Name"
              style={inputStyle}
              value={newCustomer.name}
              onChange={handleChange}
            />
            <input
              name="email"
              placeholder="Email"
              style={inputStyle}
              value={newCustomer.email}
              onChange={handleChange}
            />
            <input
              name="phone"
              placeholder="Phone"
              style={inputStyle}
              value={newCustomer.phone}
              onChange={handleChange}
            />

            <select
              name="status"
              style={inputStyle}
              value={newCustomer.status}
              onChange={handleChange}
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>

            <div className="d-flex justify-content-end gap-2 mt-3">
              <button
                style={secondaryBtn}
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button style={primaryBtn} onClick={handleSaveCustomer}>
                {isEdit ? "Update" : "Add"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* 🎨 STYLES */

const pageStyle = {
  background: "#F1F5F9",
  minHeight: "100vh",
  padding: "20px",
};

const cardStyle = {
  background: "#fff",
  padding: "20px",
  borderRadius: "16px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.05)",
};

const inputStyle = {
  width: "100%",
  maxWidth: "300px",
  borderRadius: "10px",
  border: "1px solid #E2E8F0",
  padding: "8px",
  marginBottom: "10px",
};

const primaryBtn = {
  background: "#3B82F6",
  color: "white",
  borderRadius: "10px",
  padding: "8px 16px",
  border: "none",
};

const secondaryBtn = {
  background: "#E5E7EB",
  borderRadius: "10px",
  padding: "8px 16px",
  border: "none",
};

const editBtn = {
  background: "#FACC15",
  border: "none",
  borderRadius: "8px",
  padding: "5px 10px",
  marginRight: "5px",
};

const deleteBtn = {
  background: "#EF4444",
  color: "white",
  border: "none",
  borderRadius: "8px",
  padding: "5px 10px",
};

const getStatusStyle = (status) => ({
  background: status === "Active" ? "#DCFCE7" : "#E5E7EB",
  color: status === "Active" ? "#166534" : "#374151",
  padding: "5px 10px",
  borderRadius: "20px",
  fontSize: "12px",
});

/* MODAL */
const modalBackdrop = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.4)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modalBox = {
  background: "#fff",
  padding: "25px",
  borderRadius: "16px",
  width: "90%",
  maxWidth: "400px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
};


const mobileCard = {
  background: "#fff",
  borderRadius: "12px",
  padding: "12px",
  marginBottom: "10px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
};

const mobileHeader = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  cursor: "pointer",
};

const mobileBody = {
  marginTop: "10px",
  fontSize: "14px",
};
export default Customers;