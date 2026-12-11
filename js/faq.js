// FAQ (acordeão): abre uma pergunta de cada vez e permite fechar a que está aberta.
(function () {
  var respostas = {
    "O produto é físico ou digital?": "É um produto digital, em PDF. Não recebe nada em casa: o material fica no seu telemóvel ou computador.",
    "Quantas receitas estão incluídas?": "São mais de 120 receitas de bolos, organizadas para facilitar a consulta.",
    "Como receberei o ebook?": "Depois da confirmação do pagamento, receberá as instruções de acesso e download do material.",
    "Posso acessar pelo telemóvel?": "Sim. Por ser um PDF, abre normalmente no telemóvel, tablet ou computador.",
    "Posso imprimir o material?": "Sim, o ficheiro em PDF pode ser impresso se preferir consultar no papel.",
    "É indicado para iniciantes?": "Sim. As receitas são apresentadas passo a passo, para acompanhar com calma mesmo sem experiência profissional.",
    "Qual é o preço?": "O acesso ao material custa 3.100 Kz."
  };

  var botoes = document.querySelectorAll("button[aria-controls], button[id^='radix-']");
  var itens = [];

  botoes.forEach(function (botao) {
    var painel = document.querySelector("[aria-labelledby='" + botao.id + "']");
    if (!painel) return;
    var titulo = botao.closest("h3");
    var item = titulo && titulo.parentElement;

    var texto = respostas[botao.textContent.trim()];
    if (texto && !painel.textContent.trim()) {
      var div = document.createElement("div");
      div.className = "pb-4 pt-0 text-sm leading-relaxed text-muted-foreground";
      div.textContent = texto;
      painel.appendChild(div);
    }
    botao.setAttribute("aria-controls", painel.id);
    itens.push({ botao: botao, painel: painel, elementos: [item, titulo, botao, painel] });
  });

  function definir(entrada, aberto) {
    var estado = aberto ? "open" : "closed";
    entrada.elementos.forEach(function (el) { if (el) el.setAttribute("data-state", estado); });
    entrada.botao.setAttribute("aria-expanded", aberto ? "true" : "false");
    if (aberto) {
      entrada.painel.hidden = false;
      entrada.painel.style.setProperty("--radix-collapsible-content-height", entrada.painel.scrollHeight + "px");
    } else {
      entrada.painel.hidden = true;
    }
  }

  itens.forEach(function (entrada) {
    entrada.botao.addEventListener("click", function () {
      var abrir = entrada.botao.getAttribute("aria-expanded") !== "true";
      itens.forEach(function (outra) { definir(outra, false); });
      if (abrir) definir(entrada, true);
    });
  });
})();
