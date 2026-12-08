/* ============ Proclama — textos fixos (orações, Missa, Terço, exame, glossário) ============ */
window.CONTEUDO = {
  /* ---------- Orações ---------- */
  oracoes: [
    { id: "sinal-da-cruz", titulo: "Sinal da Cruz", texto: "Pelo sinal da Santa Cruz, livrai-nos, Deus, nosso Senhor, dos nossos inimigos.\nEm nome do Pai e do Filho e do Espírito Santo. Amém." },
    { id: "pai-nosso", titulo: "Pai-Nosso", texto: "Pai nosso que estais nos céus, santificado seja o vosso nome; venha a nós o vosso reino; seja feita a vossa vontade, assim na terra como no céu.\nO pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém." },
    { id: "ave-maria", titulo: "Ave-Maria", texto: "Ave, Maria, cheia de graça, o Senhor é convosco; bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus.\nSanta Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora de nossa morte. Amém." },
    { id: "gloria", titulo: "Glória ao Pai", texto: "Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém." },
    { id: "credo", titulo: "Creio (Símbolo dos Apóstolos)", texto: "Creio em Deus Pai todo-poderoso, criador do céu e da terra; e em Jesus Cristo, seu único Filho, nosso Senhor, que foi concebido pelo poder do Espírito Santo; nasceu da Virgem Maria; padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado; desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus, está sentado à direita de Deus Pai todo-poderoso, donde há de vir a julgar os vivos e os mortos.\nCreio no Espírito Santo, na santa Igreja Católica, na comunhão dos santos, na remissão dos pecados, na ressurreição da carne, na vida eterna. Amém." },
    { id: "salve-rainha", titulo: "Salve-Rainha", texto: "Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos, os degredados filhos de Eva. A vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei. E depois deste desterro mostrai-nos Jesus, bendito fruto do vosso ventre, ó clemente, ó piedosa, ó doce sempre Virgem Maria.\n— Rogai por nós, santa Mãe de Deus.\n— Para que sejamos dignos das promessas de Cristo. Amém." },
    { id: "ato-de-contricao", titulo: "Ato de Contrição", texto: "Meu Deus, eu me arrependo de todo o coração de vos ter ofendido, porque sois infinitamente bom e amável. Prometo, com a vossa graça, esforçar-me para ser bom e não mais pecar. Meu Jesus, misericórdia!" },
    { id: "angelus", titulo: "Angelus (Anjo do Senhor)", nota: "Rezado às 6h, 12h e 18h, fora do Tempo Pascal.", texto: "— O Anjo do Senhor anunciou a Maria.\n— E ela concebeu do Espírito Santo.\nAve, Maria…\n— Eis aqui a serva do Senhor.\n— Faça-se em mim segundo a vossa palavra.\nAve, Maria…\n— E o Verbo se fez carne.\n— E habitou entre nós.\nAve, Maria…\n— Rogai por nós, santa Mãe de Deus.\n— Para que sejamos dignos das promessas de Cristo.\nOremos: Infundi, Senhor, nós vos pedimos, a vossa graça em nossas almas, para que nós, que pela anunciação do Anjo conhecemos a encarnação de Cristo, vosso Filho, por sua paixão e morte na cruz sejamos conduzidos à glória da ressurreição. Pelo mesmo Cristo, nosso Senhor. Amém." },
    { id: "regina-caeli", titulo: "Rainha do Céu (Regina Caeli)", nota: "Substitui o Angelus no Tempo Pascal.", texto: "— Rainha do céu, alegrai-vos, aleluia!\n— Porque quem merecestes trazer em vosso seio, aleluia!\n— Ressuscitou como disse, aleluia!\n— Rogai a Deus por nós, aleluia!\n— Exultai e alegrai-vos, ó Virgem Maria, aleluia!\n— Porque o Senhor ressuscitou verdadeiramente, aleluia!\nOremos: Ó Deus, que vos dignastes alegrar o mundo com a ressurreição do vosso Filho, nosso Senhor Jesus Cristo, concedei-nos, vos pedimos, que, por sua Mãe, a Virgem Maria, alcancemos as alegrias da vida eterna. Pelo mesmo Cristo, nosso Senhor. Amém." },
    { id: "espirito-santo", titulo: "Vinde, Espírito Santo", texto: "Vinde, Espírito Santo, enchei os corações dos vossos fiéis e acendei neles o fogo do vosso amor.\n— Enviai o vosso Espírito e tudo será criado.\n— E renovareis a face da terra.\nOremos: Ó Deus, que instruístes os corações dos vossos fiéis com a luz do Espírito Santo, concedei-nos que, no mesmo Espírito, saibamos o que é reto e gozemos sempre de sua consolação. Por Cristo, nosso Senhor. Amém." },
    { id: "santo-anjo", titulo: "Santo Anjo", texto: "Santo Anjo do Senhor, meu zeloso guardador, se a ti me confiou a piedade divina, sempre me rege, me guarda, me governa e me ilumina. Amém." },
    { id: "sao-miguel", titulo: "Oração a São Miguel Arcanjo", texto: "São Miguel Arcanjo, defendei-nos no combate, sede o nosso refúgio contra as maldades e ciladas do demônio. Ordene-lhe Deus, instantemente o pedimos; e vós, príncipe da milícia celeste, pela virtude divina, precipitai no inferno a Satanás e aos outros espíritos malignos que andam pelo mundo para perder as almas. Amém." },
    { id: "comunhao-espiritual", titulo: "Comunhão espiritual", nota: "Para quando não se pode comungar sacramentalmente.", texto: "Meu Jesus, eu creio que estais presente no Santíssimo Sacramento do altar. Amo-vos sobre todas as coisas e desejo receber-vos em minha alma. Já que agora não posso receber-vos sacramentalmente, vinde ao menos espiritualmente ao meu coração. Como se já vos tivesse recebido, eu vos abraço e me uno todo a vós. Não permitais que eu jamais me separe de vós. Amém." },
  ],

  /* ---------- Ordinário da Missa (partes fixas) ----------
     p = padre, t = todos/povo, r = rubrica (orientação) */
  ordinario: [
    {
      parte: "Ritos iniciais",
      itens: [
        { titulo: "Saudação", falas: [
          ["p", "Em nome do Pai e do Filho e do Espírito Santo."], ["t", "Amém."],
          ["p", "A graça de nosso Senhor Jesus Cristo, o amor do Pai e a comunhão do Espírito Santo estejam convosco."],
          ["t", "Bendito seja Deus, que nos reuniu no amor de Cristo."],
          ["r", "Ou: “O Senhor esteja convosco.” — “Ele está no meio de nós.”"],
        ] },
        { titulo: "Ato penitencial", falas: [
          ["t", "Confesso a Deus todo-poderoso e a vós, irmãos e irmãs, que pequei muitas vezes por pensamentos e palavras, atos e omissões, por minha culpa, minha culpa, minha tão grande culpa. E peço à Virgem Maria, aos anjos e santos e a vós, irmãos e irmãs, que rogueis por mim a Deus, nosso Senhor."],
          ["p", "Deus todo-poderoso tenha compaixão de nós, perdoe os nossos pecados e nos conduza à vida eterna."], ["t", "Amém."],
        ] },
        { titulo: "Senhor, tende piedade (Kyrie)", falas: [
          ["p", "Senhor, tende piedade de nós."], ["t", "Senhor, tende piedade de nós."],
          ["p", "Cristo, tende piedade de nós."], ["t", "Cristo, tende piedade de nós."],
          ["p", "Senhor, tende piedade de nós."], ["t", "Senhor, tende piedade de nós."],
        ] },
        { titulo: "Glória", nota: "Nos domingos (exceto Advento e Quaresma), solenidades e festas.", falas: [
          ["t", "Glória a Deus nas alturas, e paz na terra aos homens por Ele amados. Senhor Deus, rei dos céus, Deus Pai todo-poderoso: nós vos louvamos, nós vos bendizemos, nós vos adoramos, nós vos glorificamos, nós vos damos graças por vossa imensa glória. Senhor Jesus Cristo, Filho Unigênito, Senhor Deus, Cordeiro de Deus, Filho de Deus Pai, vós que tirais o pecado do mundo, tende piedade de nós. Vós que tirais o pecado do mundo, acolhei a nossa súplica. Vós que estais à direita do Pai, tende piedade de nós. Só vós sois o Santo, só vós, o Senhor, só vós, o Altíssimo, Jesus Cristo, com o Espírito Santo, na glória de Deus Pai. Amém."],
        ] },
        { titulo: "Oração do dia (Coleta)", falas: [
          ["p", "Oremos…"], ["r", "Breve silêncio. O padre reza a oração do dia (veja em “Orações e antífonas” na liturgia)."], ["t", "Amém."],
        ] },
      ],
    },
    {
      parte: "Liturgia da Palavra",
      itens: [
        { titulo: "Leituras", falas: [
          ["r", "Ao fim da 1ª e da 2ª leitura:"], ["p", "Palavra do Senhor."], ["t", "Graças a Deus."],
        ] },
        { titulo: "Evangelho", falas: [
          ["p", "O Senhor esteja convosco."], ["t", "Ele está no meio de nós."],
          ["p", "Proclamação do Evangelho de Jesus Cristo segundo N."], ["t", "Glória a vós, Senhor."],
          ["r", "Ao fim:"], ["p", "Palavra da Salvação."], ["t", "Glória a vós, Senhor."],
        ] },
        { titulo: "Profissão de fé (Creio)", nota: "Nos domingos e solenidades. Pode-se usar também o Símbolo dos Apóstolos.", falas: [
          ["t", "Creio em um só Deus, Pai todo-poderoso, criador do céu e da terra, de todas as coisas visíveis e invisíveis. Creio em um só Senhor, Jesus Cristo, Filho Unigênito de Deus, nascido do Pai antes de todos os séculos: Deus de Deus, luz da luz, Deus verdadeiro de Deus verdadeiro; gerado, não criado, consubstancial ao Pai. Por ele todas as coisas foram feitas. E por nós, homens, e para a nossa salvação, desceu dos céus:"],
          ["r", "Todos se inclinam:"],
          ["t", "e se encarnou pelo Espírito Santo, no seio da Virgem Maria, e se fez homem."],
          ["t", "Também por nós foi crucificado sob Pôncio Pilatos; padeceu e foi sepultado. Ressuscitou ao terceiro dia, conforme as Escrituras, e subiu aos céus, onde está sentado à direita do Pai. E de novo há de vir, em sua glória, para julgar os vivos e os mortos; e o seu reino não terá fim. Creio no Espírito Santo, Senhor que dá a vida, e procede do Pai e do Filho; e com o Pai e o Filho é adorado e glorificado: ele que falou pelos profetas. Creio na Igreja, una, santa, católica e apostólica. Professo um só batismo para remissão dos pecados. E espero a ressurreição dos mortos e a vida do mundo que há de vir. Amém."],
        ] },
        { titulo: "Oração dos fiéis", falas: [
          ["r", "A cada prece, a comunidade responde com a invocação proposta, por exemplo:"], ["t", "Senhor, escutai a nossa prece."],
        ] },
      ],
    },
    {
      parte: "Liturgia Eucarística",
      itens: [
        { titulo: "Apresentação das oferendas", falas: [
          ["p", "Bendito sejais, Senhor, Deus do universo, pelo pão que recebemos de vossa bondade…"], ["t", "Bendito seja Deus para sempre!"],
          ["p", "Orai, irmãos e irmãs, para que o meu e o vosso sacrifício seja aceito por Deus Pai todo-poderoso."],
          ["t", "Receba o Senhor por tuas mãos este sacrifício, para glória do seu nome, para nosso bem e de toda a santa Igreja."],
        ] },
        { titulo: "Prefácio", falas: [
          ["p", "O Senhor esteja convosco."], ["t", "Ele está no meio de nós."],
          ["p", "Corações ao alto."], ["t", "O nosso coração está em Deus."],
          ["p", "Demos graças ao Senhor, nosso Deus."], ["t", "É nosso dever e nossa salvação."],
        ] },
        { titulo: "Santo", falas: [
          ["t", "Santo, Santo, Santo, Senhor, Deus do universo! O céu e a terra proclamam a vossa glória. Hosana nas alturas! Bendito o que vem em nome do Senhor! Hosana nas alturas!"],
        ] },
        { titulo: "Mistério da fé", falas: [
          ["p", "Mistério da fé!"],
          ["t", "Anunciamos, Senhor, a vossa morte e proclamamos a vossa ressurreição. Vinde, Senhor Jesus!"],
        ] },
        { titulo: "Doxologia final", falas: [
          ["p", "Por Cristo, com Cristo, e em Cristo, a vós, Deus Pai todo-poderoso, na unidade do Espírito Santo, toda honra e toda glória, por todos os séculos dos séculos."], ["t", "Amém."],
        ] },
      ],
    },
    {
      parte: "Rito da Comunhão",
      itens: [
        { titulo: "Pai-Nosso", falas: [
          ["t", "Pai nosso que estais nos céus, santificado seja o vosso nome; venha a nós o vosso reino; seja feita a vossa vontade, assim na terra como no céu. O pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal."],
          ["p", "Livrai-nos de todos os males, ó Pai…"], ["t", "Vosso é o reino, o poder e a glória para sempre!"],
        ] },
        { titulo: "Rito da paz", falas: [
          ["p", "A paz do Senhor esteja sempre convosco."], ["t", "O amor de Cristo nos uniu."],
        ] },
        { titulo: "Cordeiro de Deus", falas: [
          ["t", "Cordeiro de Deus, que tirais o pecado do mundo, tende piedade de nós. Cordeiro de Deus, que tirais o pecado do mundo, tende piedade de nós. Cordeiro de Deus, que tirais o pecado do mundo, dai-nos a paz."],
        ] },
        { titulo: "Comunhão", falas: [
          ["p", "Felizes os convidados para a Ceia do Senhor. Eis o Cordeiro de Deus, que tira o pecado do mundo."],
          ["t", "Senhor, eu não sou digno(a) de que entreis em minha morada, mas dizei uma palavra e serei salvo(a)."],
          ["p", "O Corpo de Cristo."], ["t", "Amém."],
        ] },
      ],
    },
    {
      parte: "Ritos finais",
      itens: [
        { titulo: "Bênção e despedida", falas: [
          ["p", "O Senhor esteja convosco."], ["t", "Ele está no meio de nós."],
          ["p", "Abençoe-vos Deus todo-poderoso, Pai e Filho e Espírito Santo."], ["t", "Amém."],
          ["p", "Ide em paz, e o Senhor vos acompanhe."], ["t", "Graças a Deus."],
        ] },
      ],
    },
  ],

  /* ---------- Terço ---------- */
  misterios: {
    gozosos: { nome: "Mistérios Gozosos", dias: "segunda-feira e sábado", itens: [
      ["A Anunciação do Anjo a Maria", "Lc 1,26-38"],
      ["A Visitação de Maria a Isabel", "Lc 1,39-56"],
      ["O Nascimento de Jesus em Belém", "Lc 2,1-20"],
      ["A Apresentação de Jesus no Templo", "Lc 2,22-38"],
      ["A Perda e o Encontro de Jesus no Templo", "Lc 2,41-52"],
    ] },
    luminosos: { nome: "Mistérios Luminosos", dias: "quinta-feira", itens: [
      ["O Batismo de Jesus no Jordão", "Mt 3,13-17"],
      ["A Autorrevelação de Jesus nas Bodas de Caná", "Jo 2,1-12"],
      ["O Anúncio do Reino de Deus e o convite à conversão", "Mc 1,14-15"],
      ["A Transfiguração de Jesus", "Lc 9,28-36"],
      ["A Instituição da Eucaristia", "Lc 22,14-20"],
    ] },
    dolorosos: { nome: "Mistérios Dolorosos", dias: "terça-feira e sexta-feira", itens: [
      ["A Agonia de Jesus no Horto", "Lc 22,39-46"],
      ["A Flagelação de Jesus", "Jo 19,1"],
      ["A Coroação de Espinhos", "Mt 27,27-31"],
      ["Jesus carrega a Cruz até o Calvário", "Jo 19,16-17"],
      ["A Crucifixão e Morte de Jesus", "Lc 23,33-46"],
    ] },
    gloriosos: { nome: "Mistérios Gloriosos", dias: "quarta-feira e domingo", itens: [
      ["A Ressurreição de Jesus", "Mc 16,1-7"],
      ["A Ascensão de Jesus ao Céu", "At 1,6-11"],
      ["A Vinda do Espírito Santo", "At 2,1-13"],
      ["A Assunção de Maria ao Céu", "Ap 12,1"],
      ["A Coroação de Maria como Rainha do Céu e da Terra", "Ap 12,1"],
    ] },
  },
  // índice = dia da semana (0 = domingo)
  misteriosPorDia: ["gloriosos", "gozosos", "dolorosos", "gloriosos", "luminosos", "dolorosos", "gozosos"],
  comoRezarTerco: [
    "Faça o <strong>Sinal da Cruz</strong> e reze o <strong>Creio</strong>.",
    "Reze um <strong>Pai-Nosso</strong>, três <strong>Ave-Marias</strong> (pedindo fé, esperança e caridade) e um <strong>Glória</strong>.",
    "Para cada um dos cinco mistérios: anuncie o mistério, faça um instante de silêncio, reze um <strong>Pai-Nosso</strong>, dez <strong>Ave-Marias</strong> e um <strong>Glória</strong>.",
    "Depois de cada mistério, pode-se rezar a jaculatória de Fátima: <em>“Ó meu Jesus, perdoai-nos, livrai-nos do fogo do inferno, levai as almas todas para o céu e socorrei principalmente as que mais precisarem.”</em>",
    "Ao final, reze a <strong>Salve-Rainha</strong> e faça o Sinal da Cruz.",
  ],

  /* ---------- Exame de consciência ---------- */
  exame: [
    { titulo: "Amar a Deus sobre todas as coisas", perguntas: [
      "Reservo um tempo para rezar todos os dias? Rezo só quando preciso de algo?",
      "Coloquei outras coisas (dinheiro, trabalho, celular, aparência, prazer) acima de Deus?",
      "Busquei horóscopo, simpatias, cartomantes ou outras práticas supersticiosas?",
      "Tive vergonha de mostrar minha fé? Duvidei voluntariamente das verdades da fé?",
    ] },
    { titulo: "Não usar o santo nome de Deus em vão", perguntas: [
      "Usei o nome de Deus, de Jesus, de Maria ou dos santos sem respeito, com raiva ou em brincadeiras?",
      "Fiz juramentos falsos ou desnecessários? Deixei de cumprir promessas feitas a Deus?",
    ] },
    { titulo: "Guardar domingos e festas", perguntas: [
      "Faltei à Missa no domingo ou em dia de preceito sem motivo grave?",
      "Cheguei atrasado por descuido ou participei distraído, sem rezar?",
      "Fiz do domingo um dia de descanso, de família e de Deus, ou só mais um dia de trabalho e compras?",
    ] },
    { titulo: "Honrar pai e mãe", perguntas: [
      "Tratei meus pais com respeito, paciência e gratidão? Cuido deles quando precisam?",
      "Como pai ou mãe, eduquei meus filhos na fé, com tempo, presença e bom exemplo?",
      "Respeitei as autoridades legítimas e cumpri meus deveres de cidadão?",
    ] },
    { titulo: "Não matar", perguntas: [
      "Guardei rancor, ódio ou desejo de vingança? Recusei-me a perdoar?",
      "Feri alguém com palavras, agressões ou humilhações, inclusive na internet?",
      "Cuidei da minha saúde, ou abusei de álcool, comida, remédios ou outras substâncias?",
      "Coloquei vidas em risco no trânsito? Apoiei ou participei de um aborto?",
    ] },
    { titulo: "Não pecar contra a castidade", perguntas: [
      "Fui fiel ao meu cônjuge em pensamentos, palavras e atos?",
      "Consumi pornografia ou alimentei pensamentos impuros de forma consentida?",
      "Tratei as pessoas como objetos, desrespeitando sua dignidade?",
    ] },
    { titulo: "Não roubar", perguntas: [
      "Peguei o que não era meu, ou deixei de devolver algo emprestado?",
      "Fui honesto no trabalho, nos impostos, nos negócios, nos preços e nos contratos?",
      "Desperdicei dinheiro ou fui indiferente aos que passam necessidade?",
    ] },
    { titulo: "Não levantar falso testemunho", perguntas: [
      "Menti? Exagerei ou distorci fatos para me favorecer?",
      "Falei mal dos outros, espalhei fofocas ou revelei segredos?",
      "Julguei precipitadamente as intenções alheias?",
    ] },
    { titulo: "Não cobiçar as coisas alheias", perguntas: [
      "Tive inveja do que os outros têm ou são?",
      "Vivo insatisfeito, comparando-me e desejando sempre mais?",
      "Alimentei desejos por pessoas comprometidas?",
    ] },
  ],
  comoConfessar: [
    "<strong>Prepare-se</strong>: peça luz ao Espírito Santo e faça com calma o exame de consciência.",
    "<strong>Arrependa-se</strong> de verdade, com o propósito de não pecar mais.",
    "Ao chegar, faça o <strong>Sinal da Cruz</strong> e diga há quanto tempo foi sua última confissão.",
    "<strong>Conte seus pecados</strong> com simplicidade e sinceridade, sem esconder os graves.",
    "Ouça os conselhos do padre e a <strong>penitência</strong> que ele propõe.",
    "Reze o <strong>Ato de Contrição</strong> e receba a absolvição.",
    "Cumpra a penitência o quanto antes e <strong>agradeça</strong> a Deus pelo perdão.",
  ],

  /* ---------- Glossário ---------- */
  glossario: [
    ["Aclamação ao Evangelho", "Canto que precede o Evangelho, geralmente com “Aleluia” (na Quaresma, com outra aclamação), saudando Cristo que vai falar."],
    ["Aleluia", "Palavra hebraica que significa “louvai o Senhor”. Não é cantada durante a Quaresma."],
    ["Altar", "Mesa onde se celebra o sacrifício eucarístico; símbolo do próprio Cristo."],
    ["Ambão", "Lugar elevado de onde se proclama a Palavra de Deus."],
    ["Amém", "“Assim seja”, “é verdade”: adesão da comunidade ao que foi rezado."],
    ["Antífona", "Frase curta, geralmente bíblica, cantada ou recitada na entrada e na comunhão."],
    ["Assembleia", "O povo de Deus reunido para celebrar; todos participam da liturgia."],
    ["Casula", "Veste externa usada pelo padre na Missa, da cor litúrgica do dia."],
    ["Cálice", "Vaso sagrado onde se consagra o vinho."],
    ["Coleta", "Oração do dia, que “recolhe” as intenções de todos após o “Oremos”."],
    ["Consagração", "Momento em que, pelas palavras de Cristo e pela ação do Espírito Santo, o pão e o vinho se tornam o Corpo e o Sangue de Jesus."],
    ["Doxologia", "Fórmula de louvor à Santíssima Trindade, como o “Por Cristo, com Cristo…”."],
    ["Epiclese", "Invocação do Espírito Santo sobre as oferendas e sobre a comunidade."],
    ["Estola", "Faixa usada sobre os ombros pelo padre (e de forma transversal pelo diácono), sinal do ministério ordenado."],
    ["Homilia", "Explicação da Palavra de Deus feita pelo padre ou diácono após o Evangelho."],
    ["Hóstia", "Pão ázimo (sem fermento) usado na Eucaristia; a palavra significa “vítima oferecida”."],
    ["Kyrie", "“Senhor, tende piedade”, em grego (Kyrie, eleison)."],
    ["Lecionário", "Livro com as leituras bíblicas da Missa, organizado segundo o calendário litúrgico."],
    ["Missal", "Livro com as orações e orientações para a celebração da Missa."],
    ["Oração Eucarística", "A grande oração de ação de graças e consagração, do Prefácio ao “Amém” final."],
    ["Oração dos fiéis", "Preces da comunidade pela Igreja, pelo mundo, pelos que sofrem e pela comunidade local."],
    ["Ordinário", "As partes da Missa que se repetem sempre (Glória, Creio, Santo…)."],
    ["Prefácio", "Início da Oração Eucarística, que dá graças a Deus pelo motivo da celebração; termina no Santo."],
    ["Preceito", "Obrigação que a Igreja pede aos fiéis, como participar da Missa aos domingos."],
    ["Presbítero", "O padre: ministro ordenado que preside a Eucaristia."],
    ["Próprio", "As partes da Missa que mudam a cada dia: leituras, orações, antífonas."],
    ["Sacrário", "Também chamado tabernáculo: onde se guarda a Eucaristia; a lâmpada acesa indica a presença de Cristo."],
    ["Salmo responsorial", "Salmo cantado ou recitado após a 1ª leitura, com um refrão repetido pelo povo."],
    ["Sequência", "Hino poético cantado antes da aclamação em algumas solenidades, como Páscoa e Pentecostes."],
    ["Tríduo Pascal", "Os três dias centrais do ano: Paixão, Morte e Ressurreição do Senhor."],
    ["Vigília", "Celebração na véspera de uma solenidade; a Vigília Pascal é a “mãe de todas as vigílias”."],
  ],
};
