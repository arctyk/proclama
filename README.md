# Proclama

Site simples para acompanhar a **liturgia diária** da Missa, com uma **reflexão** para cada dia.

## Como funciona

- As leituras, o salmo, as orações e as antífonas vêm da [API Liturgia Diária](https://github.com/Dancrf/liturgia-diaria) (`https://liturgia.up.railway.app/v2/`).
- As reflexões ficam no arquivo [`reflexoes.json`](reflexoes.json), uma por data.
- O site é 100% estático (HTML + CSS + JavaScript), sem build.

## Estrutura

```
index.html        página única
css/style.css     visual (tema claro/escuro, cor litúrgica do dia)
js/app.js         busca a liturgia, navegação entre dias, abas
js/calendario.js  cálculo do calendário litúrgico (Páscoa, tempos, ciclos, solenidades — regras do Brasil)
js/lateral.js     menu lateral: tempo atual, calendário do mês, próximas celebrações, ano litúrgico
js/santos.js      santo do dia (datas fixas do Calendário Romano + próprio do Brasil)
js/conteudo.js    orações, Ordinário da Missa, mistérios do Terço, exame de consciência, glossário
js/paginas.js     páginas (#/terco, #/oracoes, #/ordinario…), anotações e horários de missa
js/conteudo2.js   gestos, dicas para leitores, pronúncias, novenas, Via-Sacra, Misericórdia, sacramentos, objetos da igreja
js/biblia.js      os 73 livros da Bíblia (contexto das leituras e plano de leitura anual)
js/avisos.js      Campanha da Fraternidade e intenções do Papa — ATUALIZAR UMA VEZ POR ANO
js/paginas2.js    Modo Missa, novenas, plano bíblico, jejum, caminhada, exportar agenda (.ics) etc.
js/recursos.js    ferramentas na leitura (ouvir, compartilhar, imagem, contexto, pronúncia), avisos do dia
manifest.webmanifest, sw.js, icons/   app instalável no celular e funcionamento sem internet
reflexoes.json    reflexões escritas, por data
```

## Adicionar uma reflexão

Inclua uma entrada em `reflexoes.json` com a data no formato `AAAA-MM-DD`.
Separe os parágrafos com `\n\n`:

```json
{
  "2026-12-09": {
    "titulo": "Vinde a mim",
    "texto": "Primeiro parágrafo...\n\nSegundo parágrafo...",
    "autor": "Seu nome"
  }
}
```

Dias sem reflexão mostram um roteiro curto de Lectio Divina com o Evangelho do dia.

## App no celular

O site pode ser instalado na tela inicial ("Adicionar à tela inicial") e funciona sem internet
com as liturgias já abertas. Isso só é ativado quando o site está publicado em **https**
(não em localhost). Ao alterar arquivos, aumente `VERSAO` em `sw.js` para os celulares
baixarem a nova versão.

## Manutenção anual

- `js/avisos.js`: tema da Campanha da Fraternidade (CNBB) e intenções mensais do Papa.
- `reflexoes.json`: novas reflexões.

## Rodar localmente

O site precisa ser servido por HTTP (abrir o arquivo direto não carrega as reflexões):

```powershell
python -m http.server 8080
```

Depois abra http://localhost:8080.

## Recursos

- Navegação entre dias (setas, calendário, teclas ← →) e link direto: `?data=2026-12-25`
- Abas: 1ª Leitura, Salmo, 2ª Leitura (quando houver) e Evangelho
- Cor litúrgica do dia aplicada ao visual
- Aumentar/diminuir letra e tema escuro (lembrados no navegador)
- Liturgias já abertas ficam guardadas no navegador
