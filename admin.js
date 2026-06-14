const STORAGE_KEY = "quizTimeDB";
const ADMIN_KEY = "quizTimeAdmin";
const adminUsers = document.getElementById("admin-users");
const adminIdBox = document.getElementById("admin-id-box");

if (sessionStorage.getItem("quizAdminLoggedIn") !== "true") {
  window.location.href = "admin-auth.html";
}
const adminStatus = document.getElementById("admin-status");
const toggleQuizButton = document.getElementById("toggle-quiz-btn");

function getDB() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{"quizEnabled":true,"users":[]}');
}

function saveDB(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function getAdminInfo() {
  return JSON.parse(localStorage.getItem(ADMIN_KEY) || '{"admin":null}');
}

function setStatus(text, type = "info") {
  adminStatus.textContent = text;
  adminStatus.className = `status-message ${type}`;
}

function renderAdminInfo() {
  const admin = getAdminInfo().admin;
  if (admin && admin.id) {
    adminIdBox.innerHTML = `<strong>Active Admin ID:</strong> ${admin.id}`;
  } else {
    adminIdBox.textContent = "No active admin ID found.";
  }
}

function renderUsers() {
  const db = getDB();
  adminUsers.innerHTML = "";

  if (!db.users.length) {
    adminUsers.innerHTML = "<li>No users yet.</li>";
    return;
  }

  db.users.forEach((user, index) => {
    const li = document.createElement("li");
    li.className = "admin-user-card";
    li.innerHTML = `
      <strong>${user.name}</strong>
      <span>Status: ${user.status}</span>
      <span>Score: ${user.score}</span>
      <span>Attempts: ${user.attempts}</span>
      <span>Last submitted: ${user.lastSubmittedAt || "Not submitted yet"}</span>
      <div class="admin-user-actions">
        <button data-action="cancel" data-index="${index}">Cancel</button>
        <button data-action="reset" data-index="${index}">Reset</button>
      </div>
    `;
    adminUsers.appendChild(li);
  });
}

function toggleQuiz() {
  const db = getDB();
  db.quizEnabled = !db.quizEnabled;
  saveDB(db);
  toggleQuizButton.textContent = db.quizEnabled ? "Disable Quiz" : "Enable Quiz";
  setStatus(db.quizEnabled ? "Quiz enabled." : "Quiz disabled by admin.", db.quizEnabled ? "success" : "error");
}

adminUsers.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const db = getDB();
  const index = Number(button.dataset.index);
  const user = db.users[index];

  if (!user) return;

  if (button.dataset.action === "cancel") {
    user.status = "cancelled";
    setStatus(`${user.name} has been cancelled.`, "error");
  }

  if (button.dataset.action === "reset") {
    user.status = "active";
    user.score = 0;
    user.lastSubmittedAt = null;
    setStatus(`${user.name} has been reset.`, "success");
  }

  saveDB(db);
  renderUsers();
});

toggleQuizButton.addEventListener("click", toggleQuiz);

renderAdminInfo();
renderUsers();
toggleQuizButton.textContent = getDB().quizEnabled ? "Disable Quiz" : "Enable Quiz";
