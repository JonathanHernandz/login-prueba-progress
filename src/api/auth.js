// src/api/auth.js
const BASE = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080";

export async function loginRequest({ userId, password }) {
  const url = `${BASE}/login`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    // Si usaras cookie de sesión: habilita credentials e iguala CORS allowCredentials en el backend
    // credentials: "include",
    body: JSON.stringify({
      cveUsuar: userId,      // <-- nombres que espera tu backend
      cvePasswd: password
    })
  });

  let data = null;
  try { data = await res.json(); } catch { /* respuesta no JSON */ }

  if (!res.ok) {
    // Backend devuelve 400/401 con { ok:false, error:"..." }
    const msg = data?.error || data?.message || `Error ${res.status}`;
    throw new Error(msg);
  }
  return data; // { ok:true, msg:"Login correcto" }
}

export async function checkUserExists(userId) {
  const url = `${BASE}/user/exists?user=${encodeURIComponent(userId)}`;
  const res = await fetch(url, { method: "GET" });
  // 200 "Usuario encontrado", 404 "Usuario no existe"
  if (res.status === 200) return true;
  if (res.status === 404) return false;
  throw new Error(`Error exists: ${res.status}`);
}