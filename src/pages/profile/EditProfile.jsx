import { useState } from "react";

function EditProfile() {
  const storedUser = JSON.parse(localStorage.getItem("crm_user"));

  const [form, setForm] = useState({
    name: storedUser?.name || "",
    email: storedUser?.email || "",
    mobile: storedUser?.mobile || "",
    oldPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [showPass, setShowPass] = useState(false);
  const [strength, setStrength] = useState(0);
  const [profileImage, setProfileImage] = useState(
    storedUser?.profileImage || "/default-avatar.png"
  );

  const checkStrength = (password) => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[@$!%*?&]/.test(password)) score++;
    setStrength(score);
  };

  const getStrengthColor = () => {
    if (strength <= 2) return "red";
    if (strength <= 4) return "orange";
    return "green";
  };

  const getStrengthText = () => {
    if (strength <= 2) return "Weak ❌";
    if (strength <= 4) return "Medium ⚠️";
    return "Strong ✅";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "newPassword") {
      checkStrength(value);
    }
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfileImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.newPassword) {
      if (form.oldPassword !== storedUser.password) {
        alert("Old password incorrect");
        return;
      }

      if (form.newPassword !== form.confirmPassword) {
        alert("Passwords do not match");
        return;
      }

      if (strength < 5) {
        alert("Password not strong enough");
        return;
      }
    }

    const updatedUser = {
      ...storedUser,
      name: form.name,
      email: form.email,
      mobile: form.mobile,
      profileImage: profileImage,
      password: form.newPassword || storedUser.password
    };

    localStorage.setItem("crm_user", JSON.stringify(updatedUser));
    alert("Profile updated!");
    window.location.href = "/app";
  };

  return (
    <div className="container-fluid py-4 px-3">
      <div className="row justify-content-center">
        <div className="col-lg-8">

          <div className="card border-0 shadow-lg rounded-4 overflow-hidden">

            {/* 🔥 HEADER */}
            <div
              style={{
                background: "#1E3A89",
                padding: "22px",
                color: "white",
                textAlign: "center"
              }}
            >
              <h4 className="fw-semibold mb-1">Profile Settings</h4>
              <p className="mb-0 small opacity-75">
                Manage your account details
              </p>
            </div>

            <div className="card-body p-4">

              {/* 🖼 PROFILE IMAGE */}
              <div className="text-center mb-4">
                <div style={{ position: "relative", display: "inline-block" }}>
                  <img
                    src={profileImage}
                    className="rounded-circle shadow"
                    style={{
                      width: "100px",
                      height: "100px",
                      objectFit: "cover",
                      border: "3px solid white"
                    }}
                  />

                  <label
                    style={{
                      position: "absolute",
                      bottom: "0",
                      right: "0",
                      background: "#1E3A89",
                      color: "white",
                      borderRadius: "50%",
                      width: "30px",
                      height: "30px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      fontSize: "12px"
                    }}
                  >
                    ✎
                    <input type="file" accept="image/*" onChange={handleImage} hidden />
                  </label>
                </div>

                <div className="mt-2 fw-semibold" style={{ fontSize: "14px" }}>
                  {form.name}
                </div>
                <small className="text-muted" style={{ fontSize: "12px" }}>
                  {form.email}
                </small>
              </div>

              <form onSubmit={handleSubmit}>

                {/* 👤 INFO */}
                <div className="mb-4">
                  <h6 className="text-muted mb-3" style={{ fontSize: "13px" }}>
                    Personal Information
                  </h6>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <input
                        className="form-control"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Full Name"
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <input
                        className="form-control"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Email"
                      />
                    </div>
                  </div>

                  <input
                    className="form-control"
                    name="mobile"
                    value={form.mobile}
                    onChange={handleChange}
                    placeholder="Mobile Number"
                  />
                </div>

                {/* 🔐 PASSWORD */}
                <div className="mb-4">
                  <h6 className="text-muted mb-3" style={{ fontSize: "13px" }}>
                    Security
                  </h6>

                  <input
                    type={showPass ? "text" : "password"}
                    className="form-control mb-3"
                    name="oldPassword"
                    value={form.oldPassword}
                    onChange={handleChange}
                    placeholder="Old Password"
                  />

                  <div className="position-relative mb-3">
                    <input
                      type={showPass ? "text" : "password"}
                      className="form-control"
                      name="newPassword"
                      value={form.newPassword}
                      onChange={handleChange}
                      placeholder="New Password"
                    />

                    <span
                      style={{
                        position: "absolute",
                        right: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        cursor: "pointer",
                        fontSize: "14px"
                      }}
                      onClick={() => setShowPass(!showPass)}
                    >
                      👁
                    </span>

                    {form.newPassword && (
                      <div className="mt-2">
                        <div
                          style={{
                            height: "5px",
                            width: `${(strength / 5) * 100}%`,
                            background: getStrengthColor(),
                            borderRadius: "5px"
                          }}
                        ></div>
                        <small className="text-muted">
                          {getStrengthText()}
                        </small>
                      </div>
                    )}
                  </div>

                  <input
                    type={showPass ? "text" : "password"}
                    className="form-control"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm Password"
                  />
                </div>

                {/* 🚀 ACTIONS */}
                <div className="d-flex justify-content-between mt-4">

                  <button
                    className="btn px-4 py-2"
                    style={{
                      background: "#1E3A89",
                      color: "white",
                      border: "none",
                      borderRadius: "8px",
                      fontSize: "14px"
                    }}
                  >
                    Save Changes
                  </button>

                  <button
                    type="button"
                    className="btn btn-light border text-danger"
                    style={{ borderRadius: "8px", fontSize: "14px" }}
                    onClick={() => {
                      localStorage.removeItem("isLoggedIn");
                      window.location.href = "/";
                    }}
                  >
                    Logout
                  </button>

                </div>

              </form>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default EditProfile;