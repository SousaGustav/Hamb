/* =============================================================
   BRASA SMASH — script.js
   Organização: 1) dados do cardápio  2) renderização das comandas
   3) tabs  4) header no scroll  5) menu mobile  6) contador animado
   Tudo em vanilla JS, sem dependências.
   ============================================================= */

/* -------------------------------------------------------------
   1) DADOS DO CARDÁPIO
   Cada item tem número de comanda, nome, descrição e preço(s).
   "double" é opcional — quando existe, mostramos as duas colunas.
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

/* -------------------------------------------------------------
   2) RENDERIZAÇÃO DAS COMANDAS (tickets)
------------------------------------------------------------- */
function formatarPreco(valor) {
  return valor.toFixed(2).replace(".", ",");
}

function criarTicket(item) {
  const precosHTML = item.double
    ? `
      <div class="ticket__prices">
        <span class="ticket__price-label">Único</span>
        <span class="ticket__price-value">R$ ${formatarPreco(item.single)}</span>
      </div>
      <div class="ticket__prices" style="margin-top:6px;">
        <span class="ticket__price-label">Duplo</span>
        <span class="ticket__price-value">R$ ${formatarPreco(item.double)}</span>
      </div>
    `
    : `
      <div class="ticket__prices">
        <span class="ticket__price-label">Preço</span>
        <span class="ticket__price-value">R$ ${formatarPreco(item.single)}</span>
      </div>
    `;

  return `
    <article class="ticket">
      <span class="ticket__number">Nº ${item.num}</span>
      <h3 class="ticket__name">${item.nome}</h3>
      <p class="ticket__desc">${item.desc}</p>
      <hr class="ticket__rule">
      ${precosHTML}
    </article>
  `;
}

function renderizarCardapio(categoria) {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;
  const itens = CARDAPIO[categoria] || [];
  grid.innerHTML = itens.map(criarTicket).join("");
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

/* -------------------------------------------------------------
   INICIALIZAÇÃO
------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  renderizarCardapio("burgers");
  inicializarTabs();
  inicializarHeaderScroll();
  inicializarMenuMobile();
  inicializarContadores();

  const anoEl = document.getElementById("year");
  if (anoEl) anoEl.textContent = new Date().getFullYear();
});