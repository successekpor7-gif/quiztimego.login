const STORAGE_KEY = "quizTimeAdmin";
const adminUserInput = document.getElementById("admin-user");
const adminIdInput = document.getElementById("admin-id");
const authStatus = document.getElementById("auth-status");

function getAdminDB() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{"admin":null}');
}

function saveAdminDB(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function setStatus(text, type = "info") {
  authStatus.textContent = text;
  authStatus.className = `status-message ${type}`;
}

function registerAdmin() {
  const username = adminUserInput.value.trim();

  if (!username) {
    setStatus("Please enter an admin username.", "error");
    return;
  }

  const db = getAdminDB();
  if (db.admin) {
    setStatus("An admin account already exists. Use your existing ID to log in or recover it.", "error");
    return;
  }

  const generatedId = "ADM-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  db.admin = { username, id: generatedId };
  saveAdminDB(db);
  setStatus(`Admin account created. Your private ID is ${generatedId}. Keep it safe.`, "success");
}

function loginAdmin() {
  const username = adminUserInput.value.trim();
  const adminId = adminIdInput.value.trim();

  const db = getAdminDB();

  if (!db.admin) {
    setStatus("No admin account exists yet. Register first.", "error");
    return;
  }

  if (db.admin.username === username && db.admin.id === adminId) {
    sessionStorage.setItem("quizAdminLoggedIn", "true");
    window.location.href = "admin.html";
  } else {
    setStatus("Invalid admin credentials. Use the ID generated during registration.", "error");
  }
}

document.getElementById("register-btn").addEventListener("click", registerAdmin);
document.getElementById("login-btn").addEventListener("click", loginAdmin);
