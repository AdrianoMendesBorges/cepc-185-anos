document.addEventListener("DOMContentLoaded", () => {
  iniciarMenuHistoria();
  carregarHistoria();
});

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
  const slug = params.get("slug");
  // Endereço errado ou incompleto: avisa, em vez de abrir a história de outra pessoa
  const dados = (slug && Object.hasOwn(historias, slug)) ? historias[slug] : {
    categoria: "Memória & Legado do CEPC",
    titulo: "História não encontrada",
    subtitulo: "O endereço pode estar incompleto ou ter mudado.",
    paragrafos: ["Use os botões abaixo para escolher uma história do portal."]
  };

  document.title = `${dados.titulo} | CEPC 185 Anos`;

  const categoriaEl = document.getElementById("historia-categoria");
  const tituloEl = document.getElementById("historia-titulo");
  const subtituloEl = document.getElementById("historia-subtitulo");
  const paragrafosEl = document.getElementById("historia-paragrafos");

  if (categoriaEl) categoriaEl.textContent = dados.categoria;
  if (tituloEl) tituloEl.textContent = dados.titulo;
  if (subtituloEl) subtituloEl.textContent = dados.subtitulo;

  const figuraEl = document.getElementById("historia-figura");
  const fotoEl = document.getElementById("historia-foto");
  if (figuraEl && fotoEl && dados.imagem) {
    fotoEl.src = dados.imagem;
    fotoEl.alt = dados.titulo;
    document.getElementById("historia-legenda").textContent = dados.legenda;
    figuraEl.hidden = false;
  }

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
