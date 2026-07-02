/* =============================================================
   BRASA SMASH — script.js
   Organização: 1) dados do cardápio  2) renderização das comandas
   3) tabs  4) header no scroll  5) menu mobile  6) contador animado
   7) carrinho (estado, drawer, envio pro Whatsapp)
   Tudo em vanilla JS, sem dependências.
   ============================================================= */

/* -------------------------------------------------------------
   0) CONFIGURAÇÃO GERAL
------------------------------------------------------------- */
const WHATSAPP_NUMERO = "5585999999999"; // apenas dígitos, com DDI + DDD

/* -------------------------------------------------------------
   1) DADOS DO CARDÁPIO
   Cada item tem número de comanda, nome, descrição e preço(s).
   "double" é opcional — quando existe, o cliente escolhe a porção.
------------------------------------------------------------- */
const CARDAPIO = {
  burgers: [
    { num: "01", nome: "Clássico", desc: "Pão brioche, carne smash, queijo prato, picles e maionese da casa.", single: 25, double: 34 },
    { num: "02", nome: "Brasa", desc: "Pão brioche, carne smash, cheddar, bacon crocante, cebola caramelizada e molho brasa.", single: 32, double: 42 },
    { num: "03", nome: "Ovo na Brasa", desc: "Pão brioche, carne smash, queijo prato, ovo e maionese da casa.", single: 30, double: 40 },
    { num: "04", nome: "Verde e Cru", desc: "Pão brioche, carne smash, queijo prato, alface, tomate, cebola roxa e molho especial.", single: 29, double: 38 },
    { num: "05", nome: "Duplo Fumaça", desc: "2 carnes smash de 100g, cheddar, bacon e molho bbq defumado.", single: 45 },
    { num: "06", nome: "Frango Crispy", desc: "Frango empanado crocante, queijo prato, maionese picante e alface.", single: 28 },
    { num: "07", nome: "Falafel Verde", desc: "Hambúrguer de falafel, coentro, coleslaw e picles.", single: 34 },
    { num: "08", nome: "Peixe da Casa", desc: "Peixe empanado, queijo prato e molho tártaro da casa.", single: 36 },
  ],
  hotdogs: [
    { num: "01", nome: "Clássico Dog", desc: "Pão, salsicha artesanal, mostarda e ketchup.", single: 16 },
    { num: "02", nome: "Bacon Dog", desc: "Pão, salsicha enrolada em bacon e coleslaw.", single: 24 },
    { num: "03", nome: "Cheese Dog", desc: "Pão, salsicha, queijo cremoso e bacon picado.", single: 27 },
  ],
  acompanhamentos: [
    { num: "01", nome: "Batata Rústica", desc: "Batata com páprica e sal. Acompanha maionese da casa.", single: 18 },
    { num: "02", nome: "Anéis de Cebola", desc: "7 anéis de cebola empanados e crocantes.", single: 19 },
    { num: "03", nome: "Frango em Tiras", desc: "8 pedaços de peito de frango empanado.", single: 20 },
    { num: "04", nome: "Batata com Queijo", desc: "Batata rústica, queijo cremoso e páprica.", single: 23 },
    { num: "05", nome: "Batata Bacon", desc: "Batata rústica, queijo cremoso e bacon picado.", single: 27 },
  ],
  sobremesas: [
    { num: "01", nome: "Brownie", desc: "Individual, servido quentinho.", single: 12 },
    { num: "02", nome: "Brownie c/ Sorvete", desc: "Brownie quente, sorvete e calda de chocolate.", single: 22 },
    { num: "03", nome: "Torta de Maçã", desc: "Com calda de caramelo e sorvete.", single: 21 },
    { num: "04", nome: "Cheesecake", desc: "Com calda de frutas vermelhas.", single: 26 },
  ],
  bebidas: [
    { num: "01", nome: "Limonada da Casa", desc: "400ml · Limão e hortelã, com ou sem açúcar.", single: 14 },
    { num: "02", nome: "Limonada Gengibre", desc: "400ml · Limão e gengibre.", single: 14 },
    { num: "03", nome: "Milkshake", desc: "300ml · Sorvete e calda, consulte sabores.", single: 20 },
    { num: "04", nome: "Refrigerante Lata", desc: "Várias opções disponíveis.", single: 8 },
    { num: "05", nome: "Água", desc: "Com ou sem gás.", single: 6 },
    { num: "06", nome: "Suco Natural", desc: "300ml · Sabor do dia.", single: 9 },
  ],
};

function formatarPreco(valor) {
  return valor.toFixed(2).replace(".", ",");
}

/* -------------------------------------------------------------
   2) RENDERIZAÇÃO DAS COMANDAS (tickets)
   Cada ticket tem: seletor de porção (quando existe "double"),
   contador de quantidade e botão de adicionar ao carrinho.
------------------------------------------------------------- */
function criarTicket(item, categoria) {
  const id = `${categoria}-${item.num}`;

  const seletorPorcao = item.double
    ? `
      <div class="ticket__porcoes" role="radiogroup" aria-label="Escolha a porção">
        <button type="button" class="porcao is-active" data-variant="single" data-price="${item.single}">
          Único <span>R$ ${formatarPreco(item.single)}</span>
        </button>
        <button type="button" class="porcao" data-variant="double" data-price="${item.double}">
          Duplo <span>R$ ${formatarPreco(item.double)}</span>
        </button>
      </div>
    `
    : `
      <div class="ticket__prices">
        <span class="ticket__price-label">Preço</span>
        <span class="ticket__price-value">R$ ${formatarPreco(item.single)}</span>
      </div>
    `;

  return `
    <article class="ticket" data-id="${id}" data-nome="${item.nome}" data-variant="single" data-price="${item.single}">
      <span class="ticket__number">Nº ${item.num}</span>
      <h3 class="ticket__name">${item.nome}</h3>
      <p class="ticket__desc">${item.desc}</p>
      <hr class="ticket__rule">
      ${seletorPorcao}

      <div class="ticket__add">
        <div class="ticket__qty">
          <button type="button" class="qty-btn" data-action="dec" aria-label="Diminuir quantidade">−</button>
          <span class="qty-value">1</span>
          <button type="button" class="qty-btn" data-action="inc" aria-label="Aumentar quantidade">+</button>
        </div>
        <button type="button" class="btn btn--ember ticket__add-btn" data-action="add">
          Adicionar
        </button>
      </div>
    </article>
  `;
}

function renderizarCardapio(categoria) {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;
  const itens = CARDAPIO[categoria] || [];
  grid.innerHTML = itens.map((item) => criarTicket(item, categoria)).join("");
  inicializarInteracaoTickets();
}

/* -------------------------------------------------------------
   3) TABS DO CARDÁPIO
------------------------------------------------------------- */
function inicializarTabs() {
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderizarCardapio(tab.dataset.category);
    });
  });
}

/* -------------------------------------------------------------
   4) HEADER — muda de aparência depois de rolar a página
------------------------------------------------------------- */
function inicializarHeaderScroll() {
  const header = document.getElementById("header");
  if (!header) return;
  const aoRolar = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();
}

/* -------------------------------------------------------------
   5) MENU MOBILE
------------------------------------------------------------- */
function inicializarMenuMobile() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const aberto = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(aberto));
  });

  // Fecha o menu ao clicar em um link (melhora a navegação em mobile)
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* -------------------------------------------------------------
   6) CONTADOR ANIMADO DOS NÚMEROS (stats)
   Dispara só quando a seção entra na tela, via IntersectionObserver.
------------------------------------------------------------- */
function animarContador(elemento, alvo) {
  const duracao = 1400; // ms
  const inicio = performance.now();

  function passo(agora) {
    const progresso = Math.min((agora - inicio) / duracao, 1);
    // easeOutQuad — desacelera perto do final, fica mais natural que linear
    const valorAtual = Math.floor(alvo * (1 - Math.pow(1 - progresso, 2)));
    elemento.textContent = valorAtual;
    if (progresso < 1) requestAnimationFrame(passo);
    else elemento.textContent = alvo;
  }
  requestAnimationFrame(passo);
}

function inicializarContadores() {
  const secaoStats = document.getElementById("stats");
  if (!secaoStats) return;

  const numeros = secaoStats.querySelectorAll(".stats__number");
  const observer = new IntersectionObserver(
    (entradas, obs) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          numeros.forEach((num) => animarContador(num, Number(num.dataset.target)));
          obs.disconnect(); // anima uma única vez
        }
      });
    },
    { threshold: 0.4 }
  );
  observer.observe(secaoStats);
}

/* =============================================================
   7) CARRINHO
   Estado guardado em memória + localStorage (sobrevive a reload).
   Estrutura de cada linha: { chave, nome, variante, preco, qtd }
   ============================================================= */
const CARRINHO_STORAGE_KEY = "brasa-smash:carrinho";

let carrinho = carregarCarrinho();

function carregarCarrinho() {
  try {
    const salvo = localStorage.getItem(CARRINHO_STORAGE_KEY);
    return salvo ? JSON.parse(salvo) : [];
  } catch (erro) {
    // Se o navegador bloquear localStorage (modo privado, por exemplo),
    // seguimos com o carrinho só em memória, sem quebrar a página.
    return [];
  }
}

function salvarCarrinho() {
  try {
    localStorage.setItem(CARRINHO_STORAGE_KEY, JSON.stringify(carrinho));
  } catch (erro) {
    /* silencioso: carrinho continua funcionando só na sessão atual */
  }
}

function rotuloVariante(variante) {
  return variante === "double" ? "Duplo" : "Único";
}

/* Adiciona (ou soma quantidade, se já existir a mesma combinação item+porção) */
function adicionarAoCarrinho({ id, nome, variante, preco, qtd }) {
  const chave = `${id}__${variante}`;
  const existente = carrinho.find((linha) => linha.chave === chave);

  if (existente) {
    existente.qtd += qtd;
  } else {
    carrinho.push({ chave, nome, variante, preco, qtd });
  }

  salvarCarrinho();
  renderizarCarrinho();
  abrirCarrinho();
  destacarBotaoCarrinho();
}

function alterarQuantidadeCarrinho(chave, delta) {
  const linha = carrinho.find((l) => l.chave === chave);
  if (!linha) return;
  linha.qtd += delta;
  if (linha.qtd <= 0) {
    carrinho = carrinho.filter((l) => l.chave !== chave);
  }
  salvarCarrinho();
  renderizarCarrinho();
}

function removerDoCarrinho(chave) {
  carrinho = carrinho.filter((l) => l.chave !== chave);
  salvarCarrinho();
  renderizarCarrinho();
}

function calcularTotalCarrinho() {
  return carrinho.reduce((soma, linha) => soma + linha.preco * linha.qtd, 0);
}

function totalDeItens() {
  return carrinho.reduce((soma, linha) => soma + linha.qtd, 0);
}

/* --- Interação nos tickets do cardápio: porção, quantidade, adicionar --- */
function inicializarInteracaoTickets() {
  document.querySelectorAll(".ticket").forEach((ticket) => {
    const qtyValor = ticket.querySelector(".qty-value");
    const botoesPorcao = ticket.querySelectorAll(".porcao");

    // Seleção de porção (Único / Duplo) — visual tipo pill, uma ativa por vez
    botoesPorcao.forEach((botao) => {
      botao.addEventListener("click", () => {
        botoesPorcao.forEach((b) => b.classList.remove("is-active"));
        botao.classList.add("is-active");
        ticket.dataset.variant = botao.dataset.variant;
        ticket.dataset.price = botao.dataset.price;
      });
    });

    // Contador de quantidade
    ticket.querySelectorAll(".qty-btn").forEach((botao) => {
      botao.addEventListener("click", () => {
        let valor = Number(qtyValor.textContent);
        valor = botao.dataset.action === "inc" ? valor + 1 : Math.max(1, valor - 1);
        qtyValor.textContent = valor;
      });
    });

    // Adicionar ao carrinho
    const botaoAdd = ticket.querySelector('[data-action="add"]');
    botaoAdd.addEventListener("click", () => {
      adicionarAoCarrinho({
        id: ticket.dataset.id,
        nome: ticket.dataset.nome,
        variante: ticket.dataset.variant,
        preco: Number(ticket.dataset.price),
        qtd: Number(qtyValor.textContent),
      });

      // Feedback rápido no botão, sem precisar de alert/toast separado
      const textoOriginal = botaoAdd.textContent;
      botaoAdd.textContent = "Adicionado ✓";
      botaoAdd.disabled = true;
      setTimeout(() => {
        botaoAdd.textContent = textoOriginal;
        botaoAdd.disabled = false;
        qtyValor.textContent = "1";
      }, 900);
    });
  });
}

/* --- Renderização do painel do carrinho (drawer) --- */
function renderizarCarrinho() {
  const corpo = document.getElementById("cartBody");
  const totalEl = document.getElementById("cartTotal");
  const badgeHeader = document.getElementById("cartBadge");
  const badgeFloat = document.getElementById("cartFloatBadge");
  const footer = document.getElementById("cartFooter");
  if (!corpo) return;

  const qtdTotal = totalDeItens();

  // Badges de contagem (header + botão flutuante)
  [badgeHeader, badgeFloat].forEach((badge) => {
    if (!badge) return;
    badge.textContent = qtdTotal;
    badge.hidden = qtdTotal === 0;
  });

  if (carrinho.length === 0) {
    corpo.innerHTML = `
      <div class="cart-empty">
        <p>Seu carrinho está vazio.</p>
        <p class="cart-empty__dica">Escolha algo no cardápio e clique em "Adicionar".</p>
      </div>
    `;
    if (footer) footer.classList.add("is-disabled");
  } else {
    corpo.innerHTML = carrinho
      .map(
        (linha) => `
        <div class="cart-item" data-chave="${linha.chave}">
          <div class="cart-item__info">
            <span class="cart-item__nome">${linha.nome}</span>
            <span class="cart-item__variante">${rotuloVariante(linha.variante)} · R$ ${formatarPreco(linha.preco)}</span>
          </div>
          <div class="cart-item__controles">
            <div class="ticket__qty ticket__qty--sm">
              <button type="button" class="qty-btn" data-action="dec" aria-label="Diminuir quantidade">−</button>
              <span class="qty-value">${linha.qtd}</span>
              <button type="button" class="qty-btn" data-action="inc" aria-label="Aumentar quantidade">+</button>
            </div>
            <span class="cart-item__subtotal">R$ ${formatarPreco(linha.preco * linha.qtd)}</span>
            <button type="button" class="cart-item__remover" aria-label="Remover item">&times;</button>
          </div>
        </div>
      `
      )
      .join("");
    if (footer) footer.classList.remove("is-disabled");
  }

  if (totalEl) totalEl.textContent = `R$ ${formatarPreco(calcularTotalCarrinho())}`;

  // Liga os eventos dos itens recém-renderizados (o innerHTML acima os recria sempre)
  corpo.querySelectorAll(".cart-item").forEach((linhaEl) => {
    const chave = linhaEl.dataset.chave;
    linhaEl.querySelector('[data-action="inc"]').addEventListener("click", () => alterarQuantidadeCarrinho(chave, 1));
    linhaEl.querySelector('[data-action="dec"]').addEventListener("click", () => alterarQuantidadeCarrinho(chave, -1));
    linhaEl.querySelector(".cart-item__remover").addEventListener("click", () => removerDoCarrinho(chave));
  });
}

/* --- Abrir / fechar o drawer --- */
function abrirCarrinho() {
  document.getElementById("cartDrawer").classList.add("is-open");
  document.getElementById("cartOverlay").classList.add("is-open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function fecharCarrinho() {
  document.getElementById("cartDrawer").classList.remove("is-open");
  document.getElementById("cartOverlay").classList.remove("is-open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

/* Pequena animação de "pulso" nos botões de carrinho quando um item é adicionado */
function destacarBotaoCarrinho() {
  document.querySelectorAll(".cart-toggle, .cart-float").forEach((el) => {
    el.classList.remove("pulse");
    // Força reflow pra animação poder rodar de novo mesmo em cliques seguidos
    void el.offsetWidth;
    el.classList.add("pulse");
  });
}

/* --- Monta a mensagem e abre o Whatsapp com o pedido pré-preenchido --- */
function montarMensagemWhatsapp() {
  if (carrinho.length === 0) return "";

  const linhas = carrinho.map(
    (linha) =>
      `• ${linha.qtd}x ${linha.nome} (${rotuloVariante(linha.variante)}) — R$ ${formatarPreco(linha.preco * linha.qtd)}`
  );

  const texto = [
    "Olá! Quero fazer o seguinte pedido na Brasa Smash:",
    "",
    ...linhas,
    "",
    `Total: R$ ${formatarPreco(calcularTotalCarrinho())}`,
    "",
    "Aguardo confirmação e o tempo estimado de entrega. Obrigado!",
  ].join("\n");

  return texto;
}

function enviarPedidoWhatsapp() {
  const mensagem = montarMensagemWhatsapp();
  if (!mensagem) return;

  const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, "_blank", "noopener");
}

/* --- Liga os botões fixos do carrinho (header, flutuante, overlay, fechar, enviar) --- */
function inicializarCarrinho() {
  const cartToggle = document.getElementById("cartToggle");
  const cartFloat = document.getElementById("cartFloat");
  const cartClose = document.getElementById("cartClose");
  const cartOverlay = document.getElementById("cartOverlay");
  const cartEnviar = document.getElementById("cartEnviar");

  if (cartToggle) cartToggle.addEventListener("click", abrirCarrinho);
  if (cartFloat) cartFloat.addEventListener("click", abrirCarrinho);
  if (cartClose) cartClose.addEventListener("click", fecharCarrinho);
  if (cartOverlay) cartOverlay.addEventListener("click", fecharCarrinho);
  if (cartEnviar) cartEnviar.addEventListener("click", enviarPedidoWhatsapp);

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") fecharCarrinho();
  });

  renderizarCarrinho();
}

/* -------------------------------------------------------------
   INICIALIZAÇÃO
------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  renderizarCardapio("burgers");
  inicializarTabs();
  inicializarHeaderScroll();
  inicializarMenuMobile();
  inicializarContadores();
  inicializarCarrinho();

  const anoEl = document.getElementById("year");
  if (anoEl) anoEl.textContent = new Date().getFullYear();
});