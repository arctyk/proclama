/* ============ Proclama — cálculo do calendário litúrgico (Rito Romano, Brasil) ============
   Tudo é calculado a partir da data da Páscoa e do 1º Domingo do Advento.
   Regras do Brasil: Epifania no domingo entre 2 e 8 de janeiro; Ascensão no 7º domingo da Páscoa;
   São Pedro e São Paulo, Assunção e Todos os Santos passam para o domingo seguinte quando
   não caem em domingo. As cores por dia são indicativas (festas de santos podem mudar a cor). */
window.Calendario = (() => {
  "use strict";

  const data = (a, m, d) => new Date(a, m - 1, d);
  const somar = (dt, n) => { const r = new Date(dt); r.setDate(r.getDate() + n); return r; };
  const iso = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const deISO = (s) => { const [a, m, d] = s.split("-").map(Number); return new Date(a, m - 1, d); };
  const mesmoDia = (a, b) => iso(a) === iso(b);
  const diasEntre = (a, b) => Math.round((deISO(iso(b)) - deISO(iso(a))) / 86400000);

  // Domingo de Páscoa (algoritmo de Meeus/Jones/Butcher, calendário gregoriano)
  function pascoa(ano) {
    const a = ano % 19, b = Math.floor(ano / 100), c = ano % 100;
    const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4), k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const mes = Math.floor((h + l - 7 * m + 114) / 31);
    const dia = ((h + l - 7 * m + 114) % 31) + 1;
    return data(ano, mes, dia);
  }

  // 1º Domingo do Advento: quarto domingo antes do Natal
  function primeiroAdvento(ano) {
    const natal = data(ano, 12, 25);
    const w = natal.getDay();
    return somar(natal, -(w === 0 ? 7 : w) - 21);
  }

  const domingoAPartirDe = (dt) => somar(dt, (7 - dt.getDay()) % 7);

  const TEMPOS = {
    advento: {
      nome: "Advento", cor: "roxo",
      resumo: "Preparação para o Natal: memória da primeira vinda de Cristo e espera da sua volta gloriosa. Tempo de esperança e vigilância.",
    },
    natal: {
      nome: "Tempo do Natal", cor: "branco",
      resumo: "Celebra o mistério da Encarnação: Deus que se faz homem e se manifesta a todos os povos.",
    },
    comum: {
      nome: "Tempo Comum", cor: "verde",
      resumo: "Acompanha a vida pública de Jesus, seus ensinamentos e milagres. Tempo de crescimento na fé, no dia a dia.",
    },
    quaresma: {
      nome: "Quaresma", cor: "roxo",
      resumo: "Quarenta dias de conversão, oração, jejum e caridade, em preparação para a Páscoa.",
    },
    triduo: {
      nome: "Tríduo Pascal", cor: "vermelho",
      resumo: "O centro de todo o ano litúrgico: a Paixão, Morte e Ressurreição do Senhor, da Ceia da Quinta-feira Santa até o Domingo da Páscoa.",
    },
    pascal: {
      nome: "Tempo Pascal", cor: "branco",
      resumo: "Cinquenta dias de alegria pela Ressurreição, vividos “como um só grande domingo”, até Pentecostes.",
    },
  };

  const cacheAnos = {};

  // Monta o ano litúrgico que começa no Advento do ano civil `y`
  function anoLiturgico(y) {
    if (cacheAnos[y]) return cacheAnos[y];

    const inicio = primeiroAdvento(y);
    const fim = somar(primeiroAdvento(y + 1), -1);
    const natal = data(y, 12, 25);
    const epifania = domingoAPartirDe(data(y + 1, 1, 2));
    const batismo = epifania.getDate() >= 7 ? somar(epifania, 1) : somar(epifania, 7);
    const P = pascoa(y + 1);
    const cinzas = somar(P, -46);
    const quintaSanta = somar(P, -3);
    const pentecostes = somar(P, 49);
    const cristoRei = somar(primeiroAdvento(y + 1), -7);
    const sagradaFamilia = natal.getDay() === 0 ? data(y, 12, 30) : domingoAPartirDe(somar(natal, 1));
    const imaculada = data(y, 12, 8).getDay() === 0 ? data(y, 12, 9) : data(y, 12, 8);
    const transferir = (m, d) => domingoAPartirDe(data(y + 1, m, d));
    const ramos = somar(P, -7);

    // São José: na Semana Santa vai para o sábado antes de Ramos; num domingo, para segunda
    let saoJose = data(y + 1, 3, 19);
    if (saoJose >= ramos && saoJose <= P) saoJose = somar(ramos, -1);
    else if (saoJose.getDay() === 0) saoJose = somar(saoJose, 1);

    // Anunciação: na Semana Santa ou na Oitava da Páscoa vai para a segunda após a Oitava
    let anunciacao = data(y + 1, 3, 25);
    if (anunciacao >= ramos && anunciacao <= somar(P, 7)) anunciacao = somar(P, 8);
    else if (anunciacao.getDay() === 0) anunciacao = somar(anunciacao, 1);

    const tempos = [
      { id: "advento", ...TEMPOS.advento, inicio, fim: somar(natal, -1) },
      { id: "natal", ...TEMPOS.natal, inicio: natal, fim: batismo },
      { id: "comum", ...TEMPOS.comum, nome: "Tempo Comum (1ª parte)", inicio: somar(batismo, 1), fim: somar(cinzas, -1) },
      { id: "quaresma", ...TEMPOS.quaresma, inicio: cinzas, fim: somar(quintaSanta, -1) },
      { id: "triduo", ...TEMPOS.triduo, inicio: quintaSanta, fim: P },
      { id: "pascal", ...TEMPOS.pascal, inicio: somar(P, 1), fim: pentecostes },
      { id: "comum", ...TEMPOS.comum, nome: "Tempo Comum (2ª parte)", inicio: somar(pentecostes, 1), fim },
    ];

    // grau: S = solenidade, F = festa, D = dia especial
    const celebracoes = [
      { nome: "1º Domingo do Advento", dia: inicio, cor: "roxo", grau: "D" },
      { nome: "Imaculada Conceição de Nossa Senhora", dia: imaculada, cor: "branco", grau: "S" },
      { nome: "3º Domingo do Advento (Gaudete)", dia: somar(inicio, 14), cor: "rosa", grau: "D" },
      { nome: "Natal do Senhor", dia: natal, cor: "branco", grau: "S" },
      { nome: "Sagrada Família", dia: sagradaFamilia, cor: "branco", grau: "F" },
      { nome: "Santa Maria, Mãe de Deus", dia: data(y + 1, 1, 1), cor: "branco", grau: "S" },
      { nome: "Epifania do Senhor", dia: epifania, cor: "branco", grau: "S" },
      { nome: "Batismo do Senhor", dia: batismo, cor: "branco", grau: "F" },
      { nome: "Apresentação do Senhor", dia: data(y + 1, 2, 2), cor: "branco", grau: "F" },
      { nome: "Quarta-feira de Cinzas", dia: cinzas, cor: "roxo", grau: "D" },
      { nome: "São José, Esposo de Maria", dia: saoJose, cor: "branco", grau: "S" },
      { nome: "4º Domingo da Quaresma (Laetare)", dia: somar(P, -21), cor: "rosa", grau: "D" },
      { nome: "Anunciação do Senhor", dia: anunciacao, cor: "branco", grau: "S" },
      { nome: "Domingo de Ramos", dia: ramos, cor: "vermelho", grau: "D" },
      { nome: "Quinta-feira Santa", dia: quintaSanta, cor: "branco", grau: "D" },
      { nome: "Sexta-feira da Paixão", dia: somar(P, -2), cor: "vermelho", grau: "D" },
      { nome: "Vigília Pascal", dia: somar(P, -1), cor: "branco", grau: "D" },
      { nome: "Domingo da Páscoa", dia: P, cor: "branco", grau: "S" },
      { nome: "Domingo da Divina Misericórdia", dia: somar(P, 7), cor: "branco", grau: "D" },
      { nome: "Ascensão do Senhor", dia: somar(P, 42), cor: "branco", grau: "S" },
      { nome: "Pentecostes", dia: pentecostes, cor: "vermelho", grau: "S" },
      { nome: "Santíssima Trindade", dia: somar(P, 56), cor: "branco", grau: "S" },
      { nome: "Corpus Christi", dia: somar(P, 60), cor: "branco", grau: "S" },
      { nome: "Sagrado Coração de Jesus", dia: somar(P, 68), cor: "branco", grau: "S" },
      { nome: "Natividade de São João Batista", dia: data(y + 1, 6, 24), cor: "branco", grau: "S" },
      { nome: "São Pedro e São Paulo", dia: transferir(6, 29), cor: "vermelho", grau: "S" },
      { nome: "Transfiguração do Senhor", dia: data(y + 1, 8, 6), cor: "branco", grau: "F" },
      { nome: "Assunção de Nossa Senhora", dia: transferir(8, 15), cor: "branco", grau: "S" },
      { nome: "Exaltação da Santa Cruz", dia: data(y + 1, 9, 14), cor: "vermelho", grau: "F" },
      { nome: "Nossa Senhora Aparecida", dia: data(y + 1, 10, 12), cor: "branco", grau: "S" },
      { nome: "Todos os Santos", dia: transferir(11, 1), cor: "branco", grau: "S" },
      { nome: "Fiéis Defuntos (Finados)", dia: data(y + 1, 11, 2), cor: "roxo", grau: "D" },
      { nome: "Nosso Senhor Jesus Cristo, Rei do Universo", dia: cristoRei, cor: "branco", grau: "S" },
    ]
      .filter((c) => c.dia >= inicio && c.dia <= fim)
      .sort((a, b) => a.dia - b.dia);

    const anoFim = y + 1;
    const resultado = {
      inicioAno: y,
      inicio, fim, tempos, celebracoes,
      cicloDominical: ["C", "A", "B"][anoFim % 3],
      cicloFerial: anoFim % 2 ? "I" : "II",
      rotulo: `${y}–${anoFim}`,
    };
    cacheAnos[y] = resultado;
    return resultado;
  }

  function anoDaData(dt) {
    const y = dt.getFullYear();
    return dt >= primeiroAdvento(y) ? anoLiturgico(y) : anoLiturgico(y - 1);
  }

  function tempoDaData(dt) {
    const ano = anoDaData(dt);
    const t = ano.tempos.find((t) => dt >= t.inicio && dt <= t.fim) || ano.tempos[0];
    return { ...t, dia: diasEntre(t.inicio, dt) + 1, total: diasEntre(t.inicio, t.fim) + 1 };
  }

  // Informação de um dia para o calendário mensal
  function infoDia(dt) {
    const ano = anoDaData(dt);
    const celebracao = ano.celebracoes.find((c) => mesmoDia(c.dia, dt));
    const tempo = tempoDaData(dt);
    let cor = tempo.cor;
    if (tempo.id === "triduo") cor = dt.getDay() === 5 ? "vermelho" : "branco";
    if (celebracao) cor = celebracao.cor;
    return { cor, celebracao, tempo };
  }

  function proximasCelebracoes(dt, quantidade = 6) {
    const ano = anoDaData(dt);
    const seguinte = anoLiturgico(ano.inicioAno + 1);
    return [...ano.celebracoes, ...seguinte.celebracoes]
      .filter((c) => c.dia >= deISO(iso(dt)))
      .slice(0, quantidade);
  }

  return { TEMPOS, pascoa, anoLiturgico, anoDaData, tempoDaData, infoDia, proximasCelebracoes, iso, deISO, somar, diasEntre };
})();
