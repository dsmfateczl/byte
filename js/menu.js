// Pega o botão hambúrguer (o dos três tracinhos) no HTML
const botaoMenu = document.querySelector(".menu-toggle");

// Pega o menu (<nav>) que fica dentro do <header>
const navMenu = document.querySelector("header nav");

// Só roda o código se os dois existirem na página, pra não dar erro
if (botaoMenu && navMenu) {
  // Fica esperando alguém clicar no botão do menu
  botaoMenu.addEventListener("click", () => {
    // Liga ou desliga a classe "ativo" no menu e guarda se ele ficou aberto (true) ou fechado (false)
    const estaAberto = navMenu.classList.toggle("ativo");

    // Avisa quem usa leitor de tela se o menu tá aberto ("true") ou fechado ("false"), virando texto com String()
    botaoMenu.setAttribute("aria-expanded", String(estaAberto));

    // Troca o texto de acessibilidade do botão: se tá aberto vira "Fechar menu", se não vira "Abrir menu"
    botaoMenu.setAttribute(
      "aria-label",
      estaAberto ? "Fechar menu" : "Abrir menu"
    );
  });

  // Pega todos os links dentro do menu
  navMenu.querySelectorAll("a").forEach((link) => {
    // Quando clicar em algum link, fecha o menu tirando a classe "ativo"
    link.addEventListener("click", () => {
      navMenu.classList.remove("ativo");
      // Volta o aviso de acessibilidade pra fechado
      botaoMenu.setAttribute("aria-expanded", "false");
    });
  });
}
