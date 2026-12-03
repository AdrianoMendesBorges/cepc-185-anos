// =====================================================================
// ACESSIBILIDADE: tamanho da letra e alto contraste
// Usado pelas duas páginas. A escolha do visitante fica guardada no
// navegador (localStorage) e vale também quando ele muda de página.
// =====================================================================
(() => {
  const html = document.documentElement;
  const contraste = document.getElementById("btn-contraste");
  const MINIMO = 13, PADRAO = 16, MAXIMO = 21;

  function ler(chave) {
    try { return localStorage.getItem(chave); } catch { return null; }
  }
  function guardar(chave, valor) {
    try { localStorage.setItem(chave, valor); } catch { /* navegação privada: segue sem guardar */ }
  }

  let tamanho = Number(ler("cepc-fonte")) || PADRAO;

  function mudarFonte(novo) {
    tamanho = Math.min(MAXIMO, Math.max(MINIMO, novo));
    html.style.fontSize = tamanho === PADRAO ? "" : `${tamanho}px`;
    guardar("cepc-fonte", tamanho);
  }
  function mudarContraste(ativo) {
    document.body.classList.toggle("alto-contraste", ativo);
    contraste?.setAttribute("aria-pressed", String(ativo));
    guardar("cepc-contraste", ativo ? "sim" : "nao");
  }

  mudarFonte(tamanho);
  mudarContraste(ler("cepc-contraste") === "sim");

  document.getElementById("btn-aumentar-fonte")?.addEventListener("click", () => mudarFonte(tamanho + 1));
  document.getElementById("btn-diminuir-fonte")?.addEventListener("click", () => mudarFonte(tamanho - 1));
  contraste?.addEventListener("click", () => mudarContraste(!document.body.classList.contains("alto-contraste")));
})();
