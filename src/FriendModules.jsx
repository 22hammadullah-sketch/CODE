import React, { useState, useEffect } from "react";
import { backendStore } from "./backendStore";

export default function FriendModules({ activeTab }) {
  const [students, setStudents] = useState(() => backendStore.getAdmissions());
  const [attendance, setAttendance] = useState(() => backendStore.getAttendance());
  const [vouchers, setVouchers] = useState(() => backendStore.getFees());
  const [results, setResults] = useState(() => backendStore.getResults());
  const [messages, setMessages] = useState(() => backendStore.getChat());

  // Admissions state + edit state
  const [name, setName] = useState("");
  const [className, setClassName] = useState("Grade 1");
  const [phone, setPhone] = useState("");
  const [search, setSearch] = useState("");
  const [editingStudentId, setEditingStudentId] = useState(null);

  // Fee vouchers state + edit state
  const [voucherStudent, setVoucherStudent] = useState("");
  const [voucherClass, setVoucherClass] = useState("Grade 6");
  const [voucherAmount, setVoucherAmount] = useState("4500");
  const [editingVoucherId, setEditingVoucherId] = useState(null);

  // Results state + edit state
  const [resStudent, setResStudent] = useState("");
  const [subject, setSubject] = useState("Mathematics");
  const [marks, setMarks] = useState("85");
  const [editingResultId, setEditingResultId] = useState(null);

  // Chat state
  const [sender, setSender] = useState("Teacher");
  const [chatInput, setChatInput] = useState("");

  useEffect(() => backendStore.saveAdmissions(students), [students]);
  useEffect(() => backendStore.saveAttendance(attendance), [attendance]);
  useEffect(() => backendStore.saveFees(vouchers), [vouchers]);
  useEffect(() => backendStore.saveResults(results), [results]);
  useEffect(() => backendStore.saveChat(messages), [messages]);

  const resetStudentForm = () => {
    setEditingStudentId(null);
    setName("");
    setClassName("Grade 1");
    setPhone("");
  };

  const handleStudentSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    if (editingStudentId !== null) {
      setStudents((prev) =>
        prev.map((s) =>
          s.id === editingStudentId
            ? { ...s, name: name.trim(), className, phone: phone.trim() }
            : s
        )
      );
      resetStudentForm();
      return;
    }

    const id = Date.now();
    setStudents((prev) => [
      { id, name: name.trim(), className, phone: phone.trim(), status: "Admitted" },
      ...prev,
    ]);
    setAttendance((prev) => ({ ...prev, [id]: "Present" }));
    resetStudentForm();
  };

  const startEditStudent = (student) => {
    setEditingStudentId(student.id);
    setName(student.name);
    setClassName(student.className);
    setPhone(student.phone);
  };

  const toggleAdmission = (id) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, status: s.status === "Admitted" ? "Pending" : "Admitted" } : s
      )
    );
  };

  const deleteAdmission = (id) => {
    if (editingStudentId === id) resetStudentForm();
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const markAttendance = (id, status) => {
    setAttendance((prev) => ({ ...prev, [id]: status }));
  };

  const resetVoucherForm = () => {
    setEditingVoucherId(null);
    setVoucherStudent("");
    setVoucherClass("Grade 6");
    setVoucherAmount("4500");
  };

  const handleVoucherSubmit = (e) => {
    e.preventDefault();
    const amount = Number(voucherAmount);
    if (!voucherStudent.trim() || !amount || amount <= 0) return;

    if (editingVoucherId !== null) {
      setVouchers((prev) =>
        prev.map((v) =>
          v.id === editingVoucherId
            ? { ...v, studentName: voucherStudent.trim(), className: voucherClass, amount }
            : v
        )
      );
      resetVoucherForm();
      return;
    }

    setVouchers((prev) => [
      {
        id: Date.now(),
        studentName: voucherStudent.trim(),
        className: voucherClass,
        amount,
        status: "Unpaid",
      },
      ...prev,
    ]);
    resetVoucherForm();
  };

  const startEditVoucher = (voucher) => {
    setEditingVoucherId(voucher.id);
    setVoucherStudent(voucher.studentName);
    setVoucherClass(voucher.className);
    setVoucherAmount(String(voucher.amount));
  };

  const toggleFeePaid = (id) => {
    setVouchers((prev) =>
      prev.map((v) =>
        v.id === id ? { ...v, status: v.status === "Paid" ? "Unpaid" : "Paid" } : v
      )
    );
  };

  const resetResultForm = () => {
    setEditingResultId(null);
    setResStudent("");
    setSubject("Mathematics");
    setMarks("85");
  };

  const handleResultSubmit = (e) => {
    e.preventDefault();
    const score = Number(marks);
    if (!resStudent.trim() || Number.isNaN(score) || score < 0 || score > 100) return;

    if (editingResultId !== null) {
      setResults((prev) =>
        prev.map((r) =>
          r.id === editingResultId
            ? { ...r, studentName: resStudent.trim(), subject, marks: score }
            : r
        )
      );
      resetResultForm();
      return;
    }

    setResults((prev) => [
      { id: Date.now(), studentName: resStudent.trim(), subject, marks: score, total: 100 },
      ...prev,
    ]);
    resetResultForm();
  };

  const startEditResult = (item) => {
    setEditingResultId(item.id);
    setResStudent(item.studentName);
    setSubject(item.subject);
    setMarks(String(item.marks));
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender, text: chatInput.trim(), time: now },
    ]);
    setChatInput("");
  };

  if (activeTab === "admissions") {
    const filtered = students.filter(
      (s) =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.className.toLowerCase().includes(search.toLowerCase())
    );
    return (
      <div style={ui.wrap}>
        <form onSubmit={handleStudentSubmit} style={ui.card}>
          <h3 style={ui.heading}>
            {editingStudentId !== null ? "Edit Student" : "Admissions"}
          </h3>
          <div style={ui.row}>
            <input
              type="text"
              placeholder="Student Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={ui.input}
            />
            <select value={className} onChange={(e) => setClassName(e.target.value)} style={ui.input}>
              <option value="Grade 1">Grade 1</option>
              <option value="Grade 6">Grade 6</option>
              <option value="Grade 8">Grade 8</option>
              <option value="Grade 10">Grade 10</option>
            </select>
            <input
              type="text"
              placeholder="Phone (03xx-xxxxxxx)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={ui.input}
            />
            <button type="submit" style={ui.primaryBtn}>
              {editingStudentId !== null ? "Save Edit" : "+ Add"}
            </button>
            {editingStudentId !== null && (
              <button type="button" onClick={resetStudentForm} style={ui.secBtn}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <div style={ui.card}>
          <div style={ui.between}>
            <h3 style={ui.heading}>Students ({filtered.length})</h3>
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ ...ui.input, maxWidth: "220px" }}
            />
          </div>
          <table style={ui.table}>
            <thead>
              <tr>
                <th style={ui.th}>Name</th>
                <th style={ui.th}>Class</th>
                <th style={ui.th}>Phone</th>
                <th style={ui.th}>Status</th>
                <th style={ui.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td style={ui.td}>{s.name}</td>
                  <td style={ui.td}>{s.className}</td>
                  <td style={ui.td}>{s.phone}</td>
                  <td style={ui.td}>{s.status}</td>
                  <td style={ui.td}>
                    <button type="button" onClick={() => startEditStudent(s)} style={ui.editBtn}>
                      Edit
                    </button>
                    <button type="button" onClick={() => toggleAdmission(s.id)} style={ui.secBtn}>
                      Toggle
                    </button>
                    <button type="button" onClick={() => deleteAdmission(s.id)} style={ui.dangerBtn}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (activeTab === "attendance") {
    return (
      <div style={ui.card}>
        <h3 style={ui.heading}>Attendance</h3>
        <table style={ui.table}>
          <thead>
            <tr>
              <th style={ui.th}>Student</th>
              <th style={ui.th}>Class</th>
              <th style={ui.th}>Status</th>
              <th style={ui.th}>Mark</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => {
              const current = attendance[s.id] || "Present";
              return (
                <tr key={s.id}>
                  <td style={ui.td}>{s.name}</td>
                  <td style={ui.td}>{s.className}</td>
                  <td style={ui.td}><strong>{current}</strong></td>
                  <td style={ui.td}>
                    {["Present", "Absent", "Leave"].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => markAttendance(s.id, st)}
                        style={{
                          ...ui.secBtn,
                          background: current === st ? "#2563eb" : "#f8fafc",
                          color: current === st ? "#fff" : "#0f172a",
                        }}
                      >
                        {st}
                      </button>
                    ))}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }

  if (activeTab === "fees") {
    return (
      <div style={ui.wrap}>
        <form onSubmit={handleVoucherSubmit} style={ui.card}>
          <h3 style={ui.heading}>
            {editingVoucherId !== null ? "Edit Fee Voucher" : "Fee Vouchers"}
          </h3>
          <div style={ui.row}>
            <input
              type="text"
              placeholder="Student Name"
              value={voucherStudent}
              onChange={(e) => setVoucherStudent(e.target.value)}
              style={ui.input}
            />
            <select
              value={voucherClass}
              onChange={(e) => setVoucherClass(e.target.value)}
              style={ui.input}
            >
              <option value="Grade 1">Grade 1</option>
              <option value="Grade 6">Grade 6</option>
              <option value="Grade 8">Grade 8</option>
              <option value="Grade 10">Grade 10</option>
            </select>
            <input
              type="number"
              placeholder="Amount (PKR)"
              value={voucherAmount}
              onChange={(e) => setVoucherAmount(e.target.value)}
              style={ui.input}
            />
            <button type="submit" style={ui.primaryBtn}>
              {editingVoucherId !== null ? "Save Edit" : "+ Generate"}
            </button>
            {editingVoucherId !== null && (
              <button type="button" onClick={resetVoucherForm} style={ui.secBtn}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <div style={ui.card}>
          <table style={ui.table}>
            <thead>
              <tr>
                <th style={ui.th}>Student</th>
                <th style={ui.th}>Class</th>
                <th style={ui.th}>Amount</th>
                <th style={ui.th}>Status</th>
                <th style={ui.th}>Action</th>
              </tr>
            </thead>
            <tbody>
              {vouchers.map((v) => (
                <tr key={v.id}>
                  <td style={ui.td}>{v.studentName}</td>
                  <td style={ui.td}>{v.className}</td>
                  <td style={ui.td}>PKR {v.amount}</td>
                  <td style={ui.td}>{v.status}</td>
                  <td style={ui.td}>
                    <button type="button" onClick={() => startEditVoucher(v)} style={ui.editBtn}>
                      Edit
                    </button>
                    <button type="button" onClick={() => toggleFeePaid(v.id)} style={ui.secBtn}>
                      Mark {v.status === "Paid" ? "Unpaid" : "Paid"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (activeTab === "results") {
    return (
      <div style={ui.wrap}>
        <form onSubmit={handleResultSubmit} style={ui.card}>
          <h3 style={ui.heading}>
            {editingResultId !== null ? "Edit Exam Result" : "Exam Results"}
          </h3>
          <div style={ui.row}>
            <input
              type="text"
              placeholder="Student Name"
              value={resStudent}
              onChange={(e) => setResStudent(e.target.value)}
              style={ui.input}
            />
            <select value={subject} onChange={(e) => setSubject(e.target.value)} style={ui.input}>
              <option value="Mathematics">Mathematics</option>
              <option value="Biology">Biology</option>
              <option value="Computer">Computer</option>
              <option value="English">English</option>
            </select>
            <input
              type="number"
              placeholder="Marks / 100"
              value={marks}
              onChange={(e) => setMarks(e.target.value)}
              style={ui.input}
            />
            <button type="submit" style={ui.primaryBtn}>
              {editingResultId !== null ? "Save Edit" : "+ Save Result"}
            </button>
            {editingResultId !== null && (
              <button type="button" onClick={resetResultForm} style={ui.secBtn}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <div style={ui.card}>
          <table style={ui.table}>
            <thead>
              <tr>
                <th style={ui.th}>Student</th>
                <th style={ui.th}>Subject</th>
                <th style={ui.th}>Marks</th>
                <th style={ui.th}>Grade</th>
                <th style={ui.th}>Action</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r) => {
                const grade = r.marks >= 80 ? "A+" : r.marks >= 65 ? "B" : "C";
                return (
                  <tr key={r.id}>
                    <td style={ui.td}>{r.studentName}</td>
                    <td style={ui.td}>{r.subject}</td>
                    <td style={ui.td}>{r.marks} / {r.total}</td>
                    <td style={ui.td}><strong>{grade}</strong></td>
                    <td style={ui.td}>
                      <button type="button" onClick={() => startEditResult(r)} style={ui.editBtn}>
                        Edit
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div style={ui.card}>
      <h3 style={ui.heading}>Parent-Teacher Chat</h3>
      <div style={ui.chatBox}>
        {messages.map((m) => (
          <div key={m.id} style={ui.msgItem}>
            <strong>{m.sender}</strong> <small>({m.time})</small>: {m.text}
          </div>
        ))}
      </div>
      <form onSubmit={sendMessage} style={{ ...ui.row, marginTop: "12px" }}>
        <select value={sender} onChange={(e) => setSender(e.target.value)} style={{ ...ui.input, maxWidth: "140px" }}>
          <option value="Teacher">Teacher</option>
          <option value="Parent">Parent</option>
        </select>
        <input
          type="text"
          placeholder="Type message..."
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          style={ui.input}
        />
        <button type="submit" style={ui.primaryBtn}>Send</button>
      </form>
    </div>
  );
}

const ui = {
  wrap: { display: "flex", flexDirection: "column", gap: "18px" },
  card: { background: "#fff", padding: "20px", borderRadius: "14px", boxShadow: "0 6px 20px rgba(15, 23, 42, 0.06)", border: "1px solid #e2e8f0" },
  heading: { margin: "0 0 12px", color: "#0f172a" },
  row: { display: "flex", gap: "10px", flexWrap: "wrap" },
  between: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", flexWrap: "wrap" },
  input: { padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px", flex: "1 1 160px" },
  primaryBtn: { padding: "10px 16px", borderRadius: "8px", border: "none", background: "#2563eb", color: "#fff", fontWeight: 600, cursor: "pointer" },
  editBtn: { padding: "6px 10px", borderRadius: "6px", border: "1px solid #bfdbfe", background: "#eff6ff", color: "#1d4ed8", cursor: "pointer", marginRight: "6px", fontSize: "12px", fontWeight: 600 },
  secBtn: { padding: "6px 10px", borderRadius: "6px", border: "1px solid #cbd5e1", background: "#f8fafc", cursor: "pointer", marginRight: "6px", fontSize: "12px", fontWeight: 600 },
  dangerBtn: { padding: "6px 10px", borderRadius: "6px", border: "none", background: "#fee2e2", color: "#991b1b", cursor: "pointer", fontSize: "12px", fontWeight: 600 },
  table: { width: "100%", borderCollapse: "collapse", fontSize: "14px", marginTop: "10px" },
  th: { textAlign: "left", padding: "10px", borderBottom: "2px solid #e2e8f0", color: "#334155" },
  td: { padding: "10px", borderBottom: "1px solid #f1f5f9", color: "#1e293b" },
  chatBox: { maxHeight: "240px", overflowY: "auto", background: "#f8fafc", padding: "12px", borderRadius: "10px", display: "flex", flexDirection: "column", gap: "8px" },
  msgItem: { background: "#fff", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "14px" },
};