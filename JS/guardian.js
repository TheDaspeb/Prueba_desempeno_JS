function getSession() {
  return JSON.parse(localStorage.getItem("session"));
}

// Protege cualquier vista (requiere login)
function requireAuth() {
  const session = getSession();
  if (!session) {
    window.location.href = "../index.html";
  }
}

// Solo USER
function requireUser() {
  const session = getSession();

  if (!session) {
    window.location.href = "../index.html";
    return;
  }

  if (session.role !== "user") {
    alert("Access denied");
    window.location.href = "../index.html";
  }
}

// Solo ADMIN
function requireAdmin() {
  const session = getSession();

  if (!session) {
    window.location.href = "../index.html";
    return;
  }

  if (session.role !== "admin") {
    alert("Access denied");
    window.location.href = "../index.html";
  }
}