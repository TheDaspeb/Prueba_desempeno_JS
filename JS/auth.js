const loginForm = document.getElementById("form-Login");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const users = await getData("users");

    const userFound = users.find(
      u => u.email === email && u.password === password
    );

    if (!userFound) {
      alert("Invalid credentials");
      return;
    }

    saveSession(userFound);

    if (userFound.role === "admin") {
      window.location.href = "./pages/admin-dashboard.html";
    } else {
      window.location.href = "./pages/tasks.html";
    }
  });
}

const registerForm = document.getElementById("form-register");

if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("UserName").value;
    const email = document.getElementById("text-email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("ConfirmPassword").value;

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const newUser = {
      name,
      email,
      password,
      role: "user"
    };

    await postData("users", newUser);
    alert("User registered successfully");

    window.location.href = "../index.html";
  });
}