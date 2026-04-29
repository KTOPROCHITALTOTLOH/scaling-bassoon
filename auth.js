// js/auth.js

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const form = document.getElementById("authForm");
const submitBtn = document.getElementById("submitBtn");
const msg = document.getElementById("msg");

let isLogin = true;

// localStorage users
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// tabs
loginTab.onclick = () => {
  isLogin = true;
  loginTab.classList.add("active");
  registerTab.classList.remove("active");

  registerTab.classList.add("bg-white/10");
  submitBtn.textContent = "Login";
  msg.textContent = "";
};

registerTab.onclick = () => {
  isLogin = false;
  registerTab.classList.add("active");
  loginTab.classList.remove("active");

  loginTab.classList.add("bg-white/10");
  submitBtn.textContent = "Register";
  msg.textContent = "";
};

// submit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  let users = getUsers();

  if (isLogin) {
    const user = users.find(
      (u) => u.username === username && u.password === password,
    );

    if (!user) {
      msg.textContent = "Login yoki parol xato!";
      return;
    }

    localStorage.setItem("currentUser", user.id);
    location.href = "dashboard.html";
  } else {
    const exists = users.find((u) => u.username === username);

    if (exists) {
      msg.textContent = "Bu username band!";
      return;
    }

    const newUser = {
      id: "u_" + Date.now(),
      username,
      password,
    };

    users.push(newUser);
    saveUsers(users);

    localStorage.setItem("currentUser", newUser.id);
    localStorage.setItem(`cards_${newUser.id}`, "[]");

    location.href = "dashboard.html";
  }
});
