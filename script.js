// ===== Constantes do projeto =====
const IDADE_MINIMA = 16;
const CHAVE_ALUNO = "nomeAluno"; // chave usada no localStorage

// ===== Exibe uma mensagem de aviso (erro) ou de confirmação (sucesso) =====
function mostrarMensagem(texto, tipo) {
  const caixa = document.getElementById("mensagem");
  caixa.textContent = texto;
  caixa.className = tipo; // "erro" ou "sucesso" (estilos definidos no CSS)
  caixa.hidden = false;
}

// ===== Validação de faixa etária no formulário de inscrição =====
function validarIdade(evento) {
  const nome = document.getElementById("nome").value.trim();
  const idade = Number(document.getElementById("idade").value);

  if (idade < IDADE_MINIMA) {
    // Menor que 16: impede o envio e avisa quanto tempo falta (operador aritmético)
    evento.preventDefault();
    const anosRestantes = IDADE_MINIMA - idade;
    mostrarMensagem(
      "Inscrição não permitida: a idade mínima é " + IDADE_MINIMA +
      " anos. Faltam " + anosRestantes + " ano(s) para você poder se inscrever.",
      "erro"
    );
  } else {
    // Elegível: confirma e guarda o nome no navegador para simular a sessão
    const anoNascimentoAprox = new Date().getFullYear() - idade;
    try {
      localStorage.setItem(CHAVE_ALUNO, nome);
    } catch (erro) {
      console.warn("Não foi possível usar o localStorage:", erro);
    }
    mostrarMensagem(
      "Elegibilidade confirmada, " + nome + "! (nascimento aproximado: " +
      anoNascimentoAprox + "). Inscrição registrada neste navegador.",
      "sucesso"
    );
    mostrarSaudacao(); // atualiza o cabeçalho na hora, simulando a sessão

    // Este protótipo não tem servidor (backend) para receber o POST. Um servidor
    // estático, como o Live Server, responderia "405 Method Not Allowed".
    // Por isso a inscrição é concluída aqui no cliente, sem recarregar a página.
    // O formulário continua declarado com method="post" no HTML.
    evento.preventDefault();
  }
}

// ===== Simulação de sessão: saudação com o nome salvo =====
function mostrarSaudacao() {
  let nomeSalvo = null;
  try {
    nomeSalvo = localStorage.getItem(CHAVE_ALUNO);
  } catch (erro) {
    console.warn("Não foi possível ler o localStorage:", erro);
  }
  if (nomeSalvo) {
    const saudacao = document.getElementById("saudacao");
    saudacao.textContent = "Olá, " + nomeSalvo + "!";
    saudacao.hidden = false;
  }
}

// ===== Mostra os parâmetros recebidos pela URL (formulário GET) =====
function mostrarBusca() {
  const parametros = new URLSearchParams(window.location.search);
  const busca = parametros.get("busca");
  const modalidade = parametros.get("modalidade");

  if (busca || modalidade) {
    const caixa = document.getElementById("resultado-busca");
    caixa.textContent =
      "Parâmetros recebidos pela URL → busca: \"" + (busca || "(vazio)") +
      "\" | modalidade: \"" + (modalidade || "todas") + "\"";
    caixa.hidden = false;
  }
}

// ===== Inicialização =====
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("form-inscricao").addEventListener("submit", validarIdade);
  mostrarSaudacao();
  mostrarBusca();
});
