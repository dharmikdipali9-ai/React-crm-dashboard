import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setError("All fields are required");
      return;
    }

    let storedUser = JSON.parse(localStorage.getItem("crm_user"));

    if (!storedUser) {
      storedUser = {
        name: "Admin",
        email: "admin@gmail.com",
        password: "123456",
        role: "admin",
        mobile: "",
        profileImage: "",
      };

      localStorage.setItem("crm_user", JSON.stringify(storedUser));
    }

    if (
      form.email === storedUser.email &&
      form.password === storedUser.password
    ) {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/app");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">

        {/* LEFT SIDE IMAGE */}
        {/* <div className="col-md-6 d-none d-md-block p-0">
          <img
            src="https://images.unsplash.com/photo-1556745757-8d76bdb6984b"
            alt="CRM"
            className="w-100 h-100"
            style={{ objectFit: "cover" }}
          />
        </div> */}

        {/* RIGHT SIDE FORM */}
        <div className="d-flex justify-content-center align-items-center"
             style={{  }}>

          <div
            className="card shadow-lg p-4"
            style={{
              width: "380px",
              minHeight: "450px",
              borderRadius: "15px",
              background: "rgba(255,255,255,0.9)",
              backdropFilter: "blur(10px)"
            }}
          >
            {/* LOGO */}
            <div className="text-center mb-3">
              <img
                src="./logo.png"
                alt="logo"
                width="170"
              />
              <h4 className="mt-2">Admin Login</h4>
              <p className="text-muted small">Manage your customers efficiently</p>
            </div>

            {error && (
              <div className="alert alert-danger py-2">{error}</div>
            )}

            <form onSubmit={handleLogin}>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                className="form-control mb-3"
                onChange={handleChange}
                style={{ height: "45px", borderRadius: "10px" }}
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                className="form-control mb-3"
                onChange={handleChange}
                style={{ height: "45px", borderRadius: "10px" }}
              />

              <button
                className="btn w-100 text-white"
                style={{
                  height: "45px",
                  borderRadius: "10px",
                  background: "#3A73BE",
                  border: "none",
                  fontWeight: "bold"
                }}
              >
                Login
              </button>
            </form>

            <p className="text-center mt-3 small text-muted">
              © 2026 CRM Dashboard
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;