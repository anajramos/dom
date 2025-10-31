// Botão de alternância de tema
const botao = document.getElementById("toggle-theme");
const body = document.body;

// Alternar entre claro e escuro
botao.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    botao.textContent = "☀️ Modo Claro";
  } else {
    botao.textContent = "🌙 Modo Escuro";
  }
});

// Mostrar o ano atual no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

