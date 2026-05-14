function signup() {
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  if (!email || !password) {
    alert("Fill all fields");
    return;
  }

  const user = {
    email,
    password,
    role: "user"   // default role
  };

  localStorage.setItem("user", JSON.stringify(user));

  alert("Signup successful!");
}

function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const savedUser = JSON.parse(localStorage.getItem("user"));

  // 🔥 ADMIN LOGIN
  if (email === "admin@omzi.com" && password === "1234") {

    const adminUser = {
      email: email,
      role: "admin"
    };

    localStorage.setItem("loggedIn", true);
    localStorage.setItem("currentUser", JSON.stringify(adminUser));

    alert("Admin login successful!");
    window.location.href = "index.html";
    return;
  }

  // 🔥 NORMAL USER LOGIN
  if (savedUser && email === savedUser.email && password === savedUser.password) {

    savedUser.role = "user";

    localStorage.setItem("loggedIn", true);
    localStorage.setItem("currentUser", JSON.stringify(savedUser));

    alert("Login successful!");
    window.location.href = "index.html";

  } else {
    alert("Invalid credentials");
  }
}