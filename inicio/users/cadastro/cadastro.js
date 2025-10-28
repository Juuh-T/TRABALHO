// Utils de armazenamento
function getUsers() {
  try { return JSON.parse(localStorage.getItem("users")) || []; }
  catch { return []; }
}
function saveUsers(users) { localStorage.setItem("users", JSON.stringify(users)); }

// Hash de senha com Web Crypto (SHA-256)
async function hashSenha(texto) {
  const enc = new TextEncoder().encode(texto);
  const buf = await crypto.subtle.digest("SHA-256", enc);
  const bytes = Array.from(new Uint8Array(buf));
  return bytes.map(b => b.toString(16).padStart(2, "0")).join("");
}

// =============================================================
// NOVO: Máscara de Telefone (Formatação automática)
// =============================================================
const inputTelefone = document.getElementById("telefone");

if (inputTelefone) {
  inputTelefone.addEventListener("input", function (e) {
    // 1. Remove tudo que não for dígito
    let valor = e.target.value.replace(/\D/g, '');

    // 2. Limita a 11 dígitos (máximo para celular com DDD)
    valor = valor.substring(0, 11);
    let len = valor.length;

    if (len === 0) {
      e.target.value = '';
      return;
    }

    // 3. Aplica a máscara (XX) XXXXX-XXXX ou (XX) XXXX-XXXX
    if (len > 10) { // 11 dígitos (Celular)
      valor = valor.replace(/^(\d{2})(\d{5})(\d{1,4})/, '($1) $2-$3');
    } else if (len > 6) { // 7 a 10 dígitos (Fixo ou Celular antigo)
      valor = valor.replace(/^(\d{2})(\d{4})(\d{1,4})/, '($1) $2-$3');
    } else if (len > 2) { // 3 a 6 dígitos
      valor = valor.replace(/^(\d{2})(\d{1,4})/, '($1) $2');
    } else { // 1 ou 2 dígitos
      valor = valor.replace(/^(\d{1,2})/, '($1');
    }

    // 4. Devolve o valor formatado para o campo
    e.target.value = valor;
  });
}

// =============================================================
// SEU CÓDIGO DE SUBMISSÃO (Agora vai funcionar)
// =============================================================

// Agora o 'formCadastro' será encontrado!
const form = document.getElementById("formCadastro");

form.addEventListener("submit", async function (e) {
  // Impede o envio do formulário para fazermos a validação completa
  e.preventDefault();

  // 'nomesobrenome' ainda será nulo, pois não existe no HTML
  const nome = document.getElementById("nomesobrenome")?.value?.trim();

  // Estes campos agora serão encontrados!
  const email = document.getElementById("email")?.value?.trim().toLowerCase();
  const telefone = document.getElementById("telefone")?.value?.trim();
  const idade = document.getElementById("int")?.value?.trim();
  const senha = document.getElementById("senha")?.value || "";
  const confirma = document.getElementById("confirma")?.value || "";

  if (idade < 18) {
    alert("Você precisa ter no mínimo 18 anos para se cadastrar.");
    return; // Para a execução do código se o usuário for menor de idade
  }

  if (!email) { alert("Informe um e-mail válido."); return; }
  if (senha.length < 6) { alert("A senha deve ter no mínimo 6 caracteres."); return; }
  if (senha !== confirma) { alert("As senhas não coincidem."); return; }

  const users = getUsers();
  const exists = users.some(u => u.email === email);
  if (exists) {
    alert("Este e-mail já está cadastrado. Faça login para continuar.");
    window.location.href = "../login/login.html";
    return;
  }

  const senhaHash = await hashSenha(senha);

  // Salva o telefone já formatado (ou limpo, se preferir)
  // Para salvar limpo (só números), use: telefone.replace(/\D/g, '')
  users.push({ nome, email, telefone, idade, senhaHash });
  saveUsers(users);

  alert("Cadastro realizado com sucesso!");
  window.location.href = "../login/login.html";
});