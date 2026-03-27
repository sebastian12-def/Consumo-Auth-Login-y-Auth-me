// Configuración
const API_BASE = "http://localhost:8000"; 

// Estado simple en memoria
const state = {
  access: null,
};

// Atajos de DOM
const $ = (id) => document.getElementById(id);
const els = {
  form: $("loginForm"),
  email: $("email"),
  password: $("password"),
  msg: $("msg"),
  meBox: $("me"),
};

// 
function setMessage(text, type = "error") {
  els.msg.textContent = text;
  els.msg.style.color = type === "error" ? "#b91c1c" : "#2563eb";
}

function renderUser(user) {
  els.meBox.textContent = JSON.stringify(user, null, 2);
}

// Cliente API
async function login(email, password) {
  const res = await fetch(`${API_BASE}/api/auth/token/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error("Credenciales inválidas");
  return res.json(); 
}

async function fetchMe(access) {
  const res = await fetch(`${API_BASE}/api/authme/me/`, {
    headers: { Authorization: `Bearer ${access}` },
  });
  if (!res.ok) throw new Error("No autorizado");
  return res.json();
}

// Controladores
async function handleLogin(event) {
  event.preventDefault();
  setMessage("");
  const email = els.email.value.trim();
  const password = els.password.value;
  try {
    const tokens = await login(email, password);
    state.access = tokens.access;
    const user = await fetchMe(tokens.access);
    renderUser(user);
    setMessage("Login correcto", "ok");
  } catch (err) {
    setMessage(err.message || "Error al iniciar sesión");
  }
}

async function bootstrap() {

}

// Eventos
els.form.addEventListener("submit", handleLogin);

bootstrap();
