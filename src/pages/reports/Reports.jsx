import { useState } from "react";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

export default function Reports() {
  const [month, setMonth] = useState("All");
  const [year, setYear] = useState("2026");

  const allSales = [1200, 1900, 1500, 2200, 1800, 2500];
  const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

  const filteredSales =
    month === "All" ? allSales : [allSales[labels.indexOf(month)]];

  const filteredLabels =
    month === "All" ? labels : [month];

  const totalSales = filteredSales.reduce((a, b) => a + b, 0);

  const growth =
    ((filteredSales[filteredSales.length - 1] - filteredSales[0]) /
      filteredSales[0]) *
    100;

  // 📄 EXPORT CSV
  const exportCSV = () => {
    let csv = "Month,Sales\n";
    filteredLabels.forEach((label, i) => {
      csv += `${label},${filteredSales[i]}\n`;
    });

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "report.csv";
    a.click();
  };

  const img = new Image();
img.src = "/crm-logo.png";

img.onload = () => {
  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;

  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, 0);

  const base64 = canvas.toDataURL("image/png");

  // use this base64 in PDF
};

// 📄 EXPORT PDF (UPDATED 🔥)
const exportPDF = () => {
  const doc = new jsPDF();
  const img = new Image();
  img.src = "/crm-logo.png";

  img.onload = () => {
    // 🖼 LOGO (LEFT SIDE)

    doc.addImage(img, "PNG", 14, 10, 30, 30);



    // 📄 TITLE (RIGHT SIDE)

    doc.setFontSize(18);

    doc.setTextColor(30, 58, 138);

    doc.text("Sales Report", 50, 20);



    doc.setFontSize(11);

    doc.setTextColor(0, 0, 0);

    doc.text(`Year: ${year}`, 50, 28);

    doc.text(`Month: ${month}`, 50, 34);



    // 📊 TABLE - Changed ₹ to Rs.
    autoTable(doc, {
      startY: 50,
      head: [["Month", "Sales"]],
      body: filteredLabels.map((m, i) => [m, `Rs. ${filteredSales[i]}`]), // Changed here
    });

    // 📈 SUMMARY - Changed ₹ to Rs.
    doc.text(`Total Sales: Rs. ${totalSales}`, 14, doc.lastAutoTable.finalY + 10); // Changed here
    doc.text(`Growth: ${growth.toFixed(1)}%`, 14, doc.lastAutoTable.finalY + 18);

    doc.save("CRM_Report.pdf");
  };
};

  const salesData = {
    labels: filteredLabels,
    datasets: [
      {
        label: "Sales",
        data: filteredSales,
        backgroundColor: "#1E3A8A",
        borderRadius: 6,
      },
    ],
  };

  const customerData = {
    labels: ["New", "Returning"],
    datasets: [
      {
        data: [300, 200],
        backgroundColor: ["#1E3A8A", "#94A3B8"],
      },
    ],
  };

  return (
    <div style={{ background: "#F1F5F9", minHeight: "100vh", padding: "20px" }}>

      <h4 className="fw-bold mb-4" style={{ color: "#0F172A" }}>
        📊 Reports & Analytics
      </h4>

      {/* 🔍 FILTER */}
      <div className="card p-3 mb-4 shadow-sm border-0 rounded-4">
        <div className="d-flex gap-3 flex-wrap">

          <select
            className="form-select"
            style={{ maxWidth: "150px" }}
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          >
            <option>All</option>
            {labels.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>

          <select
            className="form-select"
            style={{ maxWidth: "150px" }}
            value={year}
            onChange={(e) => setYear(e.target.value)}
          >
            <option>2026</option>
            <option>2025</option>
          </select>

          <button style={successBtn} onClick={exportCSV}>
            Export CSV
          </button>

          <button style={dangerBtn} onClick={exportPDF}>
            Export PDF
          </button>

        </div>
      </div>

      {/* 🔥 KPI CARDS */}
      <div className="row g-4 mb-4">

        {[
          {
            title: "Total Sales",
            value: `₹${totalSales}`,
            gradient: "linear-gradient(135deg, #1E3A8A, #3B82F6)",
            icon: "💰"
          },
          {
            title: "Customers",
            value: "500",
            gradient: "linear-gradient(135deg, #059669, #10B981)",
            icon: "👥"
          },
          {
            title: "Growth",
            value: `${growth.toFixed(1)}%`,
            gradient: "linear-gradient(135deg, #EA580C, #F97316)",
            icon: "📈"
          }
        ].map((card, i) => (
          <div className="col-md-4" key={i}>
            <div
              className="p-3 rounded-4 shadow-sm text-white"
              style={{ background: card.gradient }}
            >
              <div className="d-flex justify-content-between">
                <div>
                  <small>{card.title}</small>
                  <h3 className="fw-bold">{card.value}</h3>
                </div>
                <div style={{ fontSize: "28px" }}>{card.icon}</div>
              </div>
            </div>
          </div>
        ))}

      </div>

      {/* 📊 CHARTS */}
      <div className="row g-4">

        <div className="col-md-8">
          <div className="card p-3 shadow-sm border-0 rounded-4">
            <h5 className="mb-3">Monthly Sales</h5>
            <Bar data={salesData} />
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow-sm border-0 rounded-4">
            <h5 className="mb-3">Customer Distribution</h5>
            <Pie data={customerData} />
          </div>
        </div>

      </div>

      {/* 🧠 INSIGHTS */}
      <div className="card mt-4 p-3 shadow-sm border-0 rounded-4">
        <h5>Insights</h5>
        <p>
          {growth > 0
            ? `Sales increased by ${growth.toFixed(1)}%. Keep scaling 🚀`
            : `Sales dropped by ${Math.abs(growth).toFixed(1)}%. Improve strategy.`}
        </p>
      </div>

    </div>
  );
}

/* 🎨 BUTTONS */
const successBtn = {
  background: "#10B981",
  color: "white",
  border: "none",
  padding: "8px 16px",
  borderRadius: "8px"
};

const dangerBtn = {
  background: "#EF4444",
  color: "white",
  border: "none",
  padding: "8px 16px",
  borderRadius: "8px"
};