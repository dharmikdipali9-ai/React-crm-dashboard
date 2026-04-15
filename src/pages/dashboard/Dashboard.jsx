import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect, useState } from "react";
import { Line, Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  ArcElement,
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  ArcElement
);

function Dashboard() {
  const [stats, setStats] = useState({
    customers: 0,
    sales: 0,
    tasks: 0,
  });

  const [displayStats, setDisplayStats] = useState({
    customers: 0,
    sales: 0,
    tasks: 0,
  });

  useEffect(() => {
    const leads = JSON.parse(localStorage.getItem("leads")) || [];
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    const totalSales = leads.length * 500;

    setStats({
      customers: leads.length,
      sales: totalSales,
      tasks: tasks.filter((t) => !t.completed).length,
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayStats((prev) => ({
        customers: Math.min(prev.customers + 20, stats.customers),
        sales: Math.min(prev.sales + 500, stats.sales),
        tasks: Math.min(prev.tasks + 1, stats.tasks),
      }));
    }, 40);

    return () => clearInterval(interval);
  }, [stats]);

  // 📊 Charts
  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Revenue",
        data: [40, 55, 60, 80, 70, 90],
        borderColor: "#3B82F6",
        backgroundColor: "rgba(59,130,246,0.15)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const barData = {
    labels: ["Leads", "Customers", "Tasks"],
    datasets: [
      {
        data: [stats.customers, stats.customers, stats.tasks],
        backgroundColor: ["#3B82F6", "#22C55E", "#F97316"],
        borderRadius: 10,
      },
    ],
  };

  const pieData = {
    labels: ["Completed", "Pending"],
    datasets: [
      {
        data: [
          (JSON.parse(localStorage.getItem("tasks")) || []).filter(t => t.completed).length,
          (JSON.parse(localStorage.getItem("tasks")) || []).filter(t => !t.completed).length,
        ],
        backgroundColor: ["#22C55E", "#E5E7EB"],
      },
    ],
  };

  return (
    <div style={pageStyle}>

      {/* KPI CARDS */}
      <div className="row g-4">

        <KpiCard
          title="Total Customers"
          value={displayStats.customers}
          subtitle="From Leads"
          icon="👥"
          color="#0f62e7"
        />

        <KpiCard
          title="Total Sales"
          value={`₹${displayStats.sales}`}
          subtitle="Estimated Revenue"
          icon="💰"
          color="#247c46"
        />

        <KpiCard
          title="Pending Tasks"
          value={displayStats.tasks}
          subtitle="Needs Attention"
          icon="⚠"
          color="#F97316"
        />

      </div>

      {/* CHARTS */}
      <div className="row mt-4 g-4">

        <div className="col-md-8">
          <div style={cardStyle}>
            <h5 className="fw-semibold mb-3">📈 Revenue Trend</h5>
            <Line data={lineData} />
          </div>
        </div>

        <div className="col-md-4">
          <div style={cardStyle}>
            <h5 className="fw-semibold mb-3">📊 Task Distribution</h5>
            <Pie data={pieData} />
          </div>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="row mt-4 g-4">

        <div className="col-md-6">
          <div style={cardStyle}>
            <h5 className="fw-semibold mb-3">📊 Overview</h5>
            <Bar data={barData} />
          </div>
        </div>

        <div className="col-md-6">
          <div style={cardStyle}>
            <h5 className="fw-semibold mb-3">⚡ Recent Activity</h5>

            <ActivityItem icon="👤" text="New lead added" time="2 mins ago" />
            <ActivityItem icon="💰" text="Sale completed" time="10 mins ago" />
            <ActivityItem icon="⚠" text="Task pending" time="30 mins ago" />

          </div>
        </div>

      </div>

    </div>
  );
}

/* 🔥 PREMIUM KPI CARD */
function KpiCard({ title, value, subtitle, icon, color }) {
  return (
    <div className="col-md-4">
      <div
        style={{
          background: `linear-gradient(135deg, ${color}, ${color}CC)`,
          color: "white",
          padding: "20px",
          borderRadius: "16px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
          transition: "0.3s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-5px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
        }}
      >
        <div className="d-flex justify-content-between">
          <div>
            <h6 style={{ opacity: 0.9 }}>{title}</h6>
            <h2 className="fw-bold">{value}</h2>
            <small style={{ opacity: 0.8 }}>{subtitle}</small>
          </div>

          <div style={iconCircle}>
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 🎨 STYLES */
const pageStyle = {
  minHeight: "100vh",
  background: "#F1F5F9",
  padding: "20px",
};

const cardStyle = {
  background: "#fff",
  padding: "20px",
  borderRadius: "16px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.05)",
};

const iconCircle = {
  width: "50px",
  height: "50px",
  borderRadius: "50%",
  background: "rgba(255,255,255,0.2)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "20px",
};

/* ⚡ ACTIVITY */
function ActivityItem({ icon, text, time }) {
  return (
    <div
      className="d-flex align-items-center gap-3 p-2 mb-2 rounded"
      style={{ transition: "0.3s" }}
    >
      <div style={{
        width: "35px",
        height: "35px",
        borderRadius: "50%",
        background: "#3B82F6",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}>
        {icon}
      </div>

      <div>
        <div className="fw-semibold">{text}</div>
        <small className="text-muted">{time}</small>
      </div>
    </div>
  );
}

export default Dashboard;