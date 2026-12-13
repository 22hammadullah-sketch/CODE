const KEYS = {
  admissions: "sms_backend_admissions_v1",
  attendance: "sms_backend_attendance_v1",
  fees: "sms_backend_fees_v1",
  results: "sms_backend_results_v1",
  chat: "sms_backend_chat_v1",
};

const DEFAULT_DATA = {
  admissions: [
    { id: 1, name: "Ayesha Khan", className: "Grade 6", phone: "0300-1112233", status: "Admitted" },
    { id: 2, name: "Usman Tariq", className: "Grade 8", phone: "0321-4455667", status: "Pending" },
  ],
  attendance: {
    1: "Present",
    2: "Absent",
  },
  fees: [
    { id: 101, studentName: "Ayesha Khan", className: "Grade 6", amount: 4500, status: "Paid" },
    { id: 102, studentName: "Usman Tariq", className: "Grade 8", amount: 5000, status: "Unpaid" },
  ],
  results: [
    { id: 201, studentName: "Ayesha Khan", subject: "Mathematics", marks: 88, total: 100 },
    { id: 202, studentName: "Usman Tariq", subject: "Biology", marks: 76, total: 100 },
  ],
  chat: [
    { id: 301, sender: "Teacher", text: "Assalam-o-Alaikum, monthly test schedule is ready.", time: "10:15 AM" },
    { id: 302, sender: "Parent", text: "Walaikum-Assalam, thank you for the update.", time: "10:18 AM" },
  ],
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}

export const backendStore = {
  getAdmissions() {
    return readStorage(KEYS.admissions, DEFAULT_DATA.admissions);
  },
  saveAdmissions(list) {
    writeStorage(KEYS.admissions, list);
  },
  getAttendance() {
    return readStorage(KEYS.attendance, DEFAULT_DATA.attendance);
  },
  saveAttendance(map) {
    writeStorage(KEYS.attendance, map);
  },
  getFees() {
    return readStorage(KEYS.fees, DEFAULT_DATA.fees);
  },
  saveFees(list) {
    writeStorage(KEYS.fees, list);
  },
  getResults() {
    return readStorage(KEYS.results, DEFAULT_DATA.results);
  },
  saveResults(list) {
    writeStorage(KEYS.results, list);
  },
  getChat() {
    return readStorage(KEYS.chat, DEFAULT_DATA.chat);
  },
  saveChat(messages) {
    writeStorage(KEYS.chat, messages);
  },
};