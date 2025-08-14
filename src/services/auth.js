const USER_KEY = "user";
const AUTH_KEY = "isAuthenticated";

export function saveUser({ email, password }) {
  localStorage.setItem(USER_KEY, JSON.stringify({ email, password }));
}

export function getUser() {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function signup({ email, password }) {
  saveUser({ email, password });
  localStorage.setItem(AUTH_KEY, "true"); // connecté après signup
}

export function login({ email, password }) {
  const u = getUser();
  if (!u)
    return {
      ok: false,
      error: "Aucun compte enregistré. Inscrivez-vous d'abord.",
    };
  if (u.email === email && u.password === password) {
    localStorage.setItem(AUTH_KEY, "true");
    return { ok: true };
  }
  return { ok: false, error: "Identifiants invalides." };
}

export function logout() {
  localStorage.removeItem(AUTH_KEY);
}

export function isAuthenticated() {
  return localStorage.getItem(AUTH_KEY) === "true";
}
