import React, { useState, useEffect } from "react";
import FriendModules from "./FriendModules";

const AUTH_STORAGE_KEY = "sms_auth_credentials_v1";

const DEFAULT_CREDENTIALS = {
  Admin: { email: "admin@school.edu.pk", password: "123" },
  Teacher: { email: "teacher@school.edu.pk", password: "123" },
  Student: { email: "student@school.edu.pk", password: "123" },
  Parent: { email: "parent@school.edu.pk", password: "123" },
};

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "admissions", label: "Admissions" },
  { id: "attendance", label: "Attendance" },
  { id: "fees", label: "Fee Vouchers" },
  { id: "results", label: "Exam Results" },
  { id: "chat", label: "Parent-Teacher Chat" },
];

export default function App() {
  const [credentials, setCredentials] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_CREDENTIALS;
    } catch {
      return DEFAULT_CREDENTIALS;
    }
  });

  const [role, setRole] = useState("Admin");
  const [email, setEmail] = useState(DEFAULT_CREDENTIALS.Admin.email);
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [noticeMsg, setNoticeMsg] = useState("");

  const [resetMode, setResetMode] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [loggedInUser, setLoggedInUser] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(credentials));
    } catch {
      // ignore storage errors
    }
  }, [credentials]);

  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole);
    setEmail(credentials[selectedRole]?.email || "");
    setPassword("");
    setErrorMsg("");
    setNoticeMsg("");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setErrorMsg("");
    setNoticeMsg("");

    const account = credentials[role];
    if (!account) {
      setErrorMsg("Invalid role selected.");
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = password.trim();

    if (!cleanEmail || !cleanPass) {
      setErrorMsg("Please enter both email and password.");
      return;
    }

    if (cleanEmail !== account.email.toLowerCase() || cleanPass !== account.password) {
      setErrorMsg(
        `Invalid ${role} email or password. Default ${role} email: ${account.email} (password: ${account.password})`
      );
      return;
    }

    setLoggedInUser({ role, email: account.email });
    setActiveTab("overview");
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    setErrorMsg("");
    setNoticeMsg("");

    const cleanEmail = resetEmail.trim().toLowerCase();
    const cleanNewPass = newPassword.trim();

    if (!cleanEmail || cleanNewPass.length < 3) {
      setErrorMsg("Enter a valid email and a new password (at least 3 characters).");
      return;
    }

    setCredentials((prev) => ({
      ...prev,
      [role]: {
        email: cleanEmail,
        password: cleanNewPass,
      },
    }));

    setEmail(cleanEmail);
    setPassword("");
    setResetEmail("");
    setNewPassword("");
    setResetMode(false);
    setNoticeMsg(`Password updated for ${role} (${cleanEmail}). You can log in now.`);
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    setPassword("");
    setErrorMsg("");
    setNoticeMsg("");
    setActiveTab("overview");
  };

  if (!loggedInUser) {
    return (
      <div style={styles.authPage}>
        <style>{keyframesCss}</style>

        <div style={styles.heroCard} className="sms-fade-in">
          <span style={styles.badge}>School Management System</span>
          <h1 style={styles.heroTitle}>Smart Campus Portal</h1>
          <p style={styles.heroText}>
            داخلہ، حاضری، فیس واؤچرز، امتحانی نتائج اور والدین و اساتذہ کی بات چیت کے لیے متحد پورٹل۔
          </p>

          <div style={styles.infoGrid}>
            <div style={styles.infoBox} className="sms-float">
              <strong style={styles.infoHeading}>Role Based Access</strong>
              <span style={styles.infoSub}>Admin, Teacher, Student, Parent</span>
            </div>
            <div style={styles.infoBox} className="sms-float">
              <strong style={styles.infoHeading}>Active Modules</strong>
              <span style={styles.infoSub}>Admissions, Attendance, Fees, Results, Chat</span>
            </div>
          </div>
        </div>

        <div style={styles.formCard} className="sms-fade-in">
          <h2 style={styles.formTitle}>
            {resetMode ? "Reset Account Password" : "Login to Portal"}
          </h2>
          <p style={styles.formSub}>
            {resetMode
              ? "اپنا کردار (Role)، ای میل اور نیا پاس ورڈ سیٹ کریں۔"
              : "اپنا کردار (Role) منتخب کر کے لاگ ان کریں۔"}
          </p>

          {errorMsg && <div style={styles.errorBox}>{errorMsg}</div>}
          {noticeMsg && <div style={styles.noticeBox}>{noticeMsg}</div>}

          {!resetMode ? (
            <form onSubmit={handleLogin} style={styles.form}>
              <label style={styles.label}>Select Role</label>
              <select
                value={role}
                onChange={(e) => handleRoleChange(e.target.value)}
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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@school.edu.pk"
                style={styles.input}
              />

              <label style={styles.label}>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                style={styles.input}
              />

              <button type="submit" style={styles.primaryBtn}>
                Login as {role}
              </button>

              <button
                type="button"
                onClick={() => {
                  setResetMode(true);
                  setResetEmail(email);
                  setErrorMsg("");
                  setNoticeMsg("");
                }}
                style={styles.linkBtn}
              >
                Forgot / Reset Password?
              </button>
            </form>
          ) : (
            <form onSubmit={handleResetPassword} style={styles.form}>
              <label style={styles.label}>Select Role to Reset</label>
              <select
                value={role}
                onChange={(e) => handleRoleChange(e.target.value)}
                style={styles.input}
              >
                <option value="Admin">Admin</option>
                <option value="Teacher">Teacher</option>
                <option value="Student">Student</option>
                <option value="Parent">Parent</option>
              </select>

              <label style={styles.label}>Account Email</label>
              <input
                type="email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="Enter email address"
                style={styles.input}
              />

              <label style={styles.label}>New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                style={styles.input}
              />

              <button type="submit" style={styles.primaryBtn}>
                Save New Password
              </button>

              <button
                type="button"
                onClick={() => {
                  setResetMode(false);
                  setErrorMsg("");
                }}
                style={styles.linkBtn}
              >
                Back to Login
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={styles.dashShell}>
      <style>{keyframesCss}</style>

      <aside style={styles.sidebar}>
        <div>
          <div style={styles.brandBox}>
            <div style={styles.brandTitle}>School MS</div>
            <div style={styles.brandRole}>
              {loggedInUser.role} • {loggedInUser.email}
            </div>
          </div>

          <nav style={styles.navList}>
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    ...styles.navBtn,
                    background: isActive ? "#2563eb" : "transparent",
                    color: isActive ? "#ffffff" : "#cbd5e1",
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        <button type="button" onClick={handleLogout} style={styles.logoutBtn}>
          Logout
        </button>
      </aside>

      <main style={styles.mainContent} className="sms-fade-in">
        <div style={styles.headerRow}>
          <div>
            <h2 style={styles.pageTitle}>
              {TABS.find((t) => t.id === activeTab)?.label || "Dashboard"}
            </h2>
            <p style={styles.pageSub}>
              Active Role: <strong>{loggedInUser.role}</strong> | Active Tab: <code>{activeTab}</code>
            </p>
          </div>
        </div>

        {activeTab === "overview" ? (
          <div style={styles.overviewGrid}>
            {TABS.filter((t) => t.id !== "overview").map((tab) => (
              <div key={tab.id} style={styles.overviewCard}>
                <h3 style={styles.overviewHeading}>{tab.label}</h3>
                <p style={styles.overviewDesc}>
                  اس ماڈیول کا ڈیٹا اور UI تیار ہے—یہاں کلک کر کے براہِ راست کام شروع کریں۔
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  style={styles.smallPrimaryBtn}
                >
                  Open {tab.label}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <FriendModules activeTab={activeTab} />
        )}
      </main>
    </div>
  );
}

const keyframesCss = `
  @keyframes smsFadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes smsFloat {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-4px); }
  }
  .sms-fade-in {
    animation: smsFadeIn 0.35s ease-out both;
  }
  .sms-float {
    animation: smsFloat 3.4s ease-in-out infinite;
  }
`;

const styles = {
  authPage: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
    gap: "24px",
    flexWrap: "wrap",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  heroCard: {
    maxWidth: "430px",
    color: "#ffffff",
    padding: "20px",
  },
  badge: {
    display: "inline-block",
    background: "rgba(255, 255, 255, 0.14)",
    padding: "6px 12px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: 600,
    marginBottom: "12px",
  },
  heroTitle: {
    margin: "0 0 12px",
    fontSize: "34px",
    lineHeight: 1.2,
  },
  heroText: {
    margin: "0 0 20px",
    color: "#dbeafe",
    lineHeight: 1.7,
    fontSize: "15px",
  },
  infoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
    gap: "12px",
  },
  infoBox: {
    background: "rgba(255, 255, 255, 0.1)",
    border: "1px solid rgba(255, 255, 255, 0.18)",
    borderRadius: "12px",
    padding: "14px",
  },
  infoHeading: {
    display: "block",
    fontSize: "14px",
    marginBottom: "4px",
  },
  infoSub: {
    fontSize: "12px",
    color: "#cbd5e1",
  },
  formCard: {
    width: "100%",
    maxWidth: "400px",
    background: "#ffffff",
    borderRadius: "16px",
    padding: "28px",
    boxShadow: "0 20px 45px rgba(0, 0, 0, 0.25)",
  },
  formTitle: {
    margin: "0 0 6px",
    color: "#0f172a",
    fontSize: "24px",
  },
  formSub: {
    margin: "0 0 16px",
    color: "#64748b",
    fontSize: "13px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  label: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#334155",
  },
  input: {
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
  },
  primaryBtn: {
    marginTop: "6px",
    padding: "11px 16px",
    borderRadius: "8px",
    border: "none",
    background: "#2563eb",
    color: "#ffffff",
    fontWeight: 600,
    fontSize: "15px",
    cursor: "pointer",
  },
  linkBtn: {
    background: "none",
    border: "none",
    color: "#2563eb",
    fontWeight: 600,
    fontSize: "13px",
    cursor: "pointer",
    padding: "6px 0",
  },
  errorBox: {
    background: "#fee2e2",
    color: "#991b1b",
    padding: "10px 12px",
    borderRadius: "8px",
    fontSize: "13px",
    marginBottom: "12px",
    lineHeight: 1.5,
  },
  noticeBox: {
    background: "#dcfce7",
    color: "#166534",
    padding: "10px 12px",
    borderRadius: "8px",
    fontSize: "13px",
    marginBottom: "12px",
    lineHeight: 1.5,
  },
  dashShell: {
    display: "flex",
    minHeight: "100vh",
    background: "#f1f5f9",
    fontFamily: "system-ui, -apple-system, sans-serif",
    flexWrap: "wrap",
  },
  sidebar: {
    width: "250px",
    background: "#0f172a",
    color: "#ffffff",
    padding: "20px 14px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    gap: "20px",
  },
  brandBox: {
    paddingBottom: "16px",
    borderBottom: "1px solid #1e293b",
    marginBottom: "14px",
  },
  brandTitle: {
    fontSize: "20px",
    fontWeight: 700,
  },
  brandRole: {
    fontSize: "12px",
    color: "#94a3b8",
    marginTop: "4px",
    wordBreak: "break-word",
  },
  navList: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  navBtn: {
    textAlign: "left",
    padding: "10px 12px",
    borderRadius: "8px",
    border: "none",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
  },
  logoutBtn: {
    padding: "10px 12px",
    borderRadius: "8px",
    border: "none",
    background: "#dc2626",
    color: "#ffffff",
    fontWeight: 600,
    cursor: "pointer",
  },
  mainContent: {
    flex: 1,
    minWidth: "280px",
    padding: "24px",
  },
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  pageTitle: {
    margin: 0,
    color: "#0f172a",
    fontSize: "26px",
  },
  pageSub: {
    margin: "4px 0 0",
    color: "#64748b",
    fontSize: "13px",
  },
  overviewGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px",
  },
  overviewCard: {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "14px",
    boxShadow: "0 6px 20px rgba(15, 23, 42, 0.06)",
    border: "1px solid #e2e8f0",
  },
  overviewHeading: {
    margin: "0 0 8px",
    color: "#0f172a",
  },
  overviewDesc: {
    margin: "0 0 14px",
    color: "#64748b",
    fontSize: "13px",
    lineHeight: 1.6,
  },
  smallPrimaryBtn: {
    padding: "8px 14px",
    borderRadius: "8px",
    border: "none",
    background: "#2563eb",
    color: "#ffffff",
    fontWeight: 600,
    fontSize: "13px",
    cursor: "pointer",
  },
};