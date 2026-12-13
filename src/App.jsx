import React, { useState } from "react";

const INITIAL_USERS = [
  { email: "admin@school.edu.pk", password: "123", role: "Admin", name: "Principal Admin" },
  { email: "teacher@school.edu.pk", password: "123", role: "Teacher", name: "Sir Bilal" },
  { email: "student@school.edu.pk", password: "123", role: "Student", name: "Ali Raza" },
  { email: "parent@school.edu.pk", password: "123", role: "Parent", name: "Mr. Tariq" },
];

const MODULES = [
  { key: "overview", label: "Overview", owner: "Your Frontend" },
  { key: "admissions", label: "Admissions", owner: "Friend's Module" },
  { key: "attendance", label: "Attendance", owner: "Friend's Module" },
  { key: "fees", label: "Fee Vouchers", owner: "Friend's Module" },
  { key: "results", label: "Exam Results", owner: "Friend's Module" },
  { key: "chat", label: "Parent-Teacher Chat", owner: "Friend's Module" },
];

export default function App() {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [authMode, setAuthMode] = useState("login"); // "login" | "reset"
  const [role, setRole] = useState("Admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!email.trim() || !password.trim()) {
      setError("براہ کرم ای میل اور پاس ورڈ درج کریں۔");
      return;
    }

    const matchedUser = users.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password
    );

    if (matchedUser) {
      setLoggedInUser({
        name: matchedUser.name,
        role,
        email: matchedUser.email,
      });
    } else {
      // Demo fallback so testing is easy while building
      setLoggedInUser({
        name: email.split("@")[0],
        role,
        email: email.trim(),
      });
    }
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!email.trim() || !newPassword.trim()) {
      setError("براہ کرم ای میل اور نیا پاس ورڈ لکھیں۔");
      return;
    }

    const exists = users.some(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (exists) {
      setUsers((prev) =>
        prev.map((u) =>
          u.email.toLowerCase() === email.trim().toLowerCase()
            ? { ...u, password: newPassword }
            : u
        )
      );
    } else {
      setUsers((prev) => [
        ...prev,
        {
          email: email.trim(),
          password: newPassword,
          role,
          name: email.split("@")[0],
        },
      ]);
    }

    setMessage("پاس ورڈ اپڈیٹ ہو گیا ہے۔ اب نئے پاس ورڈ سے لاگ ان کریں۔");
    setPassword("");
    setNewPassword("");
    setAuthMode("login");
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    setPassword("");
    setError("");
    setMessage("");
    setActiveTab("overview");
  };

  return (
    <div style={styles.page}>
      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.35); }
          50% { box-shadow: 0 0 0 10px rgba(59, 130, 246, 0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .anim-float {
          animation: floatSlow 3.4s ease-in-out infinite;
        }
        .anim-pulse {
          animation: pulseGlow 2.4s infinite;
        }
        .anim-enter {
          animation: fadeUp 0.45s ease-out forwards;
        }
        .nav-item:hover {
          background: rgba(255, 255, 255, 0.12) !important;
          transform: translateX(3px);
        }
      `}</style>

      {!loggedInUser ? (
        <div style={styles.authContainer} className="anim-enter">
          <div style={styles.leftHero}>
            <div className="anim-float" style={styles.badge}>
              🎓 School Management System
            </div>
            <h1 style={styles.heroTitle}>Smart Campus Portal</h1>
            <p style={styles.heroDesc}>
              داخلے، حاضری، فیس واؤچرز، امتحانی نتائج اور والدین و اساتذہ کی
              بات چیت کے لیے جدید تعلیمی ویب پورٹل۔
            </p>
            <div style={styles.featureGrid}>
              <div style={styles.featureBox}>
                <strong>Role Access</strong>
                <span>Admin, Teacher, Student, Parent</span>
              </div>
              <div style={styles.featureBox}>
                <strong>Team Workflow</strong>
                <span>GitHub Push & Pull Ready</span>
              </div>
            </div>
          </div>

          <div style={styles.rightForm}>
            {authMode === "login" ? (
              <form onSubmit={handleLogin} style={styles.formCol}>
                <h2 style={styles.formTitle}>Login to Portal</h2>
                <p style={styles.formSub}>اپنا کردار (Role) منتخب کر کے لاگ ان کریں</p>

                <label style={styles.label}>Select Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  style={styles.input}
                >
                  <option value="Admin">Admin (ایڈمن)</option>
                  <option value="Teacher">Teacher (استاد)</option>
                  <option value="Student">Student (طالب علم)</option>
                  <option value="Parent">Parent (والدین)</option>
                </select>

                <label style={styles.label}>Email</label>
                <input
                  type="email"
                  placeholder="student@school.edu.pk"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={styles.input}
                />

                <label style={styles.label}>Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={styles.input}
                />

                {error && <p style={styles.errText}>{error}</p>}
                {message && <p style={styles.okText}>{message}</p>}

                <button type="submit" className="anim-pulse" style={styles.submitBtn}>
                  Login as {role}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("reset");
                    setError("");
                    setMessage("");
                  }}
                  style={styles.linkBtn}
                >
                  Forgot / Reset Password?
                </button>
              </form>
            ) : (
              <form onSubmit={handleResetPassword} style={styles.formCol}>
                <h2 style={styles.formTitle}>Reset Password</h2>
                <p style={styles.formSub}>اپنا ای میل اور نیا پاس ورڈ درج کریں</p>

                <label style={styles.label}>Account Email</label>
                <input
                  type="email"
                  placeholder="name@school.edu.pk"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={styles.input}
                />

                <label style={styles.label}>New Password</label>
                <input
                  type="password"
                  placeholder="نیا پاس ورڈ لکھیں"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  style={styles.input}
                />

                {error && <p style={styles.errText}>{error}</p>}

                <button type="submit" style={styles.submitBtn}>
                  Save New Password
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("login");
                    setError("");
                    setMessage("");
                  }}
                  style={styles.linkBtn}
                >
                  Back to Login
                </button>
              </form>
            )}
          </div>
        </div>
      ) : (
        <div style={styles.dashShell} className="anim-enter">
          <aside style={styles.sidebar}>
            <div className="anim-float" style={styles.brand}>
              🏫 SMS Panel
            </div>
            <div style={styles.profileBox}>
              <div style={{ fontWeight: 700 }}>{loggedInUser.name}</div>
              <div style={{ fontSize: "12px", opacity: 0.85 }}>
                Role: {loggedInUser.role}
              </div>
            </div>

            {MODULES.map((mod) => (
              <button
                key={mod.key}
                className="nav-item"
                onClick={() => setActiveTab(mod.key)}
                style={{
                  ...styles.navBtn,
                  background: activeTab === mod.key ? "#2563eb" : "transparent",
                }}
              >
                <span>{mod.label}</span>
                <small style={{ opacity: 0.75, fontSize: "11px" }}>
                  {mod.owner}
                </small>
              </button>
            ))}

            <button onClick={handleLogout} style={styles.logoutBtn}>
              Logout
            </button>
          </aside>

          <main style={styles.content}>
            <div style={styles.headerRow}>
              <div>
                <h2 style={{ margin: 0, color: "#0f172a" }}>
                  Welcome, {loggedInUser.name}
                </h2>
                <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: "14px" }}>
                  Selected Role: <strong>{loggedInUser.role}</strong> · Tab:{" "}
                  <strong>{activeTab}</strong>
                </p>
              </div>
            </div>

            {activeTab === "overview" ? (
              <div style={styles.cardsGrid}>
                <div className="anim-enter" style={styles.card}>
                  <div style={styles.cardLabel}>Total Students</div>
                  <div style={styles.cardValue}>520</div>
                  <div style={styles.cardNote}>Frontend overview card</div>
                </div>
                <div className="anim-enter" style={styles.card}>
                  <div style={styles.cardLabel}>Today's Attendance</div>
                  <div style={styles.cardValue}>95%</div>
                  <div style={styles.cardNote}>Linked with Attendance tab</div>
                </div>
                <div className="anim-enter" style={styles.card}>
                  <div style={styles.cardLabel}>Fee Vouchers Due</div>
                  <div style={styles.cardValue}>18</div>
                  <div style={styles.cardNote}>Linked with Fee Vouchers tab</div>
                </div>
              </div>
            ) : (
              <div className="anim-enter" style={styles.moduleBox}>
                <h3 style={{ marginTop: 0, color: "#0f172a" }}>
                  {MODULES.find((m) => m.key === activeTab)?.label}
                </h3>
                <p style={{ color: "#475569", lineHeight: 1.7 }}>
                  یہ ماڈیول آپ کے دوست کے حصے کے لیے تیار ہے۔ اگلے قدم میں ہم اس
                  ٹیب کے لیے مکمل انٹرایکٹو فیچرز اور ڈیٹا لاجک شامل کریں گے۔
                </p>
              </div>
            )}
          </main>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #090d16 0%, #172554 55%, #1e3a8a 100%)",
    padding: "24px",
    fontFamily: "system-ui, -apple-system, sans-serif",
    boxSizing: "border-box",
  },
  authContainer: {
    maxWidth: "940px",
    margin: "32px auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
    background: "#ffffff",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 24px 60px rgba(0, 0, 0, 0.35)",
  },
  leftHero: {
    background: "linear-gradient(160deg, #1d4ed8, #0f172a)",
    color: "#ffffff",
    padding: "36px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  badge: {
    background: "rgba(255, 255, 255, 0.16)",
    padding: "8px 14px",
    borderRadius: "999px",
    fontSize: "13px",
    width: "fit-content",
    marginBottom: "18px",
  },
  heroTitle: { margin: "0 0 12px", fontSize: "30px" },
  heroDesc: { margin: "0 0 24px", lineHeight: 1.65, color: "#e2e8f0" },
  featureGrid: { display: "flex", gap: "12px", flexWrap: "wrap" },
  featureBox: {
    background: "rgba(255, 255, 255, 0.12)",
    padding: "12px 14px",
    borderRadius: "12px",
    display: "flex",
    flexDirection: "column",
    fontSize: "13px",
  },
  rightForm: {
    padding: "36px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  formCol: { display: "flex", flexDirection: "column" },
  formTitle: { margin: "0 0 6px", color: "#0f172a" },
  formSub: { margin: "0 0 20px", color: "#64748b", fontSize: "14px" },
  label: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#334155",
    marginBottom: "6px",
  },
  input: {
    padding: "11px 14px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
    marginBottom: "14px",
    fontSize: "14px",
  },
  errText: { color: "#dc2626", fontSize: "13px", margin: "0 0 10px" },
  okText: { color: "#15803d", fontSize: "13px", margin: "0 0 10px" },
  submitBtn: {
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "#2563eb",
    color: "#ffffff",
    fontWeight: 600,
    fontSize: "15px",
    cursor: "pointer",
    marginTop: "4px",
  },
  linkBtn: {
    marginTop: "12px",
    background: "transparent",
    border: "none",
    color: "#2563eb",
    fontWeight: 600,
    cursor: "pointer",
    fontSize: "13px",
  },
  dashShell: {
    maxWidth: "1140px",
    margin: "0 auto",
    minHeight: "82vh",
    background: "#f8fafc",
    borderRadius: "20px",
    display: "grid",
    gridTemplateColumns: "260px 1fr",
    overflow: "hidden",
    boxShadow: "0 24px 60px rgba(0, 0, 0, 0.3)",
  },
  sidebar: {
    background: "#0f172a",
    color: "#ffffff",
    padding: "22px 14px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  brand: { fontSize: "19px", fontWeight: 700, padding: "0 8px 8px" },
  profileBox: {
    background: "rgba(255, 255, 255, 0.08)",
    padding: "12px",
    borderRadius: "12px",
    marginBottom: "8px",
  },
  navBtn: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    padding: "10px 12px",
    borderRadius: "10px",
    border: "none",
    color: "#f8fafc",
    cursor: "pointer",
    fontSize: "13px",
    transition: "all 0.2s ease",
  },
  logoutBtn: {
    marginTop: "auto",
    padding: "10px",
    borderRadius: "10px",
    border: "none",
    background: "#dc2626",
    color: "#ffffff",
    fontWeight: 600,
    cursor: "pointer",
  },
  content: { padding: "28px" },
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
  },
  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px",
  },
  card: {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "14px",
    boxShadow: "0 6px 20px rgba(15, 23, 42, 0.06)",
  },
  cardLabel: { color: "#64748b", fontSize: "13px", fontWeight: 600 },
  cardValue: { fontSize: "30px", fontWeight: 700, color: "#1d4ed8", margin: "8px 0" },
  cardNote: { color: "#94a3b8", fontSize: "12px" },
  moduleBox: {
    background: "#ffffff",
    padding: "24px",
    borderRadius: "14px",
    border: "1px solid #e2e8f0",
  },
};