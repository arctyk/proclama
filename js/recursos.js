/* ============ Proclama — ferramentas na página da liturgia ============ */
(() => {
  "use strict";
  const P = window.Proclama;
  const { escapar, guardar } = P.ui;
  const C = window.Calendario;
  const T2 = window.CONTEUDO2;
  const $ = (s) => document.querySelector(s);

  const limpar = (t) => String(t || "")
    .replace(/(^|[\s“”"(\[—–.,;:!?])(\d{1,3})(?=[^\d\s,.;:)\]ªº°\-–/])/g, "$1")
    .replace(/[ \t]+/g, " ").trim();

  let leituraAtual = null; // { aba, itens }

  /* =========================================================
     Barra de ferramentas da leitura
     ========================================================= */
  function textoParaOuvir() {
    if (!leituraAtual?.itens?.[0]) return "";
    const it = leituraAtual.itens[0];
    if (leituraAtual.aba === "salmo") {
      const estrofes = String(it.texto || "").split(/\n+/).map((l) => limpar(l.replace(/^[–-]\s*/, "")));
      return [`Salmo responsorial.`, `Refrão: ${it.refrao}`, ...estrofes.flatMap((e) => [e, it.refrao])].join("\n");
    }
    const fecho = leituraAtual.aba === "evangelho" ? "Palavra da Salvação." : "Palavra do Senhor.";
    return `${it.titulo || ""}.\n${limpar(it.texto)}\n${fecho}`;
  }

  const minutos = (texto) => {
    const palavras = texto.split(/\s+/).filter(Boolean).length;
    const min = palavras / 120; // ritmo de proclamação: ~2 palavras por segundo
    return min < 1 ? "menos de 1 min" : `cerca de ${Math.round(min)} min`;
  };

  function nomesNoTexto(texto) {
    return Object.entries(T2.pronuncias).filter(([n]) => new RegExp(`(^|[^\\p{L}])${n}([^\\p{L}]|$)`, "u").test(texto));
  }

  function montarFerramentas() {
    if (!leituraAtual?.itens?.length) return;
    const el = $("#leitura");
    const it = leituraAtual.itens[0];
    const texto = textoParaOuvir();
    const livro = window.livroDaReferencia(it.referencia);
    const nomes = nomesNoTexto(it.texto || "");

    const barra = document.createElement("div");
    barra.className = "barra-leitura";
    barra.innerHTML = `
      <button class="chip-acao" id="btn-ouvir" ${"speechSynthesis" in window ? "" : "hidden"}>▶ Ouvir</button>
      <button class="chip-acao" id="btn-compartilhar">Compartilhar</button>
      <button class="chip-acao" id="btn-imagem" title="Selecione um trecho antes para usá-lo na imagem">Imagem</button>
      <span class="tempo-leitura" title="Tempo estimado para proclamar">⏱ ${minutos(texto)}</span>`;
    el.prepend(barra);

    const extras = document.createElement("div");
    extras.className = "extras-leitura";
    extras.innerHTML =
      (livro ? `<details class="detalhe-leitura"><summary>Sobre o livro: ${escapar(livro.n)}</summary><p>${livro.x}</p></details>` : "")
      + (nomes.length ? `<details class="detalhe-leitura"><summary>Pronúncia de nomes (${nomes.length})</summary>
          <dl class="pronuncias">${nomes.map(([n, p]) => `<div><dt>${n}</dt><dd>${p}</dd></div>`).join("")}</dl>
          <p class="nota">Dicas para leitores na página <a href="#/leitor">Para quem proclama</a>.</p></details>` : "");
    if (extras.innerHTML) el.append(extras);

    $("#btn-ouvir").addEventListener("click", alternarOuvir);
    $("#btn-compartilhar").addEventListener("click", compartilhar);
    $("#btn-imagem").addEventListener("click", gerarImagem);
  }

  /* ---------- Ouvir ---------- */
  let falando = false;
  function pararOuvir() {
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    falando = false;
    const b = $("#btn-ouvir");
    if (b) b.textContent = "▶ Ouvir";
  }
  function alternarOuvir() {
    if (falando) { pararOuvir(); return; }
    const texto = textoParaOuvir();
    if (!texto) return;
    const vozes = speechSynthesis.getVoices();
    const voz = vozes.find((v) => v.lang === "pt-BR") || vozes.find((v) => v.lang?.startsWith("pt"));
    speechSynthesis.cancel();
    // Frases separadas: alguns navegadores cortam textos longos
    const partes = texto.split(/(?<=[.!?”])\s+|\n+/).filter((p) => p.trim());
    partes.forEach((p, i) => {
      const u = new SpeechSynthesisUtterance(p);
      u.lang = "pt-BR";
      if (voz) u.voice = voz;
      u.rate = 0.92;
      if (i === partes.length - 1) u.onend = pararOuvir;
      speechSynthesis.speak(u);
    });
    falando = true;
    $("#btn-ouvir").textContent = "■ Parar";
  }

  /* ---------- Compartilhar ---------- */
  const linkDoDia = () => {
    const u = new URL(location.href);
    u.hash = "";
    u.search = "?data=" + P.dataAtual();
    return u.toString();
  };
  function trechoSelecionado() {
    const sel = window.getSelection?.();
    if (!sel || sel.isCollapsed) return "";
    const no = sel.anchorNode && (sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement);
    return no && no.closest("#leitura") ? limpar(sel.toString()) : "";
  }
  function trechoPadrao() {
    const it = leituraAtual.itens[0];
    if (leituraAtual.aba === "salmo") return it.refrao;
    const frases = limpar(it.texto).split(/(?<=[.!?”])\s+/);
    let t = "";
    for (const f of frases) { if ((t + " " + f).length > 260) break; t = (t + " " + f).trim(); }
    return t || frases[0].slice(0, 260) + "…";
  }
  async function compartilhar() {
    const it = leituraAtual.itens[0];
    const trecho = trechoSelecionado() || trechoPadrao();
    const texto = `“${trecho}”\n— ${it.referencia}\n\n${P.liturgia?.liturgia || "Liturgia do dia"}\nLiturgia completa no Proclama: ${linkDoDia()}`;
    if (navigator.share) {
      try { await navigator.share({ title: "Proclama — Liturgia do dia", text: texto }); return; } catch (e) { if (e.name === "AbortError") return; }
    }
    window.open("https://wa.me/?text=" + encodeURIComponent(texto), "_blank", "noopener");
  }

  /* ---------- Imagem do versículo ---------- */
  async function gerarImagem() {
    const it = leituraAtual.itens[0];
    const trecho = trechoSelecionado() || trechoPadrao();
    const W = 1080, H = 1350;
    const cv = Object.assign(document.createElement("canvas"), { width: W, height: H });
    const g = cv.getContext("2d");
    const cor = getComputedStyle(document.body).getPropertyValue("--destaque").trim() || "#a37f2c";
    // fundo
    g.fillStyle = "#f7f3ec"; g.fillRect(0, 0, W, H);
    g.fillStyle = cor; g.fillRect(0, 0, W, 18); g.fillRect(0, H - 18, W, 18);
    g.globalAlpha = 0.12; g.font = "bold 420px Georgia, serif"; g.fillStyle = cor; g.fillText("“", 60, 420); g.globalAlpha = 1;
    // texto
    await document.fonts?.ready;
    let tamanho = trecho.length > 220 ? 50 : trecho.length > 140 ? 58 : 66;
    const quebrar = (txt, larg) => {
      g.font = `italic ${tamanho}px "Source Serif 4", Georgia, serif`;
      const pal = txt.split(" "); const ls = []; let l = "";
      pal.forEach((p) => { const t = l ? l + " " + p : p; if (g.measureText(t).width > larg && l) { ls.push(l); l = p; } else l = t; });
      if (l) ls.push(l);
      return ls;
    };
    let ls = quebrar(trecho, W - 200);
    while (ls.length * tamanho * 1.4 > 820 && tamanho > 32) { tamanho -= 4; ls = quebrar(trecho, W - 200); }
    const alt = ls.length * tamanho * 1.4;
    let y = (H - alt) / 2 - 40;
    g.fillStyle = "#2a2420"; g.textAlign = "center";
    ls.forEach((l) => { y += tamanho * 1.4; g.fillText(l, W / 2, y); });
    g.font = `600 40px "Source Serif 4", Georgia, serif`; g.fillStyle = cor;
    g.fillText(it.referencia, W / 2, y + 100);
    g.font = `600 44px "Cormorant Garamond", Georgia, serif`; g.fillStyle = "#6b6058";
    g.fillText("✠ Proclama", W / 2, H - 80);

    const blob = await new Promise((r) => cv.toBlob(r, "image/png"));
    const arquivo = new File([blob], `proclama-${P.dataAtual()}.png`, { type: "image/png" });
    if (navigator.canShare?.({ files: [arquivo] })) {
      try { await navigator.share({ files: [arquivo], title: it.referencia }); return; } catch (e) { if (e.name === "AbortError") return; }
    }
    const url = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement("a"), { href: url, download: arquivo.name });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  /* =========================================================
     Avisos do dia (novena, penitência, Via-Sacra, Hora da Misericórdia)
     ========================================================= */
  function renderizarAvisos(iso) {
    const dt = C.deISO(iso);
    const avisos = [];
    P.extras.novenasDoDia(dt).forEach(({ n, p }) =>
      avisos.push(`<a class="aviso" href="#/novenas">${p.dia}º dia da ${n.nome}</a>`));
    const pen = P.extras.penitenciaDoDia(dt);
    if (pen) avisos.push(`<a class="aviso" href="#/jejum">${pen.texto}</a>`);
    if (pen && pen.tipo !== "sexta") avisos.push(`<a class="aviso" href="#/via-sacra">Via-Sacra</a>`);
    const agora = new Date();
    if (iso === C.iso(agora) && agora.getHours() === 15) avisos.push(`<a class="aviso aviso-forte" href="#/misericordia">Hora da Misericórdia</a>`);
    $("#avisos-dia").innerHTML = avisos.join("");
  }
  // reavalia a Hora da Misericórdia a cada 5 minutos
  setInterval(() => renderizarAvisos(P.dataAtual()), 5 * 60 * 1000);

  /* =========================================================
     Minha caminhada (marcas do dia)
     ========================================================= */
  const MARCAS = [["m", "Fui à Missa"], ["t", "Rezei o Terço"], ["p", "Li a Palavra"]];
  function renderizarCaminhada(iso) {
    const r = P.extras.lerCaminhada()[iso] || {};
    $("#caminhada-dia").innerHTML = MARCAS.map(([k, t]) =>
      `<button class="chip-marca" data-marca="${k}" aria-pressed="${!!r[k]}">${r[k] ? "✓ " : ""}${t}</button>`).join("")
      + `<a class="link-discreto" href="#/caminhada">Minha caminhada ›</a>`;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-marca]");
    if (!b) return;
    const iso = P.dataAtual();
    const reg = P.extras.lerCaminhada();
    const dia = { ...(reg[iso] || {}) };
    dia[b.dataset.marca] = dia[b.dataset.marca] ? 0 : 1;
    if (!dia.m && !dia.t && !dia.p) delete reg[iso]; else reg[iso] = dia;
    guardar.salvar("caminhada", reg);
    renderizarCaminhada(iso);
  });

  /* =========================================================
     Eventos
     ========================================================= */
  document.addEventListener("proclama:leitura", (e) => {
    pararOuvir();
    leituraAtual = e.detail;
    montarFerramentas();
  });
  document.addEventListener("proclama:data", (e) => {
    pararOuvir();
    renderizarAvisos(e.detail.iso);
    renderizarCaminhada(e.detail.iso);
  });
  document.addEventListener("proclama:rota", pararOuvir);

  renderizarAvisos(P.dataAtual());
  renderizarCaminhada(P.dataAtual());
  // Se a liturgia já tiver sido desenhada antes deste script carregar
  if (P.liturgia && !$(".barra-leitura")) {
    const aba = $(".aba[aria-selected='true']")?.dataset.aba;
    if (aba) { leituraAtual = { aba, itens: P.liturgia.leituras[aba] || [] }; montarFerramentas(); }
  }

  /* =========================================================
     App no celular (funciona sem internet)
     Não é ativado em localhost para não atrapalhar o desenvolvimento.
     ========================================================= */
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  if ("serviceWorker" in navigator && !local && location.protocol === "https:") {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
