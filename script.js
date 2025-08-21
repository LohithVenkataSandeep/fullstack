const API_URL = "http://127.0.0.1:8000"; // Replace with ngrok URL
let token = localStorage.getItem("token");

function checkAuth() {
  if (token) {
    document.getElementById("authSection").style.display = "none";
    document.getElementById("itemSection").style.display = "block";
    loadItems();
  } else {
    document.getElementById("authSection").style.display = "block";
    document.getElementById("itemSection").style.display = "none";
  }
}

// ---------- SIGNUP ----------
document.getElementById("signupForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const username = document.getElementById("signupUsername").value;
  const password = document.getElementById("signupPassword").value;

  await fetch(`${API_URL}/signup`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({username, password})
  });

  alert("Signup successful, please login!");
});

// ---------- LOGIN ----------
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const username = document.getElementById("loginUsername").value;
  const password = document.getElementById("loginPassword").value;

  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({username, password})
  });

  const data = await res.json();
  if (res.ok) {
    token = data.access_token;
    localStorage.setItem("token", token);
    checkAuth();
  } else {
    alert(data.detail || "Login failed");
  }
});

// ---------- ITEMS ----------
async function loadItems() {
  const res = await fetch(`${API_URL}/items`);
  const items = await res.json();

  const list = document.getElementById("items");
  list.innerHTML = "";
  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ${item.description}`;
    list.appendChild(li);
  });
}

document.getElementById("itemForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const description = document.getElementById("description").value;

  await fetch(`${API_URL}/items`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({name, description})
  });

  e.target.reset();
  loadItems();
});

// ---------- LOGOUT ----------
function logout() {
  localStorage.removeItem("token");
  token = null;
  checkAuth();
}

checkAuth();
