function getUsers() {
  try { return JSON.parse(localStorage.getItem("users")) || []; }
  catch { return []; }
}

// Hash igual ao do cadastro
async function hashSenha(texto) {
  const enc = new TextEncoder().encode(texto);
  const buf = await crypto.subtle.digest("SHA-256", enc);
  const bytes = Array.from(new Uint8Array(buf));
  return bytes.map(b => b.toString(16).padStart(2, "0")).join("");
}

const formLogin = document.getElementById("formLogin");

formLogin.addEventListener("submit", async function (e) {
  if (!formLogin.checkValidity()) {
    e.preventDefault();
    formLogin.reportValidity();
    return;
  }
  e.preventDefault();

  const email = document.getElementById("email")?.value?.trim().toLowerCase();
  const senha = document.getElementById("senha")?.value || "";
  const users = getUsers();
  const user = users.find(u => u.email === email);

  if (!user) {
    alert("Não encontramos sua conta. Faça seu cadastro.");
    window.location.href = "../cadastro/cadastro.html";
    return;
  }

  const senhaHash = await hashSenha(senha);
  if (user.senhaHash !== senhaHash) {
    alert("Senha incorreta. Tente novamente.");
    return;
  }

  alert("Login realizado!");
  window.location.href = "../matricular/matricular.html";
});
