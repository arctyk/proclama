/* ============ Proclama — lógica do site ============ */
(() => {
  "use strict";

  const API = "https://liturgia.up.railway.app/v2/";
  const ARQUIVO_REFLEXOES = "reflexoes.json";

  const $ = (sel) => document.querySelector(sel);
  const el = {
    dataExtenso: $("#data-extenso"),
    seletor: $("#seletor-data"),
    anterior: $("#dia-anterior"),
    seguinte: $("#dia-seguinte"),
    hoje: $("#ir-hoje"),
    cor: $("#cor"),
    corNome: $("#cor-nome"),
    titulo: $("#titulo-liturgia"),
    abas: $("#abas"),
    leitura: $("#leitura"),
    reflexao: $("#reflexao"),
    reflexaoTitulo: $("#reflexao-titulo"),
    reflexaoTexto: $("#reflexao-texto"),
    reflexaoAutor: $("#reflexao-autor"),
    oracoes: $("#oracoes"),
    oracoesConteudo: $("#oracoes-conteudo"),
  };

  /* ---------- Armazenamento seguro ---------- */
  const guardar = {
    ler(chave) { try { return JSON.parse(localStorage.getItem(chave)); } catch { return null; } },
    salvar(chave, valor) { try { localStorage.setItem(chave, JSON.stringify(valor)); } catch { /* sem armazenamento */ } },
  };

  /* ---------- Datas ---------- */
  const paraISO = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const deISO = (s) => {
    const [a, m, d] = s.split("-").map(Number);
    return new Date(a, m - 1, d);
  };
  const hojeISO = () => paraISO(new Date());
  const somarDias = (iso, n) => {
    const d = deISO(iso);
    d.setDate(d.getDate() + n);
    return paraISO(d);
  };
  const formatoExtenso = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  /* ---------- Texto ---------- */
  const escapar = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Transforma os números de versículo grudados no texto ("10E ele…") em sobrescritos.
  const marcarVersiculos = (htmlSeguro) =>
    htmlSeguro.replace(
      /(^|[\s“”"(\[—–.,;:!?]|&quot;|&#39;)(\d{1,3})(?=[^\d\s,.;:)\]ªº°\-–/])/g,
      '$1<sup class="v">$2</sup>'
    );

  const paragrafos = (texto) =>
    String(texto ?? "")
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => `<p>${marcarVersiculos(escapar(p))}</p>`)
      .join("");

  /* ---------- Estado ---------- */
  let dataAtual = hojeISO();
  let abaAtual = "primeiraLeitura";
  let liturgiaAtual = null;
  let reflexoes = null;
  let requisicao = 0;

  const ABAS = [
    { id: "primeiraLeitura", nome: "1ª Leitura" },
    { id: "salmo", nome: "Salmo" },
    { id: "segundaLeitura", nome: "2ª Leitura" },
    { id: "evangelho", nome: "Evangelho" },
  ];

  /* ---------- Busca de dados ---------- */
  async function buscarLiturgia(iso) {
    const cache = guardar.ler("liturgia:" + iso);
    if (cache) return cache;

    const [ano, mes, dia] = iso.split("-");
    const resp = await fetch(`${API}?dia=${dia}&mes=${mes}&ano=${ano}`);
    if (!resp.ok) throw new Error("Falha ao buscar a liturgia (" + resp.status + ")");
    const dados = await resp.json();
    if (!dados || !dados.leituras) throw new Error("Resposta inesperada da API");
    guardar.salvar("liturgia:" + iso, dados);
    return dados;
  }

  async function carregarReflexoes() {
    if (reflexoes) return reflexoes;
    try {
      const resp = await fetch(ARQUIVO_REFLEXOES, { cache: "no-cache" });
      reflexoes = resp.ok ? await resp.json() : {};
    } catch {
      reflexoes = {};
    }
    return reflexoes;
  }

  /* ---------- Renderização ---------- */
  function renderizarData() {
    const d = deISO(dataAtual);
    const extenso = formatoExtenso.format(d);
    el.dataExtenso.textContent = extenso.charAt(0).toUpperCase() + extenso.slice(1);
    el.seletor.value = dataAtual;
    el.hoje.hidden = dataAtual === hojeISO();
  }

  function renderizarCabecalho(lit) {
    el.titulo.textContent = lit.liturgia || "Liturgia do dia";
    const cor = (lit.cor || "").trim();
    el.corNome.textContent = cor ? `Cor litúrgica: ${cor}` : "";
    el.cor.hidden = !cor;
    const chave = cor
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .split(/[\s/]/)[0];
    document.body.dataset.cor = chave || "branco";
  }

  function abasDisponiveis(lit) {
    return ABAS.filter((a) => Array.isArray(lit.leituras[a.id]) && lit.leituras[a.id].length);
  }

  function renderizarAbas(lit) {
    const disponiveis = abasDisponiveis(lit);
    if (!disponiveis.some((a) => a.id === abaAtual)) abaAtual = disponiveis[0]?.id;
    el.abas.innerHTML = disponiveis
      .map(
        (a) =>
          `<button class="aba" role="tab" data-aba="${a.id}" aria-selected="${a.id === abaAtual}">${a.nome}</button>`
      )
      .join("");
  }

  function htmlLeitura(item, tipo) {
    const ref = `<p class="leitura-ref">${escapar(item.referencia)}</p>`;

    if (tipo === "salmo") {
      const estrofes = String(item.texto || "")
        .split(/\n+/)
        .filter((l) => l.trim())
        .map((l) => `<p class="estrofe">${escapar(l.trim())}</p>`)
        .join("");
      return `${ref}<h2>Salmo Responsorial</h2>
        <div class="refrao"><strong>R.</strong> ${escapar(item.refrao)}</div>
        ${estrofes}`;
    }

    const fecho =
      tipo === "evangelho"
        ? `<p class="fecho">— Palavra da Salvação.<br><strong>— Glória a vós, Senhor.</strong></p>`
        : `<p class="fecho">— Palavra do Senhor.<br><strong>— Graças a Deus.</strong></p>`;

    let aclamacao = "";
    if (tipo === "evangelho" && liturgiaAtual?.leituras?.aclamacao) {
      aclamacao = `<p class="aclamacao">${escapar(liturgiaAtual.leituras.aclamacao)}</p>`;
    }

    return `${ref}<h2>${escapar(item.titulo || "")}</h2>${aclamacao}${paragrafos(item.texto)}${fecho}`;
  }

  function renderizarLeitura() {
    const lit = liturgiaAtual;
    if (!lit) return;
    const itens = lit.leituras[abaAtual] || [];
    el.leitura.innerHTML = itens
      .map((item, i) =>
        i === 0 ? htmlLeitura(item, abaAtual) : `<div class="opcao-alt">${htmlLeitura(item, abaAtual)}</div>`
      )
      .join("");
    el.abas.querySelectorAll(".aba").forEach((b) =>
      b.setAttribute("aria-selected", String(b.dataset.aba === abaAtual))
    );
    document.dispatchEvent(new CustomEvent("proclama:leitura", { detail: { aba: abaAtual, itens } }));
  }

  function renderizarOracoes(lit) {
    const partes = [];
    const ant = lit.antifonas || {};
    const ora = lit.oracoes || {};
    const bloco = (titulo, texto) => texto && partes.push(`<h3>${titulo}</h3>${paragrafos(texto)}`);

    bloco("Antífona de entrada", ant.entrada);
    bloco("Oração do dia (Coleta)", ora.coleta);
    bloco("Sobre as oferendas", ora.oferendas);
    bloco("Antífona da comunhão", ant.comunhao);
    bloco("Depois da comunhão", ora.comunhao);
    (ora.extras || []).forEach((x) => x && x.texto && bloco(escapar(x.titulo || "Oração"), x.texto));

    el.oracoesConteudo.innerHTML = partes.join("");
    el.oracoes.hidden = partes.length === 0;
  }

  function renderizarReflexao(lit) {
    const r = reflexoes?.[dataAtual];
    el.reflexao.hidden = false;

    if (r && r.texto) {
      el.reflexao.classList.remove("vazia");
      el.reflexaoTitulo.textContent = r.titulo || "Para meditar";
      el.reflexaoTexto.innerHTML = String(r.texto)
        .split(/\n\s*\n/)
        .map((p) => `<p>${escapar(p.trim())}</p>`)
        .join("");
      el.reflexaoAutor.textContent = r.autor ? `— ${r.autor}` : "";
      return;
    }

    // Sem reflexão escrita para o dia: um roteiro simples de Lectio Divina.
    const ev = lit?.leituras?.evangelho?.[0];
    el.reflexao.classList.add("vazia");
    el.reflexaoTitulo.textContent = "Rezar com o Evangelho";
    el.reflexaoTexto.innerHTML = `
      <p>Ainda não há uma reflexão escrita para este dia. Que tal rezar com a Palavra${
        ev ? ` (<strong>${escapar(ev.referencia)}</strong>)` : ""
      }?</p>
      <ol>
        <li><strong>Leitura</strong> — Leia o Evangelho devagar, mais de uma vez.</li>
        <li><strong>Meditação</strong> — Qual palavra ou frase tocou seu coração?</li>
        <li><strong>Oração</strong> — O que você quer dizer a Deus a partir dela?</li>
        <li><strong>Contemplação</strong> — Fique alguns instantes em silêncio, na presença do Senhor.</li>
      </ol>`;
    el.reflexaoAutor.textContent = "";
  }

  function mostrarCarregando() {
    el.titulo.textContent = "Carregando a liturgia…";
    el.cor.hidden = true;
    el.abas.innerHTML = "";
    el.leitura.innerHTML = `<div class="carregando"><span></span><span></span><span></span></div>`;
    el.reflexao.hidden = true;
    el.oracoes.hidden = true;
  }

  function mostrarErro(msg) {
    el.titulo.textContent = "Não foi possível carregar";
    el.leitura.innerHTML = `<div class="erro">
      <p>${escapar(msg)}</p>
      <p>Verifique sua conexão e tente novamente.</p>
      <button id="tentar-novamente">Tentar novamente</button>
    </div>`;
    $("#tentar-novamente").addEventListener("click", () => irPara(dataAtual));
  }

  /* ---------- Navegação ---------- */
  async function irPara(iso) {
    dataAtual = iso;
    window.Proclama.liturgia = null;
    const id = ++requisicao;

    const url = new URL(location.href);
    if (iso === hojeISO()) url.searchParams.delete("data");
    else url.searchParams.set("data", iso);
    history.replaceState(null, "", url);

    renderizarData();
    mostrarCarregando();
    document.dispatchEvent(new CustomEvent("proclama:data", { detail: { iso } }));

    try {
      const [lit] = await Promise.all([buscarLiturgia(iso), carregarReflexoes()]);
      if (id !== requisicao) return; // o usuário já mudou de dia
      liturgiaAtual = lit;
      window.Proclama.liturgia = lit;
      renderizarCabecalho(lit);
      renderizarAbas(lit);
      renderizarLeitura();
      renderizarReflexao(lit);
      renderizarOracoes(lit);
      document.dispatchEvent(new CustomEvent("proclama:liturgia", { detail: { iso, lit } }));
    } catch (e) {
      if (id !== requisicao) return;
      console.error(e);
      mostrarErro(e.message);
    }
  }

  /* ---------- Preferências (letra e tema) ---------- */
  let escala = Number(guardar.ler("escala")) || 1;
  const aplicarEscala = () => document.documentElement.style.setProperty("--escala", escala);

  const temaSalvo = guardar.ler("tema");
  if (temaSalvo) document.documentElement.dataset.theme = temaSalvo;
  aplicarEscala();

  $("#fonte-maior").addEventListener("click", () => {
    escala = Math.min(1.6, +(escala + 0.1).toFixed(2));
    aplicarEscala();
    guardar.salvar("escala", escala);
  });
  $("#fonte-menor").addEventListener("click", () => {
    escala = Math.max(0.8, +(escala - 0.1).toFixed(2));
    aplicarEscala();
    guardar.salvar("escala", escala);
  });
  $("#tema").addEventListener("click", () => {
    const atual =
      document.documentElement.dataset.theme ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const novo = atual === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = novo;
    guardar.salvar("tema", novo);
  });

  /* ---------- Eventos ---------- */
  el.anterior.addEventListener("click", () => irPara(somarDias(dataAtual, -1)));
  el.seguinte.addEventListener("click", () => irPara(somarDias(dataAtual, 1)));
  el.hoje.addEventListener("click", () => irPara(hojeISO()));
  el.seletor.addEventListener("change", () => el.seletor.value && irPara(el.seletor.value));
  el.dataExtenso.addEventListener("click", () => el.seletor.showPicker?.());

  el.abas.addEventListener("click", (e) => {
    const b = e.target.closest(".aba");
    if (!b) return;
    abaAtual = b.dataset.aba;
    renderizarLeitura();
  });

  document.addEventListener("keydown", (e) => {
    if (e.target.matches("input, textarea, select")) return;
    if (document.querySelector("#vista-liturgia")?.hidden) return;
    if (e.key === "ArrowLeft") el.anterior.click();
    if (e.key === "ArrowRight") el.seguinte.click();
  });

  window.Proclama = { irPara, liturgia: null, dataAtual: () => dataAtual };

  /* ---------- Início ---------- */
  const param = new URLSearchParams(location.search).get("data");
  irPara(param && /^\d{4}-\d{2}-\d{2}$/.test(param) ? param : hojeISO());
})();
