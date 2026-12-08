/* ============ Proclama — livros da Bíblia (cânon católico, abreviações da CNBB) ============
   a = abreviação, n = nome, c = nº de capítulos, x = contexto (quem, quando, para quem, sobre o quê) */
window.BIBLIA = [
  // ---------- Pentateuco ----------
  { a: "Gn", n: "Gênesis", c: 50, x: "Abre a Bíblia com a criação, o pecado e as histórias de Abraão, Isaac, Jacó e José. Reúne tradições antigas de Israel, organizadas ao longo de séculos (redação final por volta do séc. V a.C.)." },
  { a: "Ex", n: "Êxodo", c: 40, x: "Conta a libertação de Israel da escravidão no Egito, liderada por Moisés, e a Aliança no Sinai com os Dez Mandamentos. É o grande relato de libertação do Antigo Testamento." },
  { a: "Lv", n: "Levítico", c: 27, x: "Livro das leis do culto, dos sacerdotes e da santidade: “Sede santos, porque eu sou santo”. Ajuda a entender o sentido do sacrifício e da pureza em Israel." },
  { a: "Nm", n: "Números", c: 36, x: "Narra os quarenta anos de Israel no deserto, entre o Sinai e a Terra Prometida: murmurações, provações e a fidelidade de Deus." },
  { a: "Dt", n: "Deuteronômio", c: 34, x: "Grandes discursos de Moisés antes de entrar na Terra Prometida, chamando o povo a amar a Deus “de todo o coração”. Muito citado por Jesus." },
  // ---------- Históricos ----------
  { a: "Js", n: "Josué", c: 24, x: "A entrada do povo na Terra Prometida sob a liderança de Josué, sucessor de Moisés." },
  { a: "Jz", n: "Juízes", c: 21, x: "Período antes dos reis, quando líderes como Gedeão, Débora e Sansão salvavam o povo; ciclo de infidelidade, sofrimento, clamor e libertação." },
  { a: "Rt", n: "Rute", c: 4, x: "Breve história de uma estrangeira fiel que se torna bisavó do rei Davi: Deus acolhe todos os povos." },
  { a: "1Sm", n: "1º Samuel", c: 31, x: "O profeta Samuel, o primeiro rei Saul e a escolha do jovem Davi. Fala da passagem de Israel para a monarquia (séc. XI a.C.)." },
  { a: "2Sm", n: "2º Samuel", c: 24, x: "O reinado de Davi: suas vitórias, seu pecado e arrependimento, e a promessa de Deus de que sua descendência reinaria para sempre — cumprida em Jesus." },
  { a: "1Rs", n: "1º Reis", c: 22, x: "O reinado de Salomão, a construção do Templo, a divisão do reino e a missão do profeta Elias." },
  { a: "2Rs", n: "2º Reis", c: 25, x: "Do profeta Eliseu até a queda de Jerusalém e o exílio na Babilônia (587 a.C.)." },
  { a: "1Cr", n: "1º Crônicas", c: 29, x: "Releitura da história de Israel após o exílio, com foco em Davi e no culto do Templo." },
  { a: "2Cr", n: "2º Crônicas", c: 36, x: "Continua a releitura da história, de Salomão ao exílio, mostrando a importância da fidelidade a Deus e ao Templo." },
  { a: "Esd", n: "Esdras", c: 10, x: "O retorno do exílio e a reconstrução do Templo de Jerusalém (séc. VI–V a.C.)." },
  { a: "Ne", n: "Neemias", c: 13, x: "A reconstrução das muralhas de Jerusalém e a renovação da Aliança com a leitura pública da Lei." },
  { a: "Tb", n: "Tobias", c: 14, x: "História de uma família fiel no exílio, guiada pelo anjo Rafael: fala de oração, caridade e matrimônio." },
  { a: "Jt", n: "Judite", c: 16, x: "Uma mulher corajosa e piedosa salva o seu povo: Deus age pelos pequenos e fiéis." },
  { a: "Est", n: "Ester", c: 10, x: "A rainha judia Ester arrisca a vida para salvar seu povo na Pérsia. Sua oração é lida na Quaresma." },
  { a: "1Mc", n: "1º Macabeus", c: 16, x: "A resistência dos judeus, liderados pelos Macabeus, contra a imposição da cultura grega (séc. II a.C.)." },
  { a: "2Mc", n: "2º Macabeus", c: 15, x: "Relatos dos mártires da fé no tempo dos Macabeus; traz a fé na ressurreição e a oração pelos mortos." },
  // ---------- Sapienciais ----------
  { a: "Jó", n: "Jó", c: 42, x: "Poema sobre o sofrimento do justo: Jó perde tudo, questiona a Deus e o encontra de forma nova." },
  { a: "Sl", n: "Salmos", c: 150, x: "Os 150 cânticos de oração de Israel: louvor, súplica, lamento e gratidão. Foram a oração de Jesus e são a oração diária da Igreja. Muitos são atribuídos a Davi." },
  { a: "Pr", n: "Provérbios", c: 31, x: "Coleção de sabedoria prática para a vida: “O temor do Senhor é o princípio da sabedoria”." },
  { a: "Ecl", n: "Eclesiastes", c: 12, x: "Reflexão sobre o sentido da vida: “Vaidade das vaidades, tudo é vaidade”. Há um tempo para cada coisa." },
  { a: "Ct", n: "Cântico dos Cânticos", c: 8, x: "Poema de amor entre o amado e a amada, lido pela tradição como imagem do amor de Deus por seu povo." },
  { a: "Sb", n: "Sabedoria", c: 19, x: "Escrito em grego pouco antes de Cristo, em Alexandria: a sabedoria de Deus e a esperança na imortalidade dos justos." },
  { a: "Eclo", n: "Eclesiástico (Sirácida)", c: 51, x: "Ensinamentos de Jesus Ben Sirac (séc. II a.C.) sobre a vida, a família, a amizade e o temor de Deus." },
  // ---------- Profetas ----------
  { a: "Is", n: "Isaías", c: 66, x: "O grande profeta da esperança messiânica, muito lido no Advento e no Natal: o Emanuel, o Servo sofredor, a consolação do povo. Reúne profecias de diferentes épocas (séc. VIII ao VI a.C.)." },
  { a: "Jr", n: "Jeremias", c: 52, x: "Profeta dos anos antes e durante a destruição de Jerusalém (séc. VII–VI a.C.); anuncia uma Nova Aliança escrita nos corações." },
  { a: "Lm", n: "Lamentações", c: 5, x: "Cantos de dor pela destruição de Jerusalém, lidos na Semana Santa." },
  { a: "Br", n: "Baruc", c: 6, x: "Atribuído ao secretário de Jeremias: oração de arrependimento e esperança para os exilados." },
  { a: "Ez", n: "Ezequiel", c: 48, x: "Profeta no exílio da Babilônia: visões da glória de Deus, o coração novo e os ossos secos que voltam à vida." },
  { a: "Dn", n: "Daniel", c: 14, x: "Histórias de fidelidade na corte da Babilônia e visões sobre o Reino de Deus e o “Filho do Homem”, título que Jesus usou para si." },
  { a: "Os", n: "Oseias", c: 14, x: "Profeta do séc. VIII a.C.: compara o amor de Deus ao de um esposo fiel diante de uma esposa infiel." },
  { a: "Jl", n: "Joel", c: 4, x: "Chamado à conversão (“Rasgai o coração, e não as vestes”), lido na Quarta-feira de Cinzas, e promessa do Espírito para todos." },
  { a: "Am", n: "Amós", c: 9, x: "Pastor que denuncia a injustiça contra os pobres e o culto vazio (séc. VIII a.C.)." },
  { a: "Ab", n: "Abdias", c: 1, x: "O livro mais curto do Antigo Testamento: anúncio do julgamento de Edom e da restauração de Israel." },
  { a: "Jn", n: "Jonas", c: 4, x: "O profeta que foge de Deus e é engolido por um peixe: a misericórdia de Deus alcança até os inimigos (Nínive)." },
  { a: "Mq", n: "Miqueias", c: 7, x: "Profeta da justiça; anuncia que o Messias nascerá em Belém." },
  { a: "Na", n: "Naum", c: 3, x: "Anuncia a queda de Nínive, capital da Assíria opressora." },
  { a: "Hab", n: "Habacuc", c: 3, x: "Diálogo do profeta com Deus sobre o mal no mundo: “O justo viverá pela fé”." },
  { a: "Sf", n: "Sofonias", c: 3, x: "Anuncia o “Dia do Senhor” e um povo humilde e pobre que confia em Deus." },
  { a: "Ag", n: "Ageu", c: 2, x: "Após o exílio, anima o povo a reconstruir o Templo (520 a.C.)." },
  { a: "Zc", n: "Zacarias", c: 14, x: "Profeta da reconstrução; anuncia o rei humilde montado num jumentinho, cumprido no Domingo de Ramos." },
  { a: "Ml", n: "Malaquias", c: 3, x: "Último dos profetas: anuncia o mensageiro que prepara o caminho do Senhor, identificado com João Batista." },
  // ---------- Evangelhos ----------
  { a: "Mt", n: "Evangelho segundo Mateus", c: 28, x: "Escrito para comunidades de origem judaica (por volta de 80–90 d.C.), mostra Jesus como o Messias que cumpre as Escrituras e o novo Moisés que ensina no Sermão da Montanha. É lido nos domingos do Ano A." },
  { a: "Mc", n: "Evangelho segundo Marcos", c: 16, x: "O Evangelho mais antigo e mais curto (por volta de 65–70 d.C.), ligado à pregação de Pedro em Roma. Narra com vivacidade os gestos de Jesus e pergunta: “Quem é este?”. Lido no Ano B." },
  { a: "Lc", n: "Evangelho segundo Lucas", c: 24, x: "Escrito por Lucas, médico e companheiro de Paulo (por volta de 80–90 d.C.), para cristãos de origem grega. É o Evangelho da misericórdia, dos pobres, das mulheres e da infância de Jesus. Lido no Ano C." },
  { a: "Jo", n: "Evangelho segundo João", c: 21, x: "O Evangelho mais teológico (por volta de 90–100 d.C.), ligado ao “discípulo amado”. Apresenta Jesus como o Verbo feito carne, o Pão da Vida, a Luz e a Ressurreição. Lido sobretudo na Quaresma e no Tempo Pascal." },
  { a: "At", n: "Atos dos Apóstolos", c: 28, x: "Continuação do Evangelho de Lucas: a vinda do Espírito Santo e a expansão da Igreja de Jerusalém até Roma, com Pedro e Paulo. Muito lido no Tempo Pascal." },
  // ---------- Cartas de Paulo ----------
  { a: "Rm", n: "Carta aos Romanos", c: 16, x: "A carta mais completa de Paulo (por volta de 57 d.C.), escrita a uma comunidade que ainda não conhecia: a salvação pela fé em Cristo, para judeus e gregos." },
  { a: "1Cor", n: "1ª Carta aos Coríntios", c: 16, x: "Paulo responde a divisões e problemas da comunidade de Corinto, cidade portuária grega (por volta de 55 d.C.). Traz o hino ao amor e o relato da Ceia do Senhor." },
  { a: "2Cor", n: "2ª Carta aos Coríntios", c: 13, x: "Carta muito pessoal de Paulo, defendendo seu ministério: “Quando sou fraco, então é que sou forte”." },
  { a: "Gl", n: "Carta aos Gálatas", c: 6, x: "Escrita com paixão às comunidades da Galácia (atual Turquia): a liberdade cristã e a fé em Cristo, que nos torna filhos de Deus." },
  { a: "Ef", n: "Carta aos Efésios", c: 6, x: "Carta ligada a Paulo, provavelmente circular para as Igrejas da Ásia Menor: o plano de Deus de reunir tudo em Cristo e a Igreja como seu Corpo." },
  { a: "Fl", n: "Carta aos Filipenses", c: 4, x: "Escrita por Paulo na prisão à comunidade de Filipos, na Grécia, que ele muito amava: a carta da alegria e do hino a Cristo que se esvazia." },
  { a: "Cl", n: "Carta aos Colossenses", c: 4, x: "Apresenta Cristo como cabeça de toda a criação e da Igreja, contra ensinamentos que diminuíam seu papel." },
  { a: "1Ts", n: "1ª Carta aos Tessalonicenses", c: 5, x: "O escrito mais antigo do Novo Testamento (por volta de 50 d.C.): encorajamento a uma comunidade jovem e esperança na vinda do Senhor." },
  { a: "2Ts", n: "2ª Carta aos Tessalonicenses", c: 3, x: "Corrige ansiedades sobre o fim dos tempos e exorta à vida trabalhadora e perseverante." },
  { a: "1Tm", n: "1ª Carta a Timóteo", c: 6, x: "Carta pastoral a Timóteo, discípulo de Paulo e líder da Igreja de Éfeso: organização da comunidade e fidelidade à sã doutrina." },
  { a: "2Tm", n: "2ª Carta a Timóteo", c: 4, x: "Como um testamento espiritual de Paulo: “Combati o bom combate, terminei a corrida, guardei a fé”." },
  { a: "Tt", n: "Carta a Tito", c: 3, x: "Orientações a Tito, que cuidava da Igreja em Creta, sobre os líderes e a vida cristã." },
  { a: "Fm", n: "Carta a Filêmon", c: 1, x: "Bilhete de Paulo pedindo que Filêmon acolha o escravo Onésimo como irmão em Cristo." },
  // ---------- Outras cartas ----------
  { a: "Hb", n: "Carta aos Hebreus", c: 13, x: "Sermão a cristãos de origem judaica: Cristo é o Sumo Sacerdote da Nova Aliança, que se ofereceu uma vez por todas." },
  { a: "Tg", n: "Carta de Tiago", c: 5, x: "Carta prática: a fé sem obras é morta; cuidado com a língua, atenção aos pobres. Base para a Unção dos Enfermos." },
  { a: "1Pd", n: "1ª Carta de Pedro", c: 5, x: "Escrita a cristãos dispersos que sofriam: esperança viva, vida santa e o povo sacerdotal de Deus." },
  { a: "2Pd", n: "2ª Carta de Pedro", c: 3, x: "Exorta a crescer na fé e a esperar com paciência a vinda do Senhor: “para Deus, um dia é como mil anos”." },
  { a: "1Jo", n: "1ª Carta de João", c: 5, x: "“Deus é amor”: quem ama o irmão permanece na luz. Escrita às comunidades ligadas ao apóstolo João." },
  { a: "2Jo", n: "2ª Carta de João", c: 1, x: "Breve carta exortando ao amor mútuo e à fidelidade à verdade." },
  { a: "3Jo", n: "3ª Carta de João", c: 1, x: "Bilhete pessoal elogiando a hospitalidade de Gaio para com os missionários." },
  { a: "Jd", n: "Carta de Judas", c: 1, x: "Breve alerta contra falsos mestres e convite a permanecer no amor de Deus." },
  { a: "Ap", n: "Apocalipse", c: 22, x: "Revelação dada a João no exílio de Patmos, em tempos de perseguição (por volta de 95 d.C.). Em linguagem simbólica, anuncia a vitória de Cristo, o Cordeiro, e a Jerusalém celeste." },
];

window.livroDaReferencia = (ref) => {
  if (!ref) return null;
  const m = String(ref).trim().match(/^([1-3]?)\s*([A-Za-zÀ-ú]+)/);
  if (!m) return null;
  const abrev = (m[1] + m[2]).toLowerCase();
  return window.BIBLIA.find((l) => l.a.toLowerCase() === abrev) || null;
};
