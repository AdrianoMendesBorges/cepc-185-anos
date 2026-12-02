document.addEventListener("DOMContentLoaded", () => {
  iniciarAcessibilidadeHistoria();
  iniciarMenuHistoria();
  carregarHistoria();
});

function iniciarAcessibilidadeHistoria() {
  const html = document.documentElement;
  const aumentar = document.getElementById("btn-aumentar-fonte");
  const diminuir = document.getElementById("btn-diminuir-fonte");
  const contraste = document.getElementById("btn-contraste");
  let tamanho = 16;

  aumentar?.addEventListener("click", () => {
    if (tamanho < 21) html.style.fontSize = `${++tamanho}px`;
  });
  diminuir?.addEventListener("click", () => {
    if (tamanho > 13) html.style.fontSize = `${--tamanho}px`;
  });
  contraste?.addEventListener("click", () => {
    const ativo = document.body.classList.toggle("alto-contraste");
    contraste.setAttribute("aria-pressed", String(ativo));
  });
}

function iniciarMenuHistoria() {
  const botao = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav-principal");
  if (!botao || !nav) return;

  botao.addEventListener("click", () => {
    const aberto = nav.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", String(aberto));
    botao.setAttribute("aria-label", aberto ? "Fechar menu de navegação" : "Abrir menu de navegação");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("aberto");
      botao.setAttribute("aria-expanded", "false");
      botao.setAttribute("aria-label", "Abrir menu de navegação");
    });
  });
}

function carregarHistoria() {
  const historias = window.HISTORIAS_CEPC || {};

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("slug") || "gaspar-viana";
  const dados = historias[slug] || historias["gaspar-viana"];

  if (!dados) return;

  document.title = `${dados.titulo} | CEPC 185 Anos`;

  const categoriaEl = document.getElementById("historia-categoria");
  const tituloEl = document.getElementById("historia-titulo");
  const subtituloEl = document.getElementById("historia-subtitulo");
  const paragrafosEl = document.getElementById("historia-paragrafos");

  if (categoriaEl) categoriaEl.textContent = dados.categoria;
  if (tituloEl) tituloEl.textContent = dados.titulo;
  if (subtituloEl) subtituloEl.textContent = dados.subtitulo;

  if (paragrafosEl) {
    paragrafosEl.replaceChildren();
    dados.paragrafos.forEach(item => {
      if (typeof item === "string") {
        const p = document.createElement("p");
        p.textContent = item;
        paragrafosEl.appendChild(p);
      } else if (item && typeof item === "object") {
        if (item.subtitulo) {
          const h3 = document.createElement("h3");
          h3.className = "historia-subsecao-titulo";
          h3.textContent = item.subtitulo;
          paragrafosEl.appendChild(h3);
        }
        if (item.texto) {
          const p = document.createElement("p");
          p.textContent = item.texto;
          paragrafosEl.appendChild(p);
        }
      }
    });
  }
}
