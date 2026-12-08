/* ============ Proclama — páginas da segunda leva ============ */
(() => {
  "use strict";
  const P = window.Proclama;
  const { escapar, linhas, guardar, cabecalhoPagina, mostrarRota, DIAS, longa, media, lerMissas } = P.ui;
  const C = window.Calendario;
  const T = window.CONTEUDO;
  const T2 = window.CONTEUDO2;
  const $ = (s) => document.querySelector(s);
  const curta = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short" });
  const fmt = (d) => curta.format(d).replace(".", "");
  const hoje0 = () => C.deISO(C.iso(new Date()));
  const dataSel = () => C.deISO(P.dataAtual());

  const svg = (corpo, tam = 40) =>
    `<svg viewBox="0 0 48 48" width="${tam}" height="${tam}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${corpo}</svg>`;

  const marcarVersiculos = (html) =>
    html.replace(/(^|[\s“”"(\[—–.,;:!?]|&quot;|&#39;)(\d{1,3})(?=[^\d\s,.;:)\]ªº°\-–/])/g, '$1<sup class="v">$2</sup>');
  const paragrafos = (t) => String(t ?? "").split(/\n+/).filter((p) => p.trim())
    .map((p) => `<p>${marcarVersiculos(escapar(p.trim()))}</p>`).join("");

  /* =========================================================
     Cálculos compartilhados
     ========================================================= */
  function periodoNovena(nov, ano) {
    let inicio;
    if (nov.regra.fixa) inicio = new Date(ano, nov.regra.fixa[0] - 1, nov.regra.fixa[1]);
    else inicio = C.somar(C.pascoa(ano), nov.regra.pascoa);
    return { inicio, fim: C.somar(inicio, 8) };
  }
  // Próxima ocorrência (ou a que está em andamento) a partir de uma data
  function proximaNovena(nov, dt) {
    for (const ano of [dt.getFullYear() - 1, dt.getFullYear(), dt.getFullYear() + 1]) {
      const p = periodoNovena(nov, ano);
      if (p.fim >= dt) return { ...p, emAndamento: p.inicio <= dt, dia: C.diasEntre(p.inicio, dt) + 1 };
    }
    return null;
  }
  function novenasDoDia(dt) {
    return T2.novenas.map((n) => ({ n, p: proximaNovena(n, dt) })).filter((x) => x.p && x.p.emAndamento);
  }

  // Jejum e abstinência (normas para o Brasil)
  function penitenciaDoDia(dt) {
    const y = dt.getFullYear();
    const P0 = C.pascoa(y);
    const cinzas = C.somar(P0, -46);
    const sextaSanta = C.somar(P0, -2);
    const iso = C.iso(dt);
    if (iso === C.iso(cinzas)) return { tipo: "jejum", texto: "Jejum e abstinência" };
    if (iso === C.iso(sextaSanta)) return { tipo: "jejum", texto: "Jejum e abstinência" };
    if (dt.getDay() !== 5) return null;
    const info = C.infoDia(dt);
    if (info.celebracao && info.celebracao.grau === "S") return null; // solenidade dispensa
    if (dt > cinzas && dt < P0) return { tipo: "abstinencia", texto: "Abstinência de carne" };
    return { tipo: "sexta", texto: "Sexta-feira: dia de penitência" };
  }

  /* =========================================================
     Modo Missa
     ========================================================= */
  let wakeLock = null;
  async function alternarTelaAcesa(botao) {
    try {
      if (wakeLock) { await wakeLock.release(); wakeLock = null; }
      else if ("wakeLock" in navigator) {
        wakeLock = await navigator.wakeLock.request("screen");
        wakeLock.addEventListener("release", () => { wakeLock = null; atualizarBotaoTela(); });
      } else {
        alert("Este navegador não permite manter a tela acesa. Ajuste o tempo de bloqueio do celular.");
      }
    } catch { wakeLock = null; }
    atualizarBotaoTela(botao);
  }
  function atualizarBotaoTela() {
    const b = $("#btn-tela");
    if (!b) return;
    b.textContent = wakeLock ? "Tela sempre acesa: ligada" : "Manter a tela acesa";
    b.classList.toggle("ligado", !!wakeLock);
  }
  document.addEventListener("visibilitychange", async () => {
    if (document.visibilityState === "visible" && document.body.dataset.pagina === "missa" && wakeLock === null && $("#btn-tela")?.dataset.querAcesa === "1") {
      try { wakeLock = await navigator.wakeLock.request("screen"); atualizarBotaoTela(); } catch { /* */ }
    }
  });
  document.addEventListener("proclama:rota", (e) => {
    if (e.detail.rota !== "missa" && wakeLock) { wakeLock.release(); wakeLock = null; }
    document.body.classList.toggle("modo-missa", e.detail.rota === "missa");
  });

  const QUEM = { p: "Padre", t: "Todos" };
  function falas(parte, titulo) {
    const it = T.ordinario.find((s) => s.parte === parte)?.itens.find((i) => i.titulo === titulo);
    if (!it) return "";
    return it.falas.map(([q, txt]) => q === "r"
      ? `<p class="fala-rubrica">${escapar(txt)}</p>`
      : `<p class="fala fala-${q}"><span class="fala-quem">${QUEM[q]}</span>${escapar(txt)}</p>`).join("");
  }
  const gesto = (g) => `<span class="gesto gesto-${g}" title="${escapar(T2.gestos[g].sentido)}">${T2.gestos[g].nome}</span>`;

  function paginaMissa() {
    const iso = P.dataAtual();
    const dt = C.deISO(iso);
    const lit = P.liturgia;
    const topo = cabecalhoPagina("Modo Missa", lit ? escapar(lit.liturgia) : "Carregando…",
      `${longa.format(dt)}. Tudo na ordem da celebração, com as posturas da assembleia.`)
      + `<div class="missa-controles">
          <button class="btn-secundario" id="btn-tela">Manter a tela acesa</button>
          <a class="btn-secundario" href="#/gestos">Entenda os gestos</a>
        </div>`;
    if (!lit) return topo + `<div class="carregando"><span></span><span></span><span></span></div>`;

    const tempo = C.tempoDaData(dt);
    const titulo = lit.liturgia || "";
    const domingo = dt.getDay() === 0;
    const solene = /Solenidade/i.test(titulo);
    const temGloria = solene || /Festa/i.test(titulo) || (domingo && !["advento", "quaresma"].includes(tempo.id));
    const temCreio = domingo || solene;
    const L = lit.leituras;
    const ant = lit.antifonas || {};
    const ora = lit.oracoes || {};

    const leitura = (item, fecho, quem = "Leitor") => item ? `<p class="leitura-ref">${escapar(item.referencia)}</p>
      <h3 class="missa-leitura-titulo">${escapar(item.titulo || "")}</h3>${paragrafos(item.texto)}
      <p class="fala fala-p"><span class="fala-quem">${quem}</span>${fecho[0]}</p>
      <p class="fala fala-t"><span class="fala-quem">Todos</span>${fecho[1]}</p>` : "";
    const salmo = L.salmo?.[0];

    const passos = [
      ["Ritos iniciais", [
        ["pe", "Entrada", (ant.entrada ? `<p class="antifona"><strong>Antífona:</strong> ${escapar(ant.entrada)}</p>` : "<p class=\"fala-rubrica\">Canto de entrada.</p>") + falas("Ritos iniciais", "Saudação")],
        ["pe", "Ato penitencial", falas("Ritos iniciais", "Ato penitencial") + falas("Ritos iniciais", "Senhor, tende piedade (Kyrie)")],
        temGloria && ["pe", "Glória", falas("Ritos iniciais", "Glória")],
        ["pe", "Oração do dia", `<p class="fala fala-p"><span class="fala-quem">Padre</span>Oremos. ${escapar(ora.coleta || "")}</p><p class="fala fala-t"><span class="fala-quem">Todos</span>Amém.</p>`],
      ]],
      ["Liturgia da Palavra", [
        ["sentado", "Primeira leitura", leitura(L.primeiraLeitura?.[0], ["Palavra do Senhor.", "Graças a Deus."])],
        salmo && ["sentado", "Salmo responsorial", `<p class="leitura-ref">${escapar(salmo.referencia)}</p>
          <div class="refrao"><strong>R.</strong> ${escapar(salmo.refrao)}</div>
          ${String(salmo.texto || "").split(/\n+/).filter(Boolean).map((l) => `<p class="estrofe">${escapar(l)}</p>`).join("")}`],
        L.segundaLeitura?.length && ["sentado", "Segunda leitura", leitura(L.segundaLeitura[0], ["Palavra do Senhor.", "Graças a Deus."])],
        ["pe", "Evangelho", `<p class="fala-rubrica">Aclamação ao Evangelho (Aleluia${tempo.id === "quaresma" ? " — na Quaresma, outra aclamação" : ""}). Todos se levantam.</p>`
          + falas("Liturgia da Palavra", "Evangelho").split("<p class=\"fala-rubrica\">Ao fim:</p>")[0]
          + `<p class="fala-rubrica">${escapar(T2.gestos.cruz.sentido)}</p>`
          + leitura(L.evangelho?.[0], ["Palavra da Salvação.", "Glória a vós, Senhor."], "Padre")],
        ["sentado", "Homilia", `<p class="fala-rubrica">O padre ou o diácono explica a Palavra. Depois, um breve silêncio.</p>`],
        temCreio && ["pe", "Profissão de fé", falas("Liturgia da Palavra", "Profissão de fé (Creio)")],
        ["pe", "Oração dos fiéis", falas("Liturgia da Palavra", "Oração dos fiéis")],
      ]],
      ["Liturgia Eucarística", [
        ["sentado", "Apresentação das oferendas", `<p class="fala-rubrica">Canto das oferendas. Momento da coleta.</p>` + falas("Liturgia Eucarística", "Apresentação das oferendas").replace("<p class=\"fala fala-p\"><span class=\"fala-quem\">Padre</span>Orai", "<p class=\"fala-rubrica\">Todos se levantam.</p><p class=\"fala fala-p\"><span class=\"fala-quem\">Padre</span>Orai")],
        ["pe", "Oração sobre as oferendas", `<p class="fala fala-p"><span class="fala-quem">Padre</span>${escapar(ora.oferendas || "")}</p><p class="fala fala-t"><span class="fala-quem">Todos</span>Amém.</p>`],
        ["pe", "Prefácio e Santo", falas("Liturgia Eucarística", "Prefácio") + falas("Liturgia Eucarística", "Santo")],
        ["joelhos", "Oração Eucarística", `<p class="fala-rubrica">O padre invoca o Espírito Santo sobre o pão e o vinho e repete as palavras de Jesus na Última Ceia. Na elevação, olhe para a hóstia e o cálice e adore em silêncio (pode-se dizer interiormente: “Meu Senhor e meu Deus!”).</p>`],
        ["pe", "Mistério da fé", `<p class="fala-rubrica">Todos se levantam.</p>` + falas("Liturgia Eucarística", "Mistério da fé") + falas("Liturgia Eucarística", "Doxologia final")],
      ]],
      ["Rito da Comunhão", [
        ["pe", "Pai-Nosso e paz", falas("Rito da Comunhão", "Pai-Nosso") + falas("Rito da Comunhão", "Rito da paz") + `<p class="fala-rubrica">${escapar(T2.gestos.paz.sentido)}</p>`],
        ["pe", "Cordeiro de Deus", falas("Rito da Comunhão", "Cordeiro de Deus") + `<p class="fala-rubrica">Em muitas comunidades, ajoelha-se depois do Cordeiro de Deus.</p>`],
        ["pe", "Comunhão", falas("Rito da Comunhão", "Comunhão") + (ant.comunhao ? `<p class="antifona"><strong>Antífona da comunhão:</strong> ${escapar(ant.comunhao)}</p>` : "")
          + `<p class="fala-rubrica">Depois de comungar, um tempo de oração pessoal em silêncio, sentado ou de joelhos. Quem não comunga pode fazer a <a href="#/oracoes">comunhão espiritual</a>.</p>`],
        ["pe", "Oração depois da comunhão", `<p class="fala fala-p"><span class="fala-quem">Padre</span>Oremos. ${escapar(ora.comunhao || "")}</p><p class="fala fala-t"><span class="fala-quem">Todos</span>Amém.</p>`],
      ]],
      ["Ritos finais", [
        ["pe", "Bênção e envio", falas("Ritos finais", "Bênção e despedida")],
      ]],
    ];

    return topo + passos.map(([parte, itens]) => `<section class="cartao missa-parte">
        <h2>${parte}</h2>
        ${itens.filter(Boolean).map(([g, t, html]) => `<div class="missa-passo">
          <div class="missa-passo-topo"><h3>${t}</h3>${gesto(g)}</div>${html}</div>`).join("")}
      </section>`).join("")
      + `<p class="nota">Partes como Glória e Creio aparecem conforme o dia. Os cantos e alguns textos podem variar na sua comunidade.</p>`;
  }
  function ligarMissa() {
    const b = $("#btn-tela");
    if (!b) return;
    atualizarBotaoTela();
    b.addEventListener("click", () => {
      b.dataset.querAcesa = wakeLock ? "0" : "1";
      alternarTelaAcesa(b);
    });
  }

  /* =========================================================
     Gestos
     ========================================================= */
  function paginaGestos() {
    const momentos = [
      ["pe", "Do início da Missa até a oração do dia"],
      ["sentado", "Primeira leitura, salmo e segunda leitura"],
      ["pe", "Da aclamação ao Evangelho até o fim do Evangelho"],
      ["sentado", "Homilia"],
      ["pe", "Creio e oração dos fiéis"],
      ["sentado", "Apresentação das oferendas"],
      ["pe", "Do “Orai, irmãos e irmãs” até o Santo"],
      ["joelhos", "Da invocação do Espírito Santo até o “Mistério da fé” (consagração)"],
      ["pe", "Do “Mistério da fé” até o Cordeiro de Deus"],
      ["sentado", "Após a comunhão, em oração (ou de joelhos)"],
      ["pe", "Oração depois da comunhão, bênção e envio"],
    ];
    return cabecalhoPagina("Acompanhar a Missa", "Gestos da Missa",
      "Na liturgia, o corpo também reza. As posturas unem a assembleia e expressam o que acontece em cada momento.")
      + `<section class="cartao"><h2>Quando ficar de pé, sentar ou ajoelhar</h2>
          <ol class="linha-gestos">${momentos.map(([g, t]) => `<li>${gesto(g)}<span>${t}</span></li>`).join("")}</ol>
          <p class="nota">Siga o costume da sua comunidade e as orientações do padre. Quem tem dificuldade física pode permanecer sentado.</p></section>`
      + `<section class="cartao"><h2>O sentido de cada gesto</h2>
          ${Object.values(T2.gestos).map((g) => `<div class="ord-item"><h3>${g.nome}</h3><p>${g.sentido}</p></div>`).join("")}
          <div class="ord-item"><h3>Genuflexão</h3><p>Dobrar o joelho direito até o chão ao passar diante do sacrário: um gesto de adoração a Jesus presente na Eucaristia.</p></div>
          <div class="ord-item"><h3>Bater no peito</h3><p>No “por minha culpa”, do Confesso: sinal de arrependimento sincero.</p></div>
          <div class="ord-item"><h3>Silêncio</h3><p>Também é parte da liturgia: depois das leituras, da homilia e da comunhão, para que a Palavra ecoe por dentro.</p></div>
        </section>`;
  }

  /* =========================================================
     Para leitores
     ========================================================= */
  function paginaLeitor() {
    const nomes = Object.entries(T2.pronuncias).sort((a, b) => a[0].localeCompare(b[0], "pt"));
    return cabecalhoPagina("Acompanhar a Missa", "Para quem proclama",
      "Ser leitor é emprestar a voz para que Deus fale ao seu povo. Algumas dicas para proclamar bem a Palavra.")
      + `<section class="cartao"><h2>Dicas de proclamação</h2><ol class="passos">${T2.dicasLeitor.map((d) => `<li>${d}</li>`).join("")}</ol></section>`
      + `<section class="cartao"><h2>Na página da liturgia</h2>
          <p>Em cada leitura há um botão <strong>Ouvir</strong>, para escutar o texto em voz alta enquanto você treina, e a <strong>duração estimada</strong> da leitura. Os nomes difíceis que aparecerem no texto são listados com a pronúncia.</p>
          <button class="btn-primario" data-dia="${P.dataAtual()}">Abrir as leituras de ${media.format(dataSel())}</button></section>`
      + `<section class="cartao"><h2>Pronúncia de nomes bíblicos</h2>
          <p class="nota">A sílaba mais forte está em maiúsculas.</p>
          <input type="search" class="campo busca" id="busca-nomes" placeholder="Buscar nome…" aria-label="Buscar nome">
          <dl class="pronuncias" id="lista-nomes">${nomes.map(([n, p]) => `<div data-termo="${escapar(n.toLowerCase())}"><dt>${n}</dt><dd>${p}</dd></div>`).join("")}</dl>
        </section>`;
  }
  function ligarLeitor() {
    $("#busca-nomes")?.addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      document.querySelectorAll("#lista-nomes > div").forEach((d) => (d.hidden = q && !d.dataset.termo.includes(q)));
    });
  }

  /* =========================================================
     Novenas
     ========================================================= */
  function paginaNovenas() {
    const h = hoje0();
    const lista = T2.novenas.map((n) => ({ n, p: proximaNovena(n, h) }))
      .sort((a, b) => (b.p.emAndamento - a.p.emAndamento) || (a.p.inicio - b.p.inicio));
    return cabecalhoPagina("Rezar", "Novenas",
      "Nove dias de oração em preparação para uma festa, como os apóstolos que rezaram com Maria à espera do Espírito Santo. As datas são calculadas automaticamente.")
      + lista.map(({ n, p }) => {
        const faltam = C.diasEntre(h, p.inicio);
        const status = p.emAndamento
          ? `<span class="selo">hoje: ${p.dia}º dia</span>`
          : `<span class="novena-quando">começa ${faltam === 1 ? "amanhã" : `em ${faltam} dias`}</span>`;
        return `<details class="cartao novena ${p.emAndamento ? "cartao-destaque" : ""}" ${p.emAndamento ? "open" : ""}>
          <summary><span class="novena-nome">${n.nome}</span>
            <span class="novena-datas">${fmt(p.inicio)} a ${fmt(p.fim)} · ${status}</span></summary>
          <p>${n.intro}</p>
          <p class="nota">Festa: ${n.festa}</p>
          <h3 class="subtitulo">Oração da novena</h3>
          <div class="oracao">${linhas(n.oracao)}</div>
          ${n.dias ? `<h3 class="subtitulo">Tema de cada dia</h3><ol class="dias-novena">${n.dias.map((d, i) =>
            `<li class="${p.emAndamento && p.dia === i + 1 ? "dia-atual" : ""}">${d}</li>`).join("")}</ol>` : ""}
          <p class="nota">Como rezar: a oração acima, seguida de um Pai-Nosso, uma Ave-Maria e um Glória, todos os nove dias.</p>
        </details>`;
      }).join("");
  }

  /* =========================================================
     Via-Sacra e Terço da Misericórdia
     ========================================================= */
  function paginaViaSacra() {
    const V = T2.viaSacra;
    return cabecalhoPagina("Rezar", "Via-Sacra",
      "O caminho da cruz: acompanhar Jesus da condenação ao sepulcro, em 14 estações. É rezada especialmente nas sextas-feiras da Quaresma e na Sexta-feira Santa.")
      + `<section class="cartao"><h2>Em cada estação</h2>
          <p class="fala fala-p"><span class="fala-quem">Guia</span>${V.antes}</p>
          <p class="fala fala-t"><span class="fala-quem">Todos</span>${V.resposta}</p>
          <p class="fala-rubrica">Lê-se o título, faz-se a meditação, reza-se um Pai-Nosso, uma Ave-Maria e um Glória.</p></section>`
      + `<section class="cartao"><ol class="misterios">${V.estacoes.map(([t, m], i) =>
          `<li><span class="mist-num">${i + 1}</span><span><strong>${t}</strong><br><span class="meditacao">${m}</span></span></li>`).join("")}</ol>
          <p class="nota">${V.final}</p></section>`;
  }

  function paginaMisericordia() {
    const M = T2.misericordia;
    const agora = new Date();
    const hora = agora.getHours() === 15;
    return cabecalhoPagina("Rezar", "Terço da Misericórdia", M.intro)
      + (hora ? `<section class="cartao cartao-destaque"><p class="rotulo">Agora</p><h2>É a Hora da Misericórdia</h2><p>Jesus, eu confio em vós!</p></section>` : "")
      + `<section class="cartao"><h2>Como rezar</h2><ol class="passos">${M.passos.map((p) => `<li>${p}</li>`).join("")}</ol></section>`
      + `<section class="cartao"><h2>Lembrete das 15h</h2>
          <p>Entre 15h e 16h, a página da liturgia mostra um aviso da Hora da Misericórdia. Para um alarme diário, use o relógio do celular.</p></section>`;
  }

  /* =========================================================
     Minhas intenções
     ========================================================= */
  const lerIntencoes = () => guardar.ler("intencoes") || [];
  let filtroIntencoes = "abertas";
  function paginaIntencoes() {
    const todas = lerIntencoes();
    const abertas = todas.filter((i) => !i.atendida);
    const atendidas = todas.filter((i) => i.atendida);
    const lista = filtroIntencoes === "abertas" ? abertas : atendidas;
    return cabecalhoPagina("Rezar", "Minhas intenções",
      "Os pedidos que você leva à oração e à Missa. Quando sentir que foi atendido, marque e agradeça. Fica salvo só neste navegador.")
      + `<section class="cartao"><form id="form-intencao" class="formulario form-inline">
          <input class="campo" name="texto" required maxlength="200" placeholder="Ex.: pela saúde da minha mãe" aria-label="Nova intenção">
          <button class="btn-primario" type="submit">Adicionar</button></form></section>`
      + `<div class="filtros" role="tablist">
          <button class="aba" data-filtro="abertas" aria-selected="${filtroIntencoes === "abertas"}">Rezando (${abertas.length})</button>
          <button class="aba" data-filtro="atendidas" aria-selected="${filtroIntencoes === "atendidas"}">Graças alcançadas (${atendidas.length})</button></div>`
      + (lista.length
        ? `<ul class="lista-intencoes">${lista.map((i) => `<li class="cartao">
            <div><p class="intencao-texto">${escapar(i.texto)}</p>
            <small>desde ${fmt(C.deISO(i.criada))}${i.atendida ? ` · alcançada em ${fmt(C.deISO(i.atendida))}` : ""}</small></div>
            <div class="intencao-acoes">
              <button class="btn-secundario btn-pequeno" data-atender="${i.id}">${i.atendida ? "Voltar a rezar" : "Graça alcançada"}</button>
              <button class="btn-remover" data-remover-int="${i.id}" aria-label="Remover">✕</button></div></li>`).join("")}</ul>`
        : `<section class="cartao vazio"><p>${filtroIntencoes === "abertas" ? "Nenhuma intenção por enquanto." : "Quando uma intenção for atendida, ela aparece aqui."}</p></section>`);
  }
  function ligarIntencoes() {
    $("#form-intencao")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const texto = new FormData(e.target).get("texto").trim();
      if (!texto) return;
      guardar.salvar("intencoes", [{ id: Date.now().toString(36), texto, criada: C.iso(new Date()), atendida: null }, ...lerIntencoes()]);
      mostrarRota();
    });
    document.querySelectorAll("[data-filtro]").forEach((b) => b.addEventListener("click", () => { filtroIntencoes = b.dataset.filtro; mostrarRota(); }));
    document.querySelectorAll("[data-atender]").forEach((b) => b.addEventListener("click", () => {
      guardar.salvar("intencoes", lerIntencoes().map((i) => i.id === b.dataset.atender ? { ...i, atendida: i.atendida ? null : C.iso(new Date()) } : i));
      mostrarRota();
    }));
    document.querySelectorAll("[data-remover-int]").forEach((b) => b.addEventListener("click", () => {
      if (!confirm("Remover esta intenção?")) return;
      guardar.salvar("intencoes", lerIntencoes().filter((i) => i.id !== b.dataset.removerInt));
      mostrarRota();
    }));
  }

  /* =========================================================
     Sacramentos e objetos da igreja
     ========================================================= */
  function paginaSacramentos() {
    const grupos = [...new Set(T2.sacramentos.map((s) => s.grupo))];
    return cabecalhoPagina("Aprender", "Os sete sacramentos",
      "Sinais visíveis da graça de Deus, instituídos por Cristo e confiados à Igreja. Acompanham toda a vida do cristão.")
      + grupos.map((g) => `<h2 class="pag-secao">${g}</h2>` + T2.sacramentos.filter((s) => s.grupo === g).map((s) =>
        `<section class="cartao"><h2>${s.nome}</h2><p>${s.oque}</p>
          <dl class="ficha"><div><dt>Sinal</dt><dd>${s.sinal}</dd></div><div><dt>Quem celebra</dt><dd>${s.ministro}</dd></div>
          <div><dt>Como se preparar</dt><dd>${s.preparar}</dd></div></dl></section>`).join("")).join("");
  }
  function paginaIgreja() {
    return cabecalhoPagina("Aprender", "Objetos e lugares da igreja",
      "Tudo na igreja tem um sentido. Conhecer os objetos ajuda a participar melhor da celebração.")
      + `<div class="grade-igreja">${T2.igreja.map((o) => `<section class="cartao item-igreja">
          <div class="icone-igreja">${svg(o.svg, 44)}</div><div><h3>${o.nome}</h3><p>${o.desc}</p></div></section>`).join("")}</div>`;
  }

  /* =========================================================
     Plano de leitura da Bíblia (1 ano)
     ========================================================= */
  const CAPITULOS = window.BIBLIA.flatMap((l) => Array.from({ length: l.c }, (_, i) => [l.a, i + 1]));
  function trechoDoDia(n) { // n = 0..364
    const N = CAPITULOS.length;
    const ini = Math.floor((n * N) / 365), fim = Math.floor(((n + 1) * N) / 365);
    const caps = CAPITULOS.slice(ini, fim);
    const grupos = [];
    caps.forEach(([a, c]) => {
      const g = grupos[grupos.length - 1];
      if (g && g.a === a) g.fim = c; else grupos.push({ a, ini: c, fim: c });
    });
    return grupos.map((g) => (g.ini === g.fim ? `${g.a} ${g.ini}` : `${g.a} ${g.ini}–${g.fim}`)).join("; ");
  }
  function paginaPlano() {
    const plano = guardar.ler("plano") || { inicio: null, lidos: [] };
    if (!plano.inicio) {
      return cabecalhoPagina("Aprender", "A Bíblia em um ano",
        `Ler a Bíblia inteira (os ${window.BIBLIA.length} livros do cânon católico, ${CAPITULOS.length} capítulos) em 365 dias, com cerca de 3 a 4 capítulos por dia — uns 15 minutos.`)
        + `<section class="cartao"><h2>Começar o plano</h2>
            <p>O plano começa hoje e vai do Gênesis ao Apocalipse. Se perder um dia, é só continuar de onde parou: o importante é a constância.</p>
            <button class="btn-primario" id="iniciar-plano">Começar hoje</button></section>`;
    }
    const inicio = C.deISO(plano.inicio);
    const diaHoje = Math.min(364, Math.max(0, C.diasEntre(inicio, hoje0())));
    const lidos = new Set(plano.lidos);
    const pct = Math.round((lidos.size / 365) * 100);
    const proximoNaoLido = [...Array(365).keys()].find((i) => !lidos.has(i)) ?? 364;
    const linha = (i) => `<li class="${lidos.has(i) ? "lido" : ""} ${i === diaHoje ? "dia-atual" : ""}">
        <label><input type="checkbox" data-plano="${i}" ${lidos.has(i) ? "checked" : ""}>
        <span class="plano-dia">Dia ${i + 1}</span><span class="plano-ref">${trechoDoDia(i)}</span>
        <small>${fmt(C.somar(inicio, i))}</small></label></li>`;
    const meses = [];
    for (let i = 0; i < 365; i += 30) meses.push([i, Math.min(364, i + 29)]);
    return cabecalhoPagina("Aprender", "A Bíblia em um ano", `Plano iniciado em ${longa.format(inicio)}.`)
      + `<section class="cartao cartao-destaque"><p class="rotulo">Leitura de hoje · dia ${diaHoje + 1}</p>
          <h2>${trechoDoDia(diaHoje)}</h2>
          <div class="tempo-barra" data-cor="verde"><span style="width:${pct}%"></span></div>
          <p class="pag-sub" style="margin-top:8px">${lidos.size} de 365 dias lidos (${pct}%)${proximoNaoLido < diaHoje ? ` · próximo pendente: dia ${proximoNaoLido + 1}` : ""}</p></section>`
      + `<section class="cartao"><h2>Próximos dias</h2><ul class="lista-plano">${[...Array(7).keys()].map((k) => diaHoje + k).filter((i) => i < 365).map(linha).join("")}</ul></section>`
      + `<details class="cartao exame"><summary>Plano completo</summary>${meses.map(([a, b]) =>
          `<h3 class="subtitulo">Dias ${a + 1} a ${b + 1}</h3><ul class="lista-plano">${[...Array(b - a + 1).keys()].map((k) => linha(a + k)).join("")}</ul>`).join("")}</details>`
      + `<p class="nota"><button class="link-discreto" id="reiniciar-plano">Recomeçar o plano</button></p>`;
  }
  function ligarPlano() {
    $("#iniciar-plano")?.addEventListener("click", () => { guardar.salvar("plano", { inicio: C.iso(new Date()), lidos: [] }); mostrarRota(); });
    $("#reiniciar-plano")?.addEventListener("click", () => {
      if (confirm("Recomeçar o plano a partir de hoje? As marcações serão apagadas.")) { guardar.remover("plano"); mostrarRota(); }
    });
    document.querySelectorAll("[data-plano]").forEach((c) => c.addEventListener("change", () => {
      const plano = guardar.ler("plano");
      const lidos = new Set(plano.lidos);
      const i = Number(c.dataset.plano);
      c.checked ? lidos.add(i) : lidos.delete(i);
      plano.lidos = [...lidos];
      guardar.salvar("plano", plano);
      const y = scrollY; mostrarRota(); scrollTo(0, y);
    }));
  }

  /* =========================================================
     Jejum e abstinência
     ========================================================= */
  function paginaJejum() {
    const h = hoje0();
    let y = h.getFullYear();
    if (h > C.pascoa(y)) y++;
    const P0 = C.pascoa(y);
    const cinzas = C.somar(P0, -46);
    const sextas = [];
    for (let d = C.somar(cinzas, 2); d < C.somar(P0, -2); d = C.somar(d, 7)) sextas.push(d);
    return cabecalhoPagina("Viver a fé", "Jejum e abstinência",
      "A penitência nos ajuda a voltar o coração para Deus e a partilhar com quem precisa. O que se economiza no jejum pode virar caridade.")
      + `<section class="cartao"><h2>As regras no Brasil</h2>
          <ul class="lista-simples">
            <li><strong>Jejum</strong> — para quem tem de 18 a 59 anos: fazer só uma refeição completa no dia, podendo tomar algo leve em mais dois momentos.</li>
            <li><strong>Abstinência de carne</strong> — a partir dos 14 anos: não comer carne.</li>
            <li><strong>Quarta-feira de Cinzas e Sexta-feira Santa:</strong> jejum e abstinência.</li>
            <li><strong>Sextas-feiras da Quaresma:</strong> abstinência de carne.</li>
            <li><strong>Demais sextas-feiras do ano:</strong> dia de penitência, em memória da morte de Jesus. No Brasil, a abstinência pode ser trocada por outra forma de penitência: uma oração, uma obra de caridade, deixar algo de que se gosta.</li>
          </ul>
          <p class="nota">Doentes, gestantes, idosos e quem faz trabalho pesado estão dispensados do jejum. Se uma solenidade cair numa sexta-feira, não há abstinência.</p></section>`
      + `<section class="cartao"><h2>Quaresma de ${y}</h2>
          <ul class="lista-datas">
            <li><button data-dia="${C.iso(cinzas)}"><span class="ponto" data-cor="roxo"></span><span><strong>Quarta-feira de Cinzas</strong> — jejum e abstinência<br><small>${longa.format(cinzas)}</small></span></button></li>
            ${sextas.map((s) => `<li><button data-dia="${C.iso(s)}"><span class="ponto" data-cor="roxo"></span><span>Sexta-feira da Quaresma — abstinência<br><small>${longa.format(s)}</small></span></button></li>`).join("")}
            <li><button data-dia="${C.iso(C.somar(P0, -2))}"><span class="ponto" data-cor="vermelho"></span><span><strong>Sexta-feira da Paixão</strong> — jejum e abstinência<br><small>${longa.format(C.somar(P0, -2))}</small></span></button></li>
          </ul></section>`;
  }

  /* =========================================================
     Campanha da Fraternidade e intenção do Papa
     ========================================================= */
  function paginaCampanha() {
    const A = window.AVISOS;
    const h = hoje0();
    const y = h.getFullYear();
    const cinzasProx = C.somar(C.pascoa(y + 1), -46);
    const cfAtual = A.campanhas[y];
    const cfProx = A.campanhas[y + 1];
    const chave = `${y}-${String(h.getMonth() + 1).padStart(2, "0")}`;
    const int = A.intencoes[chave];
    const mesNome = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" }).format(h);
    return cabecalhoPagina("Igreja hoje", "Campanha e intenção do Papa",
      "Para rezar em comunhão com a Igreja no Brasil e no mundo.")
      + `<section class="cartao cartao-destaque"><p class="rotulo">Intenção de oração do Papa · ${mesNome}</p>
          ${int ? `<h2>${int.titulo}</h2><p>${int.texto}</p>` : `<p>A intenção deste mês ainda não foi adicionada ao site.</p>`}
          <p class="nota">Rede Mundial de Oração do Papa. Reze por ela ao longo do mês, por exemplo no oferecimento do dia.</p></section>`
      + `<section class="cartao"><p class="rotulo">Campanha da Fraternidade ${y}</p>
          ${cfAtual ? `<h2>${cfAtual.tema}</h2><p class="pag-sub">Lema: ${cfAtual.lema}</p>${cfAtual.texto ? `<p>${cfAtual.texto}</p>` : ""}` : "<p>Tema não cadastrado.</p>"}
          <p class="nota">A Campanha da Fraternidade é promovida pela CNBB durante a Quaresma, desde 1964, unindo conversão pessoal e compromisso com a sociedade.</p></section>`
      + `<section class="cartao"><p class="rotulo">Campanha da Fraternidade ${y + 1}</p>
          ${cfProx ? `<h2>${cfProx.tema}</h2><p class="pag-sub">Lema: ${cfProx.lema}</p>` : `<p>Começa na Quarta-feira de Cinzas, ${longa.format(cinzasProx)}. O tema ainda não foi adicionado ao site.</p>`}</section>`;
  }

  /* =========================================================
     Minha caminhada
     ========================================================= */
  const lerCaminhada = () => guardar.ler("caminhada") || {};
  let mesCaminhada = null;
  function paginaCaminhada() {
    const reg = lerCaminhada();
    const h = hoje0();
    if (!mesCaminhada) mesCaminhada = { ano: h.getFullYear(), mes: h.getMonth() };
    const { ano, mes } = mesCaminhada;
    const dias = new Date(ano, mes + 1, 0).getDate();
    const conta = (filtro) => Object.entries(reg).filter(([k]) => filtro(k));
    const doMes = conta((k) => k.startsWith(`${ano}-${String(mes + 1).padStart(2, "0")}`));
    const doAno = conta((k) => k.startsWith(`${ano}-`));
    const soma = (lista, c) => lista.filter(([, v]) => v[c]).length;
    // sequência de dias seguidos com a Palavra
    let seq = 0;
    for (let d = h; reg[C.iso(d)]?.p; d = C.somar(d, -1)) seq++;
    const nomeMes = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" }).format(new Date(ano, mes, 1));
    let grade = ["D", "S", "T", "Q", "Q", "S", "S"].map((s) => `<span class="cal-semana">${s}</span>`).join("");
    for (let i = 0; i < new Date(ano, mes, 1).getDay(); i++) grade += "<span></span>";
    for (let d = 1; d <= dias; d++) {
      const iso = C.iso(new Date(ano, mes, d));
      const r = reg[iso] || {};
      grade += `<button class="cam-dia ${iso === C.iso(h) ? "hoje" : ""}" data-dia="${iso}" title="${d}">
        <span>${d}</span><span class="cam-marcas">${r.m ? '<i class="m"></i>' : ""}${r.t ? '<i class="t"></i>' : ""}${r.p ? '<i class="p"></i>' : ""}</span></button>`;
    }
    return cabecalhoPagina("Meu espaço", "Minha caminhada",
      "Um registro simples e só seu: marque, na página da liturgia, quando foi à Missa, rezou o Terço ou leu a Palavra. Não é para cobrar, é para perceber os passos.")
      + `<section class="cartao"><div class="numeros">
          <div><strong>${soma(doMes, "m")}</strong><span>Missas no mês</span></div>
          <div><strong>${soma(doMes, "t")}</strong><span>Terços no mês</span></div>
          <div><strong>${soma(doMes, "p")}</strong><span>Dias com a Palavra</span></div>
          <div><strong>${seq}</strong><span>Dias seguidos com a Palavra</span></div></div>
          <p class="nota">No ano de ${ano}: ${soma(doAno, "m")} missas, ${soma(doAno, "t")} terços e ${soma(doAno, "p")} dias com a Palavra.</p></section>`
      + `<section class="cartao"><div class="cal-cabecalho">
          <button class="btn-mini" id="cam-ant" aria-label="Mês anterior">‹</button><span class="cal-mes">${nomeMes}</span>
          <button class="btn-mini" id="cam-seg" aria-label="Próximo mês">›</button></div>
          <div class="cal-grade cam-grade">${grade}</div>
          <p class="cal-legenda"><span><i class="m"></i> Missa</span><span><i class="t"></i> Terço</span><span><i class="p"></i> Palavra</span></p></section>`;
  }
  function ligarCaminhada() {
    $("#cam-ant")?.addEventListener("click", () => { mesCaminhada.mes--; if (mesCaminhada.mes < 0) { mesCaminhada.mes = 11; mesCaminhada.ano--; } mostrarRota(); });
    $("#cam-seg")?.addEventListener("click", () => { mesCaminhada.mes++; if (mesCaminhada.mes > 11) { mesCaminhada.mes = 0; mesCaminhada.ano++; } mostrarRota(); });
  }

  /* =========================================================
     Exportar para a agenda (.ics)
     ========================================================= */
  const icsData = (d) => C.iso(d).replace(/-/g, "");
  const icsTexto = (s) => String(s).replace(/[\\;,]/g, (c) => "\\" + c).replace(/\n/g, "\\n");
  function montarICS(eventos) {
    const agora = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Proclama//Liturgia//PT-BR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      ...eventos.flatMap((e, i) => ["BEGIN:VEVENT", `UID:proclama-${e.uid || i}@proclama`, `DTSTAMP:${agora}`, ...e.linhas, "END:VEVENT"]),
      "END:VCALENDAR"].join("\r\n");
  }
  function baixar(nome, conteudo) {
    const url = URL.createObjectURL(new Blob([conteudo], { type: "text/calendar;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: nome });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
  function icsCelebracoes() {
    const ano = C.anoDaData(hoje0());
    const lista = [...ano.celebracoes, ...C.anoLiturgico(ano.inicioAno + 1).celebracoes];
    return montarICS(lista.map((c) => ({
      uid: C.iso(c.dia) + "-" + c.nome.replace(/\W+/g, ""),
      linhas: [`DTSTART;VALUE=DATE:${icsData(c.dia)}`, `DTEND;VALUE=DATE:${icsData(C.somar(c.dia, 1))}`,
        `SUMMARY:${icsTexto(c.nome)}`, "TRANSP:TRANSPARENT"],
    })));
  }
  function icsMissas() {
    const BY = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
    const h = hoje0();
    return montarICS(lerMissas().map((m) => {
      const dia = m.dia === "todos" ? h : C.somar(h, (Number(m.dia) - h.getDay() + 7) % 7);
      const [hh, mm] = m.hora.split(":");
      const ini = `${icsData(dia)}T${hh}${mm}00`;
      const fimD = new Date(dia); fimD.setHours(Number(hh) + 1, Number(mm));
      const fim = `${icsData(fimD)}T${String(fimD.getHours()).padStart(2, "0")}${mm}00`;
      return {
        uid: "missa-" + m.id,
        linhas: [`DTSTART:${ini}`, `DTEND:${fim}`,
          m.dia === "todos" ? "RRULE:FREQ=DAILY" : `RRULE:FREQ=WEEKLY;BYDAY=${BY[Number(m.dia)]}`,
          `SUMMARY:${icsTexto("Missa — " + m.igreja)}`,
          ...(m.endereco ? [`LOCATION:${icsTexto(m.endereco)}`] : []),
          ...(m.obs ? [`DESCRIPTION:${icsTexto(m.obs)}`] : [])],
      };
    }));
  }
  function paginaAgenda() {
    const qtdMissas = lerMissas().length;
    return cabecalhoPagina("Meu espaço", "Exportar para a agenda",
      "Baixe um arquivo de calendário (.ics) e importe no Google Agenda, no calendário do iPhone ou no Outlook.")
      + `<section class="cartao"><h2>Solenidades e festas</h2>
          <p>Todas as celebrações do ano litúrgico atual e do próximo (Natal, Cinzas, Páscoa, Pentecostes, Aparecida…), como eventos de dia inteiro.</p>
          <button class="btn-primario" id="ics-festas">Baixar calendário litúrgico</button></section>`
      + `<section class="cartao"><h2>Minhas missas</h2>
          ${qtdMissas ? `<p>Os ${qtdMissas} horários cadastrados, repetindo toda semana.</p><button class="btn-primario" id="ics-missas">Baixar meus horários</button>`
            : `<p>Você ainda não cadastrou horários. <a href="#/missas">Cadastrar agora</a>.</p>`}</section>`
      + `<section class="cartao"><h2>Como importar</h2><ul class="lista-simples">
          <li><strong>Google Agenda (no computador):</strong> Configurações › Importar e exportar › Importar › escolha o arquivo.</li>
          <li><strong>iPhone:</strong> abra o arquivo baixado (no app Arquivos ou no e-mail) e toque em “Adicionar todos”.</li>
          <li><strong>Android:</strong> abra o arquivo e escolha o app de agenda, ou importe pelo Google Agenda no computador.</li>
        </ul><p class="nota">Importar de novo pode duplicar os eventos. Se mudar seus horários, apague os antigos na agenda antes.</p></section>`;
  }
  function ligarAgenda() {
    $("#ics-festas")?.addEventListener("click", () => baixar("proclama-calendario-liturgico.ics", icsCelebracoes()));
    $("#ics-missas")?.addEventListener("click", () => baixar("proclama-minhas-missas.ics", icsMissas()));
  }

  /* =========================================================
     Registro
     ========================================================= */
  P.extras = { novenasDoDia, penitenciaDoDia, lerCaminhada, gesto };
  P.registrarPaginas({
    missa: { titulo: "Modo Missa", render: paginaMissa, depois: ligarMissa, dinamica: true },
    gestos: { titulo: "Gestos da Missa", render: paginaGestos },
    leitor: { titulo: "Para quem proclama", render: paginaLeitor, depois: ligarLeitor },
    novenas: { titulo: "Novenas", render: paginaNovenas },
    "via-sacra": { titulo: "Via-Sacra", render: paginaViaSacra },
    misericordia: { titulo: "Terço da Misericórdia", render: paginaMisericordia },
    intencoes: { titulo: "Minhas intenções", render: paginaIntencoes, depois: ligarIntencoes },
    sacramentos: { titulo: "Os sete sacramentos", render: paginaSacramentos },
    igreja: { titulo: "Objetos e lugares da igreja", render: paginaIgreja },
    plano: { titulo: "A Bíblia em um ano", render: paginaPlano, depois: ligarPlano },
    jejum: { titulo: "Jejum e abstinência", render: paginaJejum },
    campanha: { titulo: "Campanha e intenção do Papa", render: paginaCampanha },
    caminhada: { titulo: "Minha caminhada", render: paginaCaminhada, depois: ligarCaminhada },
    agenda: { titulo: "Exportar para a agenda", render: paginaAgenda, depois: ligarAgenda },
  });
})();
