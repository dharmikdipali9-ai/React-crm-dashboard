import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function GlobalSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1);

  const navigate = useNavigate();
  const wrapperRef = useRef(null);

  // 🔍 SEARCH LOGIC
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setActiveIndex(-1);
      return;
    }

    const customers = JSON.parse(localStorage.getItem("customers")) || [];
    const leads = JSON.parse(localStorage.getItem("leads")) || [];
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    const q = query.toLowerCase();

    const customerResults = customers
      .filter(c => c.name.toLowerCase().includes(q))
      .map(c => ({ ...c, type: "customer" }));

    const leadResults = leads
      .filter(l => l.name.toLowerCase().includes(q))
      .map(l => ({ ...l, type: "lead" }));

    const taskResults = tasks
      .filter(t => t.title.toLowerCase().includes(q))
      .map(t => ({ ...t, type: "task" }));

    setResults([...customerResults, ...leadResults, ...taskResults]);
    setActiveIndex(-1);
  }, [query]);

  // ❌ CLOSE ON OUTSIDE CLICK
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setResults([]);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // ⌨️ KEYBOARD NAVIGATION
  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      setActiveIndex((prev) =>
        prev < results.length - 1 ? prev + 1 : prev
      );
    }

    if (e.key === "ArrowUp") {
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : 0));
    }

    if (e.key === "Enter" && activeIndex >= 0) {
      handleClick(results[activeIndex]);
    }

    if (e.key === "Escape") {
      setResults([]);
    }
  };

  // 👉 NAVIGATION
  const handleClick = (item) => {
    if (item.type === "customer") {
      navigate(`/app/customers/${item.id}`);
    } else if (item.type === "lead") {
      navigate(`/app/leads`);
    } else {
      navigate(`/app/tasks`);
    }

    setResults([]);
    setQuery("");
  };

  // 🎯 HIGHLIGHT MATCH
  const highlightText = (text) => {
    const parts = text.split(new RegExp(`(${query})`, "gi"));
    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <span key={i} style={{ background: "#1E3A89", color: "white", padding: "2px 4px", borderRadius: "4px" }}>
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <div ref={wrapperRef} style={{ position: "relative", width: "280px" }}>
      
      <input
        className="form-control"
        placeholder="🔎 Search anything..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      {/* 🔽 DROPDOWN */}
      {results.length > 0 && (
        <div style={dropdown}>
          {results.slice(0, 6).map((item, i) => (
            <div
              key={i}
              onClick={() => handleClick(item)}
              style={{
                ...itemStyle,
                background: i === activeIndex ? "#1E3A89" : "white",
                color: i === activeIndex ? "white" : "black"
              }}
            >
              <div>
                <strong>
                  {highlightText(item.name || item.title)}
                </strong>
                <br />
                <small style={{ opacity: 0.7 }}>
                  {item.type}
                </small>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

/* 🎨 STYLES */
const dropdown = {
  position: "absolute",
  top: "45px",
  width: "100%",
  background: "white",
  borderRadius: "10px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  zIndex: 1000,
  overflow: "hidden"
};

const itemStyle = {
  padding: "10px",
  cursor: "pointer",
  borderBottom: "1px solid #eee",
  transition: "0.2s"
};