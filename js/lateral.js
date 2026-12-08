/* ============ Proclama — menu lateral ============ */
(() => {
  "use strict";
  const C = window.Calendario;
  const $ = (s) => document.querySelector(s);

  const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho",
    "agosto", "setembro", "outubro", "novembro", "dezembro"];
  const SEMANA = ["D", "S", "T", "Q", "Q", "S", "S"];
  const curta = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short" });
  const curtaSemana = new Intl.DateTimeFormat("pt-BR", { weekday: "short", day: "numeric", month: "short" });
  const fmt = (d) => curta.format(d).replace(".", "");

  let dataSelecionada = new Date();
  let mesVisivel = { ano: dataSelecionada.getFullYear(), mes: dataSelecionada.getMonth() };

  const irPara = (isoData) => {
    const P = window.Proclama;
    if (P?.abrirDia) P.abrirDia(isoData);
    else P?.irPara(isoData);
    fecharMenu();
  };

  /* ---------- Tempo atual ---------- */
  function renderizarTempo() {
    const t = C.tempoDaData(dataSelecionada);
    const ano = C.anoDaData(dataSelecionada);
    const pct = Math.round((t.dia / t.total) * 100);
    $("#lat-tempo").innerHTML = `
      <div class="tempo-cartao" data-cor="${t.cor}">
        <p class="tempo-nome"><span class="ponto" data-cor="${t.cor}"></span>${t.nome.replace(/ \(.*\)/, "")}</p>
        <p class="tempo-resumo">${t.resumo}</p>
        <div class="tempo-barra" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"
             aria-label="Andamento do tempo litúrgico"><span style="width:${pct}%"></span></div>
        <p class="tempo-dias">Dia ${t.dia} de ${t.total} · até ${fmt(t.fim)}</p>
        <dl class="tempo-ciclos">
          <div><dt>Ano litúrgico</dt><dd>${ano.rotulo}</dd></div>
          <div><dt>Domingos</dt><dd>Ano ${ano.cicloDominical}</dd></div>
          <div><dt>Dias de semana</dt><dd>Ano ${ano.cicloFerial}</dd></div>
        </dl>
      </div>`;
  }

  /* ---------- Calendário do mês ---------- */
  function renderizarMes() {
    const { ano, mes } = mesVisivel;
    const primeiro = new Date(ano, mes, 1);
    const diasNoMes = new Date(ano, mes + 1, 0).getDate();
    const hoje = C.iso(new Date());
    const sel = C.iso(dataSelecionada);

    let celulas = SEMANA.map((s) => `<span class="cal-semana">${s}</span>`).join("");
    for (let i = 0; i < primeiro.getDay(); i++) celulas += `<span></span>`;

    for (let d = 1; d <= diasNoMes; d++) {
      const dt = new Date(ano, mes, d);
      const id = C.iso(dt);
      const info = C.infoDia(dt);
      const classes = ["cal-dia"];
      if (dt.getDay() === 0) classes.push("domingo");
      if (id === hoje) classes.push("hoje");
      if (id === sel) classes.push("selecionado");
      if (info.celebracao) classes.push(info.celebracao.grau === "S" ? "solenidade" : "festa");
      const titulo = info.celebracao ? info.celebracao.nome : info.tempo.nome;
      celulas += `<button class="${classes.join(" ")}" data-iso="${id}" data-cor="${info.cor}"
        title="${d} — ${titulo}" aria-label="${d} de ${MESES[mes]}: ${titulo}">${d}</button>`;
    }

    $("#lat-mes-nome").textContent = `${MESES[mes]} ${ano}`;
    $("#lat-cal-grade").innerHTML = celulas;

    // Celebrações do mês
    const doMes = [C.anoDaData(primeiro), C.anoLiturgico(C.anoDaData(primeiro).inicioAno + 1)]
      .flatMap((a) => a.celebracoes)
      .filter((c) => c.dia.getMonth() === mes && c.dia.getFullYear() === ano && c.grau !== "D");
    $("#lat-cal-lista").innerHTML = doMes.length
      ? doMes.map((c) => `<li><button data-iso="${C.iso(c.dia)}"><span class="ponto" data-cor="${c.cor}"></span>
          <span class="lista-data">${c.dia.getDate()}</span> ${c.nome}</button></li>`).join("")
      : "";
  }

  /* ---------- Ano litúrgico (linha do tempo) ---------- */
  function renderizarAno() {
    const ano = C.anoDaData(dataSelecionada);
    $("#lat-ano-titulo").textContent = `Ano litúrgico ${ano.rotulo}`;
    $("#lat-ano").innerHTML = ano.tempos
      .map((t) => {
        const atual = dataSelecionada >= t.inicio && dataSelecionada <= t.fim;
        return `<li class="${atual ? "atual" : ""}"><button data-iso="${C.iso(t.inicio)}">
          <span class="ponto" data-cor="${t.cor}"></span>
          <span class="linha-nome">${t.nome}</span>
          <span class="linha-datas">${fmt(t.inicio)} – ${fmt(t.fim)}</span></button></li>`;
      })
      .join("");
  }

  /* ---------- Próximas celebrações ---------- */
  function renderizarProximas() {
    $("#lat-proximas").innerHTML = C.proximasCelebracoes(dataSelecionada, 6)
      .map((c) => {
        const faltam = C.diasEntre(dataSelecionada, c.dia);
        const quando = faltam === 0 ? "hoje" : faltam === 1 ? "amanhã" : `em ${faltam} dias`;
        return `<li><button data-iso="${C.iso(c.dia)}">
          <span class="ponto" data-cor="${c.cor}"></span>
          <span class="prox-texto"><span class="prox-nome">${c.nome}</span>
          <span class="prox-data">${curtaSemana.format(c.dia).replace(/\./g, "")} · ${quando}</span></span></button></li>`;
      })
      .join("");
  }

  function renderizarTudo() {
    renderizarTempo();
    renderizarMes();
    renderizarAno();
    renderizarProximas();
  }

  /* ---------- Menu no celular ---------- */
  function abrirMenu() {
    document.body.classList.add("menu-aberto");
    $("#btn-menu").setAttribute("aria-expanded", "true");
  }
  function fecharMenu() {
    document.body.classList.remove("menu-aberto");
    $("#btn-menu")?.setAttribute("aria-expanded", "false");
  }

  /* ---------- Eventos ---------- */
  document.addEventListener("proclama:data", (e) => {
    dataSelecionada = C.deISO(e.detail.iso);
    mesVisivel = { ano: dataSelecionada.getFullYear(), mes: dataSelecionada.getMonth() };
    renderizarTudo();
  });

  document.addEventListener("DOMContentLoaded", () => {
    $("#lat-mes-ant").addEventListener("click", () => {
      mesVisivel.mes--;
      if (mesVisivel.mes < 0) { mesVisivel.mes = 11; mesVisivel.ano--; }
      renderizarMes();
    });
    $("#lat-mes-seg").addEventListener("click", () => {
      mesVisivel.mes++;
      if (mesVisivel.mes > 11) { mesVisivel.mes = 0; mesVisivel.ano++; }
      renderizarMes();
    });

    $("#lateral").addEventListener("click", (e) => {
      const b = e.target.closest("[data-iso]");
      if (b) irPara(b.dataset.iso);
    });

    $("#btn-menu").addEventListener("click", () =>
      document.body.classList.contains("menu-aberto") ? fecharMenu() : abrirMenu()
    );
    $("#btn-fechar-menu").addEventListener("click", fecharMenu);
    $("#veu").addEventListener("click", fecharMenu);
    window.addEventListener("hashchange", fecharMenu);
    document.addEventListener("keydown", (e) => e.key === "Escape" && fecharMenu());

    renderizarTudo();
  });
})();
