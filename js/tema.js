// ===== MODO CLARO / ESCURO =====
// Este arquivo é carregado no <head> (sem "defer") de propósito:
// assim o tema é aplicado ANTES da página aparecer e não "pisca" na tela.

(function () {
  // Nome da chave onde guardamos a escolha da pessoa no navegador
  var CHAVE = "tema-byte";

  // Lê o tema salvo. Se nunca escolheu nada (ou o navegador bloqueou), usa "claro"
  // 👉 Para o site abrir ESCURO por padrão, troque "claro" por "escuro" aqui embaixo
  function lerTema() {
    try {
      return localStorage.getItem(CHAVE) || "claro";
    } catch (e) {
      return "claro";
    }
  }

  // Aplica o tema: escreve data-tema="claro" ou "escuro" na tag <html>
  // O CSS (tema.css) usa esse atributo para trocar as cores
  function aplicarTema(tema) {
    document.documentElement.setAttribute("data-tema", tema);

    var botao = document.querySelector(".tema-toggle");
    if (botao) {
      var escuro = tema === "escuro";
      // Avisa leitores de tela se o interruptor está ligado ou desligado
      botao.setAttribute("aria-checked", String(escuro));
      botao.setAttribute(
        "aria-label",
        escuro ? "Desativar modo escuro" : "Ativar modo escuro"
      );
    }
  }

  // Aplica logo de cara (antes do HTML carregar por completo)
  aplicarTema(lerTema());

  // Quando o HTML terminar de carregar, o botão já existe e podemos usá-lo
  document.addEventListener("DOMContentLoaded", function () {
    aplicarTema(lerTema()); // atualiza o estado do botão

    var botao = document.querySelector(".tema-toggle");
    if (!botao) return;

    botao.addEventListener("click", function () {
      var atual = document.documentElement.getAttribute("data-tema");
      var novo = atual === "escuro" ? "claro" : "escuro";

      try {
        localStorage.setItem(CHAVE, novo); // lembra a escolha nas outras páginas
      } catch (e) {}

      aplicarTema(novo);
    });
  });
})();
