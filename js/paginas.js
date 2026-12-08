/* ============ Proclama — páginas extras e complementos da liturgia do dia ============ */
(() => {
  "use strict";
  const C = window.Calendario;
  const T = window.CONTEUDO;
  const $ = (s) => document.querySelector(s);

  const escapar = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const linhas = (txt) => String(txt).split("\n").map((l) => `<p>${escapar(l)}</p>`).join("");

  const guardar = {
    ler(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
    salvar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
    remover(k) { try { localStorage.removeItem(k); } catch { /* */ } },
    chaves() { try { return Object.keys(localStorage); } catch { return []; } },
  };

  const DIAS = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
  const GRAU = { S: "Solenidade", F: "Festa", M: "Memória", MF: "Memória facultativa" };
  const longa = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const media = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long" });

  let dataSelecionada = C.iso(new Date());

  /* =========================================================
     Navegação entre a liturgia e as páginas
     ========================================================= */
  const abrirDia = (iso) => {
    if (rotaAtual()) {
      history.pushState(null, "", location.pathname + location.search);
      mostrarRota();
    }
    window.Proclama.irPara(iso);
    window.scrollTo(0, 0);
  };
  window.Proclama.abrirDia = abrirDia;

  const rotaAtual = () => location.hash.replace(/^#\/?/, "").split("?")[0];

  /* =========================================================
     Páginas
     ========================================================= */
  const PAGINAS = {
    terco: { titulo: "Santo Terço", render: paginaTerco, dinamica: true },
    ordinario: { titulo: "Ordinário da Missa", render: paginaOrdinario },
    oracoes: { titulo: "Orações", render: paginaOracoes },
    preceitos: { titulo: "Dias de preceito", render: paginaPreceitos },
    exame: { titulo: "Exame de consciência", render: paginaExame },
    glossario: { titulo: "Glossário", render: paginaGlossario },
    missas: { titulo: "Minhas missas", render: paginaMissas, depois: ligarMissas },
    anotacoes: { titulo: "Minhas anotações", render: paginaAnotacoes, depois: ligarAnotacoes },
  };

  function cabecalhoPagina(rotulo, titulo, intro = "") {
    return `<header class="pag-cabecalho">
      <button class="pag-voltar" data-voltar>‹ Liturgia do dia</button>
      <p class="rotulo">${rotulo}</p>
      <h1>${titulo}</h1>
      ${intro ? `<p class="pag-intro">${intro}</p>` : ""}
    </header>`;
  }

  function paginaTerco() {
    const dia = C.deISO(dataSelecionada);
    const chave = T.misteriosPorDia[dia.getDay()];
    const ordem = [chave, ...Object.keys(T.misterios).filter((k) => k !== chave)];
    const bloco = (k, destaque) => {
      const m = T.misterios[k];
      return `<section class="cartao ${destaque ? "cartao-destaque" : ""}">
        ${destaque ? `<p class="rotulo">Para rezar em ${media.format(dia)}</p>` : ""}
        <h2>${m.nome}</h2>
        <p class="pag-sub">Rezados na ${m.dias}</p>
        <ol class="misterios">${m.itens.map(([n, ref], i) =>
          `<li><span class="mist-num">${i + 1}º</span><span><strong>${n}</strong><br><small>${ref}</small></span></li>`).join("")}</ol>
      </section>`;
    };
    return cabecalhoPagina("Rezar", "Santo Terço",
      "O Terço é a contemplação da vida de Jesus com os olhos de Maria. Cada dia da semana tem seus mistérios.")
      + bloco(ordem[0], true)
      + `<section class="cartao"><h2>Como rezar</h2><ol class="passos">${T.comoRezarTerco.map((p) => `<li>${p}</li>`).join("")}</ol>
         <p class="nota">As orações estão na página <a href="#/oracoes">Orações</a>. Por tradição, nos domingos do Advento e do Natal rezam-se os Gozosos, e nos domingos da Quaresma, os Dolorosos.</p></section>`
      + `<h2 class="pag-secao">Os outros mistérios</h2>`
      + ordem.slice(1).map((k) => bloco(k, false)).join("");
  }

  function paginaOrdinario() {
    const quem = { p: "Padre", t: "Todos", r: "" };
    return cabecalhoPagina("Acompanhar a Missa", "Ordinário da Missa",
      "As partes que se repetem em toda Missa, com as respostas do povo em destaque. Textos conforme o Missal Romano em uso no Brasil.")
      + `<nav class="indice">${T.ordinario.map((s, i) => `<a href="#/ordinario" data-ancora="ord-${i}">${s.parte}</a>`).join("")}</nav>`
      + T.ordinario.map((s, i) => `<section class="cartao" id="ord-${i}">
          <h2>${s.parte}</h2>
          ${s.itens.map((it) => `<div class="ord-item">
            <h3>${it.titulo}</h3>
            ${it.nota ? `<p class="nota">${it.nota}</p>` : ""}
            ${it.falas.map(([q, txt]) => q === "r"
              ? `<p class="fala-rubrica">${escapar(txt)}</p>`
              : `<p class="fala fala-${q}"><span class="fala-quem">${quem[q]}</span>${escapar(txt)}</p>`).join("")}
          </div>`).join("")}
        </section>`).join("");
  }

  function paginaOracoes() {
    return cabecalhoPagina("Rezar", "Orações",
      "As orações do dia a dia do cristão católico.")
      + `<nav class="indice">${T.oracoes.map((o) => `<a href="#/oracoes" data-ancora="or-${o.id}">${o.titulo}</a>`).join("")}</nav>`
      + T.oracoes.map((o) => `<section class="cartao oracao" id="or-${o.id}">
          <h2>${o.titulo}</h2>${o.nota ? `<p class="nota">${o.nota}</p>` : ""}${linhas(o.texto)}
        </section>`).join("");
  }

  function datasPreceito(aPartirDe, quantidade) {
    const ano = C.anoDaData(aPartirDe);
    const nomes = /Natal do Senhor|Mãe de Deus|Corpus Christi|Imaculada/;
    return [...ano.celebracoes, ...C.anoLiturgico(ano.inicioAno + 1).celebracoes]
      .filter((c) => nomes.test(c.nome) && c.dia >= aPartirDe && c.dia.getDay() !== 0)
      .slice(0, quantidade);
  }

  function paginaPreceitos() {
    const hoje = C.deISO(C.iso(new Date()));
    const proximas = datasPreceito(hoje, 6);
    return cabecalhoPagina("Viver a fé", "Dias de preceito",
      "Dias em que os católicos são chamados a participar da Missa e, na medida do possível, a se abster de trabalhos que impeçam o descanso e o culto a Deus.")
      + `<section class="cartao">
          <h2>No Brasil</h2>
          <ul class="lista-simples">
            <li><strong>Todos os domingos</strong> — a Missa pode ser a do sábado à tarde (missa vespertina).</li>
            <li><strong>Santa Maria, Mãe de Deus</strong> — 1º de janeiro</li>
            <li><strong>Corpus Christi</strong> — quinta-feira após a Santíssima Trindade</li>
            <li><strong>Imaculada Conceição</strong> — 8 de dezembro</li>
            <li><strong>Natal do Senhor</strong> — 25 de dezembro</li>
          </ul>
          <p class="nota">Epifania, Ascensão, São Pedro e São Paulo, Assunção e Todos os Santos também são de preceito, mas no Brasil são celebrados no domingo.</p>
        </section>
        <section class="cartao">
          <h2>Próximos dias de preceito (além dos domingos)</h2>
          <ul class="lista-datas">${proximas.map((c) =>
            `<li><button data-dia="${C.iso(c.dia)}"><span class="ponto" data-cor="${c.cor}"></span>
              <span><strong>${c.nome}</strong><br><small>${longa.format(c.dia)}</small></span></button></li>`).join("")}</ul>
        </section>
        <section class="cartao">
          <h2>Os cinco mandamentos da Igreja</h2>
          <ol class="passos">
            <li>Participar da Missa nos domingos e festas de preceito.</li>
            <li>Confessar-se ao menos uma vez por ano.</li>
            <li>Comungar ao menos na Páscoa da Ressurreição.</li>
            <li>Jejuar e abster-se de carne nos dias determinados pela Igreja (Quarta-feira de Cinzas e Sexta-feira Santa; abstinência nas sextas da Quaresma).</li>
            <li>Ajudar a Igreja em suas necessidades.</li>
          </ol>
        </section>`;
  }

  function paginaExame() {
    return cabecalhoPagina("Reconciliação", "Exame de consciência",
      "Um roteiro para olhar a própria vida à luz dos Mandamentos, antes da Confissão. Não é uma lista para causar medo, mas um caminho para reconhecer onde precisamos da misericórdia de Deus.")
      + `<section class="cartao"><h2>Antes de começar</h2>
          <p>Peça a luz do Espírito Santo: <em>“Vinde, Espírito Santo, iluminai minha consciência para que eu reconheça meus pecados com sinceridade e confie no vosso perdão.”</em></p></section>`
      + T.exame.map((m, i) => `<details class="cartao exame">
          <summary><span class="mist-num">${i + 1}</span>${m.titulo}</summary>
          <ul>${m.perguntas.map((p) => `<li>${p}</li>`).join("")}</ul>
        </details>`).join("")
      + `<section class="cartao"><h2>Como se confessar</h2><ol class="passos">${T.comoConfessar.map((p) => `<li>${p}</li>`).join("")}</ol>
         <p class="nota">O Ato de Contrição está na página <a href="#/oracoes">Orações</a>.</p></section>`;
  }

  function paginaGlossario() {
    return cabecalhoPagina("Aprender", "Glossário",
      "Palavras que aparecem na Missa e na liturgia, explicadas de forma simples.")
      + `<input type="search" class="campo busca" id="busca-glossario" placeholder="Buscar palavra…" aria-label="Buscar no glossário">
         <dl class="glossario" id="glossario">${T.glossario.map(([t, d]) =>
           `<div data-termo="${escapar((t + " " + d).toLowerCase())}"><dt>${t}</dt><dd>${d}</dd></div>`).join("")}</dl>`;
  }

  /* ---------- Minhas missas ---------- */
  const lerMissas = () => guardar.ler("missas") || [];

  function proximaMissa() {
    const missas = lerMissas();
    if (!missas.length) return null;
    const agora = new Date();
    for (let d = 0; d < 8; d++) {
      const dia = C.somar(new Date(agora.getFullYear(), agora.getMonth(), agora.getDate()), d);
      const doDia = missas
        .filter((m) => m.dia === "todos" || Number(m.dia) === dia.getDay())
        .filter((m) => {
          if (d > 0) return true;
          const [h, mi] = m.hora.split(":").map(Number);
          return h * 60 + mi >= agora.getHours() * 60 + agora.getMinutes();
        })
        .sort((a, b) => a.hora.localeCompare(b.hora));
      if (doDia.length) return { missa: doDia[0], dia, emDias: d };
    }
    return null;
  }

  function paginaMissas() {
    const missas = lerMissas();
    const hoje = new Date().getDay();
    const ordemDias = [...Array(7)].map((_, i) => (hoje + i) % 7);
    const porDia = ordemDias.map((d) => ({
      d,
      lista: missas.filter((m) => m.dia === "todos" || Number(m.dia) === d).sort((a, b) => a.hora.localeCompare(b.hora)),
    })).filter((x) => x.lista.length);

    const prox = proximaMissa();
    const quando = prox ? (prox.emDias === 0 ? "hoje" : prox.emDias === 1 ? "amanhã" : DIAS[prox.dia.getDay()].toLowerCase()) : "";

    return cabecalhoPagina("Minha paróquia", "Minhas missas",
      "Guarde aqui as igrejas e os horários das missas que você frequenta. Os dados ficam salvos só neste navegador.")
      + (prox ? `<section class="cartao cartao-destaque"><p class="rotulo">Próxima missa</p>
          <h2>${quando}, às ${prox.missa.hora.replace(":", "h")}</h2>
          <p>${escapar(prox.missa.igreja)}${prox.missa.endereco ? ` — ${escapar(prox.missa.endereco)}` : ""}</p></section>` : "")
      + (porDia.length
        ? `<section class="cartao"><h2>Horários</h2>${porDia.map(({ d, lista }) => `
            <h3 class="dia-missa">${DIAS[d]}${d === hoje ? " <span class=\"selo\">hoje</span>" : ""}</h3>
            <ul class="lista-missas">${lista.map((m) => `<li>
              <span class="hora">${m.hora.replace(":", "h")}</span>
              <span class="missa-info"><strong>${escapar(m.igreja)}</strong>
                ${m.endereco ? `<small>${escapar(m.endereco)}</small>` : ""}
                ${m.obs ? `<small>${escapar(m.obs)}</small>` : ""}</span>
              <button class="btn-remover" data-remover="${m.id}" aria-label="Remover">✕</button></li>`).join("")}</ul>`).join("")}
          </section>`
        : `<section class="cartao vazio"><p>Nenhuma missa cadastrada ainda. Use o formulário abaixo.</p></section>`)
      + `<section class="cartao"><h2>Adicionar horário</h2>
          <form id="form-missa" class="formulario">
            <label>Igreja / comunidade<input class="campo" name="igreja" required maxlength="80" placeholder="Ex.: Paróquia São José"></label>
            <label>Endereço (opcional)<input class="campo" name="endereco" maxlength="120"></label>
            <div class="form-linha">
              <label>Dia<select class="campo" name="dia">
                ${DIAS.map((n, i) => `<option value="${i}">${n}</option>`).join("")}
                <option value="todos">Todos os dias</option></select></label>
              <label>Horário<input class="campo" type="time" name="hora" required></label>
            </div>
            <label>Observação (opcional)<input class="campo" name="obs" maxlength="80" placeholder="Ex.: missa com crianças, confissões antes"></label>
            <button class="btn-primario" type="submit">Adicionar</button>
          </form></section>`;
  }

  function ligarMissas() {
    $("#form-missa")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const missas = lerMissas();
      missas.push({
        id: Date.now().toString(36),
        igreja: f.get("igreja").trim(),
        endereco: f.get("endereco").trim(),
        dia: f.get("dia"),
        hora: f.get("hora"),
        obs: f.get("obs").trim(),
      });
      guardar.salvar("missas", missas);
      mostrarRota();
      atualizarProximaMissaLateral();
    });
    document.querySelectorAll("[data-remover]").forEach((b) =>
      b.addEventListener("click", () => {
        guardar.salvar("missas", lerMissas().filter((m) => m.id !== b.dataset.remover));
        mostrarRota();
        atualizarProximaMissaLateral();
      })
    );
  }

  /* ---------- Anotações ---------- */
  const chaveNota = (iso) => "nota:" + iso;
  const todasNotas = () =>
    guardar.chaves()
      .filter((k) => k.startsWith("nota:"))
      .map((k) => ({ iso: k.slice(5), texto: guardar.ler(k) || "" }))
      .filter((n) => n.texto.trim())
      .sort((a, b) => b.iso.localeCompare(a.iso));

  function paginaAnotacoes() {
    const notas = todasNotas();
    return cabecalhoPagina("Diário", "Minhas anotações",
      "O que tocou seu coração em cada Missa: uma frase da homilia, uma inspiração, um propósito. Escreva na própria página da liturgia, no fim das leituras. Fica salvo só neste navegador.")
      + (notas.length
        ? `<div class="acoes-pagina"><button class="btn-secundario" id="baixar-notas">Baixar todas (.txt)</button></div>`
          + notas.map((n) => `<section class="cartao nota-item">
              <button class="nota-data" data-dia="${n.iso}">${longa.format(C.deISO(n.iso))} ›</button>
              ${linhas(n.texto)}</section>`).join("")
        : `<section class="cartao vazio"><p>Nenhuma anotação ainda. Abra a liturgia de um dia e use o campo <strong>Minhas anotações</strong>.</p></section>`);
  }

  function ligarAnotacoes() {
    $("#baixar-notas")?.addEventListener("click", () => {
      const txt = todasNotas()
        .map((n) => `${longa.format(C.deISO(n.iso))}\n${"-".repeat(30)}\n${n.texto}\n`)
        .join("\n");
      const url = URL.createObjectURL(new Blob([txt], { type: "text/plain;charset=utf-8" }));
      const a = Object.assign(document.createElement("a"), { href: url, download: "proclama-anotacoes.txt" });
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  /* ---------- Roteador ---------- */
  function mostrarRota() {
    const rota = rotaAtual();
    const pagina = PAGINAS[rota];
    const vistaLit = $("#vista-liturgia");
    const vistaPag = $("#vista-pagina");
    document.body.dataset.pagina = pagina ? rota : "";
    document.dispatchEvent(new CustomEvent("proclama:rota", { detail: { rota: pagina ? rota : "" } }));

    if (pagina) {
      vistaLit.hidden = true;
      vistaPag.hidden = false;
      vistaPag.innerHTML = pagina.render();
      pagina.depois?.();
      document.title = `${pagina.titulo} — Proclama`;
    } else {
      vistaLit.hidden = false;
      vistaPag.hidden = true;
      vistaPag.innerHTML = "";
      document.title = "Proclama — Liturgia Diária";
    }
    document.querySelectorAll(".nav-lateral a").forEach((a) =>
      a.classList.toggle("ativo", (a.getAttribute("href").replace(/^#\/?/, "") || "") === (pagina ? rota : ""))
    );
  }

  window.addEventListener("hashchange", () => {
    mostrarRota();
    window.scrollTo(0, 0);
  });

  // Cliques dentro das páginas
  document.addEventListener("click", (e) => {
    const voltar = e.target.closest("[data-voltar]");
    if (voltar) { abrirDia(dataSelecionada); return; }
    const dia = e.target.closest("[data-dia]");
    if (dia) { abrirDia(dia.dataset.dia); return; }
    const ancora = e.target.closest("[data-ancora]");
    if (ancora) {
      e.preventDefault();
      document.getElementById(ancora.dataset.ancora)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
  document.addEventListener("input", (e) => {
    if (e.target.id !== "busca-glossario") return;
    const q = e.target.value.trim().toLowerCase();
    document.querySelectorAll("#glossario > div").forEach((d) => (d.hidden = q && !d.dataset.termo.includes(q)));
  });

  /* =========================================================
     Complementos na página da liturgia do dia
     ========================================================= */
  function renderizarSanto(iso) {
    const [, m, d] = iso.split("-");
    const santos = window.SANTOS[`${m}-${d}`];
    const sec = $("#santo");
    if (!santos) {
      sec.innerHTML = `<p class="rotulo">Santo do dia</p>
        <p class="santo-vazio">Hoje não há memória de santo no calendário geral. A Igreja celebra a liturgia do dia.</p>`;
      return;
    }
    sec.innerHTML = `<p class="rotulo">Santo do dia</p>` + santos.map((s) => `
      <div class="santo-item">
        <h3>${s.n}</h3>
        ${s.g ? `<p class="santo-grau">${GRAU[s.g]}</p>` : ""}
        <p>${s.t}</p>
      </div>`).join("");
  }

  function renderizarSelos(iso) {
    const dt = C.deISO(iso);
    const preceito = dt.getDay() === 0 || datasPreceito(dt, 1).some((c) => C.iso(c.dia) === iso);
    $("#selos").innerHTML = preceito
      ? `<a class="selo-preceito" href="#/preceitos" title="O que é dia de preceito?">Dia de preceito</a>`
      : "";
  }

  function renderizarProximoDomingo(iso) {
    const dt = C.deISO(iso);
    const b = $("#ir-domingo");
    if (dt.getDay() === 0) { b.hidden = true; return; }
    const dom = C.somar(dt, 7 - dt.getDay());
    b.hidden = false;
    b.dataset.dia = C.iso(dom);
    b.textContent = `Leituras do próximo domingo (${dom.getDate()}/${dom.getMonth() + 1}) ›`;
  }

  let timerNota;
  function renderizarNota(iso) {
    const campo = $("#nota-texto");
    campo.value = guardar.ler(chaveNota(iso)) || "";
    $("#nota-status").textContent = "";
  }
  function ligarNota() {
    const campo = $("#nota-texto");
    campo.addEventListener("input", () => {
      clearTimeout(timerNota);
      $("#nota-status").textContent = "Salvando…";
      timerNota = setTimeout(() => {
        const ok = campo.value.trim()
          ? guardar.salvar(chaveNota(dataSelecionada), campo.value)
          : (guardar.remover(chaveNota(dataSelecionada)), true);
        $("#nota-status").textContent = ok ? "Salvo neste navegador" : "Não foi possível salvar";
      }, 500);
    });
  }

  /* ---------- Menu lateral: terço de hoje e próxima missa ---------- */
  function atualizarTercoLateral(iso) {
    const m = T.misterios[T.misteriosPorDia[C.deISO(iso).getDay()]];
    const el = $("#lat-terco");
    if (el) el.innerHTML = `<a class="atalho" href="#/terco"><span class="atalho-rotulo">Terço do dia</span>
      <span class="atalho-valor">${m.nome}</span></a>`;
  }
  function atualizarProximaMissaLateral() {
    const el = $("#lat-missa");
    if (!el) return;
    const p = proximaMissa();
    const quando = p ? (p.emDias === 0 ? "Hoje" : p.emDias === 1 ? "Amanhã" : DIAS[p.dia.getDay()]) : "";
    el.innerHTML = p
      ? `<a class="atalho" href="#/missas"><span class="atalho-rotulo">Próxima missa</span>
          <span class="atalho-valor">${quando}, ${p.missa.hora.replace(":", "h")} · ${escapar(p.missa.igreja)}</span></a>`
      : `<a class="atalho" href="#/missas"><span class="atalho-rotulo">Minhas missas</span>
          <span class="atalho-valor">Cadastre seus horários ›</span></a>`;
  }

  document.addEventListener("proclama:data", (e) => {
    dataSelecionada = e.detail.iso;
    renderizarSanto(dataSelecionada);
    renderizarSelos(dataSelecionada);
    renderizarProximoDomingo(dataSelecionada);
    renderizarNota(dataSelecionada);
    atualizarTercoLateral(dataSelecionada);
    if (PAGINAS[rotaAtual()]?.dinamica) mostrarRota();
  });
  document.addEventListener("proclama:liturgia", () => {
    if (PAGINAS[rotaAtual()]?.dinamica) mostrarRota();
  });

  // Para outros scripts acrescentarem páginas e reaproveitarem utilidades
  Object.assign(window.Proclama, {
    registrarPaginas(novas) { Object.assign(PAGINAS, novas); mostrarRota(); },
    ui: { escapar, linhas, guardar, cabecalhoPagina, mostrarRota, rotaAtual, DIAS, longa, media, datasPreceito, proximaMissa, lerMissas },
  });

  // Este script é carregado depois do app.js, que já disparou o primeiro "proclama:data".
  const inicial = new URLSearchParams(location.search).get("data");
  dataSelecionada = inicial && /^\d{4}-\d{2}-\d{2}$/.test(inicial) ? inicial : C.iso(new Date());
  ligarNota();
  renderizarSanto(dataSelecionada);
  renderizarSelos(dataSelecionada);
  renderizarProximoDomingo(dataSelecionada);
  renderizarNota(dataSelecionada);
  atualizarTercoLateral(dataSelecionada);
  atualizarProximaMissaLateral();
  mostrarRota();
})();
