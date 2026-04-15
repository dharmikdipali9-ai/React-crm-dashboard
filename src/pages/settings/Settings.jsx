import { useState } from "react";

export default function Settings() {

  const user = JSON.parse(localStorage.getItem("crm_user"));

  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
    profileImage: user?.profileImage || ""
  });

  const [passwordData, setPasswordData] = useState({
    current: "",
    new: "",
    confirm: ""
  });

  const [message, setMessage] = useState("");

  /* 📸 IMAGE UPLOAD (same as EditProfile) */
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfile({
        ...profile,
        profileImage: reader.result
      });
    };
    reader.readAsDataURL(file);
  };

  /* 💾 SAVE PROFILE */
  const handleProfileSave = () => {
    const updatedUser = {
      ...user,
      ...profile
    };

    localStorage.setItem("crm_user", JSON.stringify(updatedUser));
    setMessage("✅ Profile updated");

    // refresh to update topbar image
    window.location.reload();
  };

  /* 🔐 PASSWORD CHANGE */
  const handlePasswordChange = () => {
    if (passwordData.current !== user.password) {
      setMessage("❌ Wrong current password");
      return;
    }

    if (passwordData.new !== passwordData.confirm) {
      setMessage("❌ Passwords do not match");
      return;
    }

    const updatedUser = {
      ...user,
      password: passwordData.new
    };

    localStorage.setItem("crm_user", JSON.stringify(updatedUser));
    setMessage("✅ Password changed");

    setPasswordData({ current: "", new: "", confirm: "" });
  };

  return (
    <div style={pageStyle}>

      {/* 🔥 HEADER */}
      <div className="header-box text-center">
        <h4 className="fw-bold mb-1">⚙️ Settings</h4>
        <small>Manage your account preferences</small>
      </div>

      {/* MESSAGE */}
      {message && (
        <div className="alert alert-light border shadow-sm mt-3">
          {message}
        </div>
      )}

      <div className="row g-4 mt-2">

        {/* 👤 PROFILE */}
        <div className="col-12 col-lg-6">
          <div className="card-box">

            {/* AVATAR */}
            <div className="text-center mb-3">
              <div className="avatar-wrapper">
                <img
                  src={profile.profileImage || "https://i.pravatar.cc/120"}
                  alt="profile"
                  className="avatar"
                />
              </div>

              <input
                type="file"
                className="form-control mt-3"
                onChange={handleImageChange}
              />
            </div>

            <h5 className="section-title">Profile Settings</h5>

            <input
              type="text"
              className="form-control mb-3"
              value={profile.name}
              onChange={(e) =>
                setProfile({ ...profile, name: e.target.value })
              }
              placeholder="Name"
            />

            <input
              type="email"
              className="form-control mb-3"
              value={profile.email}
              onChange={(e) =>
                setProfile({ ...profile, email: e.target.value })
              }
              placeholder="Email"
            />

            <button className="btn-primary-custom" onClick={handleProfileSave}>
              Save Profile
            </button>

          </div>
        </div>

        {/* 🔐 PASSWORD */}
        <div className="col-12 col-lg-6">
          <div className="card-box">

            <h5 className="section-title">Change Password</h5>

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Current Password"
              value={passwordData.current}
              onChange={(e) =>
                setPasswordData({ ...passwordData, current: e.target.value })
              }
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="New Password"
              value={passwordData.new}
              onChange={(e) =>
                setPasswordData({ ...passwordData, new: e.target.value })
              }
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Confirm Password"
              value={passwordData.confirm}
              onChange={(e) =>
                setPasswordData({ ...passwordData, confirm: e.target.value })
              }
            />

            <button className="btn-danger-custom" onClick={handlePasswordChange}>
              Change Password
            </button>

          </div>
        </div>

      </div>

      {/* ✅ RESPONSIVE CSS */}
      <style>{`
        .header-box {
          background: #1E3A89;
          color: white;
          padding: 20px;
          border-radius: 16px;
        }

        .card-box {
          background: white;
          padding: 20px;
          border-radius: 16px;
          box-shadow: 0 6px 20px rgba(0,0,0,0.05);
        }

        .section-title {
          text-align: center;
          margin-bottom: 15px;
          color: #1E3A8A;
        }

        .avatar-wrapper {
          width: 120px;
          height: 120px;
          margin: auto;
          border-radius: 50%;
          padding: 4px;
          background: linear-gradient(135deg,#1E3A8A,#3B82F6);
        }

        .avatar {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          background: white;
        }

        .btn-primary-custom {
          background: #1E3A8A;
          color: white;
          border: none;
          padding: 10px;
          border-radius: 10px;
          width: 100%;
        }

        .btn-danger-custom {
          background: #EF4444;
          color: white;
          border: none;
          padding: 10px;
          border-radius: 10px;
          width: 100%;
        }

        /* 📱 MOBILE FIX */
        @media (max-width: 768px) {
          .header-box {
            padding: 15px;
          }

          .card-box {
            padding: 15px;
          }

          .avatar-wrapper {
            width: 100px;
            height: 100px;
          }
        }
      `}</style>

    </div>
  );
}

/* 🎨 PAGE STYLE */
const pageStyle = {
  background: "#F1F5F9",
  minHeight: "100vh",
  padding: "20px",
};