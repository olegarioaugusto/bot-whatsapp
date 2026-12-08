/*
  Escalas de plantão - Divisão de Perícias em Locais de Crime (DPLC)
  Como atualizar: acrescente um novo mês em ESCALAS.meses com a chave "AAAA-MM".
  Cada linha: DIA | turno: nome, nome | turno: nome
  Turnos aceitos: 24h, 12h, 12h diurno, 6h, necropsia 24h (a carga horária é o número antes do h). Dia sem ninguém: deixe só o número.
  Peritos: escreva o tipo antes da carga horária, conforme o bloco da planilha:
    "ocorrência 24h: ..." / "ocorrência 12h: ..." / "laudo 12h: ..." / "laudo 24h: ..."
  Sem tipo (fotógrafos, condutores, atendimento): só a carga horária.
  Turno noturno (19h às 7h): "noite 12h: ...". Sem "noite", 12h vale das 7h às 19h.
  Plantão em hora extra (AC4): "Nome (AC4)"; se a escala não disser quem é, escreva só "AC4".
  Divisão sem escala no mês: não inclua a chave (aparece como "não cadastrada").
*/
window.ESCALAS = {
  /* Compor equipe: perito que dirige quando não há condutor nem fotógrafo na base.
     ativo: mostra a aba. janelaDias: período do histórico que conta para a fila.
     grupos: divisões cujos peritos de ocorrência concorrem (laudo nunca entra).
     ordem: critérios de desempate, do mais forte ao mais fraco:
       saidasHoje (menos saídas da base no plantão do dia), composicoes (dirigiu menos vezes na janela),
       ultima (há mais tempo sem dirigir), saidasJanela (menos saídas da base na janela),
       rodizio (ordem alfabética circular, começando depois do último que dirigiu), nome (alfabética simples). */
  equipe: {
    ativo: false,
    janelaDias: 180,
    grupos: ["hom", "pat", "tra", "seeng", "iml"],
    ordem: ["saidasHoje", "composicoes", "ultima", "saidasJanela", "rodizio"]
  },
  /* Aba Passo a passo. Cada item tem "t" (título) e um destes:
     "url" (link do PDF original), "notas" (linhas de texto) ou "pares" (lista nome - código).
     "id" liga o item ao roteiro transcrito em passos.js, que abre dentro do app.
     O id "atas" abre a página das atas de reunião (conteúdo em atas.js, que fica fora do repositório). */
  passos: {
    titulo: "Passo a passo Homicídios",
    itens: [
      { t: "Troca de serviço", url: "https://bit.ly/4gbG5Li", id: "troca" },
      { t: "Resposta Pendências - PROJUDI", url: "https://bit.ly/ProJd", id: "projudi" },
      { t: "RAI Escala", url: "https://bit.ly/4jvQd2x", id: "rai" },
      { t: "Férias", url: "https://bit.ly/4Bim26k", id: "ferias" },
      { t: "Licença Capacitação", url: "https://bit.ly/Capc", id: "capacitacao" },
      { t: "Atestado Médico", url: "https://bit.ly/3Xfhvmp", id: "atestado" },
      { t: "RG Legado", url: "https://bit.ly/3Y9FFin", id: "rg" },
      { t: "Recadastramento Anual", url: "https://bit.ly/49GFKfW", id: "recad" },
      { t: "Bluestar", notas: [
        "O kit para realização do exame se encontra no armário trancado do atendimento.",
        "ATENÇÃO: SEMPRE que usar um kit, informar imediatamente ao Coordenador, juntamente com o PDF da requisição do ODIN, para que novos kits sejam solicitados."
      ] },
      { t: "SEI Reuniões", notas: [
        "202500016043797 – O SEI apresenta as atas de reuniões realizadas na Divisão a partir de Outubro/2025."
      ], id: "atas" },
      { t: "Unidades SEI DPCI", pares: [
        ["Homicídios", "24133"],
        ["DPLC", "24132"],
        ["Gerência", "24035"],
        ["Apoio RH", "24121"],
        ["RH", "24159"],
        ["Central de trâmite de ofícios", "24123"]
      ] }
    ]
  },
  divisoes: [
    { id: "hom", nome: "Homicídios", grupo: "Peritos Criminais", sigla: "DPCV", cor: "#d0021b" },
    { id: "pat", nome: "Patrimônio", grupo: "Peritos Criminais", sigla: "DPVL", cor: "#1d5fd1" },
    { id: "tra", nome: "Trânsito", grupo: "Peritos Criminais", sigla: "DPCT", cor: "#d98200" },
    { id: "seeng", nome: "SEENG", grupo: "Peritos Criminais", sigla: "SEENG", cor: "#0f8a7a" },
    { id: "iml", nome: "IML-Vet", grupo: "Peritos Criminais", sigla: "IML-Vet", cor: "#4f8a1f" },
    { id: "fot", nome: "Fotógrafos", grupo: "Fotógrafos Criminalísticos", sigla: "Fotografia", cor: "#7046c2" },
    { id: "con", nome: "Condutores", grupo: "Condutores de viatura", sigla: "Condutores", cor: "#56606e" },
    { id: "ate", nome: "Atendimento", grupo: "Atendente do plantão", sigla: "DPLC/DPCE", cor: "#b8327a" }
  ],
  meses: {
    "2026-12": {
      fontes: {
        hom: "Escala do DPCV dez/2026 - Hugo Cesar Pereira Santos, 22/11/2026",
        pat: "Escala dos peritos do DPVL dez/2026 - Thiago Sirqueira Gomes de Abreu, 19/11/2026",
        tra: "Escala dos peritos do DPCT dez/2026 - Márcio Resende e Silva, 18/11/2026",
        seeng: "Escala SEENG dez/2026 - Warley Alves Ferreira, 16/11/2026",
        iml: "Escala IML-Vet dez/2026 (foto do mural)",
        fot: "Fotógrafos plantão dez/2026 - Aline Corado Gomes, 23/11/2026",
        con: "Escala dos condutores dez/2026 - Aline Corado Gomes, 23/11/2026",
        ate: "Atendimento plantão DPLC/DPCE dez/2026 - Aline Corado Gomes, 23/11/2026"
      },
      hom: `
01 | ocorrência 24h: Paulo, Tarcizio | laudo 12h: Hugo Cesar
02 | ocorrência 24h: Hesther, Tarcizio | laudo 12h: Hugo Cesar, Rogério
03 | ocorrência 24h: Paulo, Percilia | laudo 12h: Hugo Cesar, Rogério
04 | ocorrência 24h: Lidiane, Olegário
05 | ocorrência 24h: Diogo, Paulo | laudo 12h: Olegário, Wagner
06 | ocorrência 24h: Daniel, Percilia | laudo 12h: Diogo, Paulo, Wagner
07 | ocorrência 24h: Hugo Lincoln, Wagner | laudo 12h: Daniel, Hesther, Hugo Cesar, Lidiane, Lívia, Tarcizio
08 | ocorrência 24h: Daniel, Rogério | laudo 12h: Camila, Hugo Cesar, Percilia, Tarcizio
09 | ocorrência 24h: Hesther, Lidiane | laudo 12h: Daniel, Hugo Cesar, Hugo Lincoln, Rogério, Tarcizio
10 | ocorrência 24h: Paulo, Percilia, Camila | laudo 12h: Daniel, Hugo Cesar, Olegário, Rogério, Tarcizio
11 | ocorrência 24h: Hugo Lincoln, Olegário | laudo 12h: Lívia, Tarcizio
12 | ocorrência 24h: Lívia, Paulo | laudo 12h: Diogo, Olegário, Wagner
13 | ocorrência 24h: Diogo, Lívia | laudo 12h: Paulo, Wagner
14 | ocorrência 24h: Hesther, Wagner | laudo 12h: Henrique, Hugo Cesar, Hugo Lincoln, Lidiane, Paulo, Tarcizio
15 | ocorrência 24h: Daniel, Hugo Lincoln | laudo 12h: Hugo Cesar, Paulo, Percilia
16 | ocorrência 24h: Henrique, Lidiane | laudo 12h: Daniel, Hesther, Hugo Cesar, Percilia, Rogério
17 | ocorrência 24h: Diogo, Percilia, Camila | laudo 12h: Daniel, Henrique, Hugo Cesar, Rogério
18 | ocorrência 24h: Henrique, Rogério | laudo 12h: Hugo Lincoln, Lívia, Wagner
19 | ocorrência 24h: Diogo, Lívia | laudo 12h: Olegário, Wagner
20 | ocorrência 24h: Henrique, Lívia, Camila | laudo 12h: Diogo
21 | ocorrência 24h: Daniel, Wagner | laudo 12h: Hesther, Hugo Cesar, Lidiane, Percilia
22 | ocorrência 24h: Percilia, Rogério | laudo 12h: Daniel, Hugo Cesar
23 | ocorrência 24h: Hesther, Hugo Lincoln, Camila | laudo 12h: Hugo Cesar
24 | ocorrência 24h: Olegário, Tarcizio
25 | ocorrência 24h: Lidiane, Rogério | laudo 12h: Hesther
26 | ocorrência 24h: Lívia, Olegário | laudo 12h: Diogo
27 | ocorrência 24h: Diogo, Olegário, Camila | laudo 12h: Henrique, Lívia
28 | ocorrência 24h: Hesther, Hugo Lincoln | laudo 12h: Henrique, Lidiane
29 | ocorrência 24h: Henrique, Wagner
30 | ocorrência 24h: Henrique, Lidiane | laudo 12h: Hugo Lincoln
31 | ocorrência 24h: Camila, Tarcizio
`,
      pat: `
01 | ocorrência 24h: Rafaello, Renato | laudo 12h: Andrea, Marcos José
02 | ocorrência 24h: Rafaello, Solon | laudo 12h: Denise, Fernando Tomaim, Renato
03 | ocorrência 24h: Renato, Valquiria | laudo 12h: Solon
04 | ocorrência 24h: Moisés, Rafaello | laudo 12h: Fernando Tomaim, Valquiria, Vinicius
05 | ocorrência 24h: Tiago Leal | ocorrência 12h: Renato | laudo 12h: Rafaello, Vinicius
06 | ocorrência 24h: Tiago Leal | laudo 12h: Rafaello, Renato
07 | ocorrência 24h: Moisés, Solon | laudo 12h: Andrea, Marcos José
08 | ocorrência 24h: Andrea, Vinicius | laudo 12h: Marcos José
09 | ocorrência 24h: Marcos José, Solon | laudo 12h: Denise
10 | ocorrência 24h: Denise, Valquiria | laudo 12h: Solon
11 | ocorrência 24h: Andrea, Denise | laudo 12h: Moisés, Valquiria
12 | ocorrência 24h: Tiago Leal | laudo 12h: Vinicius
13 | ocorrência 24h: Tiago Leal, Vinicius
14 | ocorrência 24h: Marcos José, Moisés
15 | ocorrência 24h: Denise, Valquiria | laudo 12h: Solon
16 | ocorrência 24h: Fernando Tomaim, Marcos José | laudo 12h: Denise, Moisés
17 | ocorrência 24h: Andrea, Valquiria
18 | ocorrência 24h: Denise, Moisés | laudo 12h: Fernando Tomaim, Valquiria
19 | ocorrência 24h: Andrea | laudo 12h: Tiago Leal
20 | ocorrência 24h: Valquiria, Vinicius | laudo 12h: Tiago Leal
21 | ocorrência 24h: Fernando Tomaim, Moisés | laudo 12h: Andrea, Denise, Valquiria
22 | ocorrência 24h: Fernando Tomaim, Marcos José | laudo 12h: Fábio
23 | ocorrência 24h: Denise, Solon | laudo 12h: Fábio, Fernando Tomaim, Marcos José, Moisés
24 | ocorrência 24h: Marcos José
25 | ocorrência 24h: Solon | laudo 12h: Tiago Leal
26 | ocorrência 24h: Tiago Leal | ocorrência 12h: Fábio | laudo 12h: Rafaello, Vinicius
27 | ocorrência 24h: Rafaello, Vinicius | laudo 12h: Tiago Leal
28 | ocorrência 24h: Fernando Tomaim, Rafaello | laudo 12h: Andrea
29 | ocorrência 24h: Andrea, Fábio | laudo 12h: Solon
30 | ocorrência 24h: Fábio, Fernando Tomaim | laudo 12h: Moisés, Rafaello
31 | ocorrência 24h: Vinicius
`,
      tra: `
01 | ocorrência 24h: Mariana Rosa | laudo 12h: Thatiany, Lívia
02 | ocorrência 24h: Lívia | laudo 12h: Thatiany
03 | ocorrência 24h: Eduardo | laudo 12h: Lívia, Mariana Rosa
04 | ocorrência 24h: Alysson | laudo 12h: Eduardo, Jerfferson, Mariana Rosa
05 | ocorrência 24h: Alysson | laudo 12h: Eduardo
06 | ocorrência 24h: Eduardo
07 | ocorrência 24h: Thatiany
08 | ocorrência 24h: Mariana Rosa
09 | ocorrência 24h: Eduardo | laudo 12h: Gyzele Xavier
10 | ocorrência 24h: Mariana Rosa | laudo 12h: Thatiany
11 | ocorrência 24h: Lívia | laudo 12h: Thatiany
12 | ocorrência 24h: Thatiany | laudo 12h: Eduardo, Alysson
13 | ocorrência 24h: Eduardo | laudo 12h: Gyzele Xavier
14 | ocorrência 24h: Jerfferson | laudo 12h: Eduardo
15 | ocorrência 24h: Eduardo | laudo 12h: Jerfferson, Mariana Rosa
16 | ocorrência 24h: Alysson | laudo 12h: Gyzele Xavier, Mariana Rosa
17 | ocorrência 24h: Mariana Rosa | laudo 12h: Alysson
18 | ocorrência 24h: Thatiany
19 | ocorrência 24h: Alysson
20 | ocorrência 24h: Gyzele Xavier | laudo 12h: Alysson
21 | ocorrência 24h: Gyzele Xavier
22 | ocorrência 24h: Thatiany
23 | ocorrência 24h: Alysson
24 | laudo 12h: Alysson, Jerfferson
25 | ocorrência 24h: Thatiany
26 | ocorrência 24h: Lívia
27 | ocorrência 24h: Lívia
28 | ocorrência 24h: Gyzele Xavier
29 | ocorrência 24h: Mariana Rosa | laudo 12h: Gyzele Xavier, Lívia
30 | ocorrência 24h: Jerfferson
31
`,
      seeng: `
01 | 24h: Felipe | 12h: Giovanni
02 | 12h: Celso, Felipe | noite 12h: Danilo
03 | 24h: Giovanni | 12h: Danilo
04 | 12h: Ernesto, Giovanni | noite 12h: Celso
05 | 24h: Celso
06 | 12h: Celso | noite 12h: André
07 | 24h: André | 12h: Danilo
08 | 24h: Felipe | 12h: André
09 | 24h: Danilo | 12h: Celso
10 | 24h: Giovanni | 12h: Danilo
11 | 12h: Ernesto, Giovanni | noite 12h: Celso
12 | 24h: Celso
13 | 12h: Celso | noite 12h: Giovanni
14 | 24h: André | 12h: Giovanni
15 | 24h: Felipe | 12h: André
16 | 12h: Celso, Felipe | noite 12h: Danilo
17 | 12h: Danilo, Giovanni | noite 12h: Celso
18 | 12h: Celso, Danilo | noite 12h: Ernesto
19 | 24h: Ernesto
20 | 12h: Ernesto | noite 12h: Giovanni
21 | 12h: Celso, Giovanni | noite 12h: Ernesto
22 | 24h: Felipe | 12h: Ernesto
23 | 12h: Ernesto, Felipe | noite 12h: AC4
24 | 12h: AC4 | noite 12h: Ernesto
25 | 24h: Ernesto
26 | 12h: Ernesto | noite 12h: Felipe
27 | 12h: Felipe | noite 12h: Giovanni
28 | 12h: Ernesto, Giovanni | noite 12h: Danilo
29 | 24h: Danilo | 12h: AC4
30 | 12h: Danilo, Felipe | noite 12h: AC4
31 | 12h: AC4 | noite 12h: Danilo
`,
      iml: `
01 | 24h: Stephanie | 12h: Daniel
02 | 24h: Cíntia | 12h: Daniel, Renato
03 | 24h: Marcos | 12h: Daniel
04 | necropsia 24h: Stephanie | 24h: Fernanda | 12h: Daniel, Renato
05 | 24h: Stephanie
06 | 24h: Bruna
07 | 24h: Cíntia, Fernanda | 12h: Daniel, Renato
08 | 24h: Marcos | 12h: Daniel
09 | 24h: Stephanie | 12h: Renato
10 | 24h: Cíntia
11 | necropsia 24h: Marcos | 12h: Renato
12 | 24h: Marcos | 12h: Renato
13 | 24h: Cíntia
14 | 24h: Marcos | 12h: Renato
15 | 24h: Marcos | 12h: Daniel
16 | 24h: Fernanda, Stephanie | 12h: Renato
17 | 24h: Bruna | 12h: Daniel
18 | necropsia 24h: Fernanda | 12h: Daniel, Renato
19 | 24h: Fernanda | 12h: Daniel
20 | 24h: Marcos
21 | 24h: Bruna | 12h: Renato
22 | 24h: Bruna, Fernanda | 12h: Daniel
23 | 24h: Fernanda | 12h: Renato
24 | 24h: Stephanie | 12h: Daniel
25 | 24h: Stephanie
26 | necropsia 24h: Bruna | 12h: Renato
27 | 24h: Cíntia
28 | 24h: Bruna | 12h: Renato
29 | 24h: Cíntia | 12h: Daniel
30 | 24h: Bruna | 12h: Daniel, Renato
31 | 24h: Cíntia
`,
      fot: `
01
02 | 24h: Leandro
03 | 24h: Wellington
04
05 | 6h: Josafá
06 | 24h: Wellington
07 | 24h: Leandro
08 | 24h: Josafá
09 | 24h: Leandro
10 | 24h: Wellington
11 | 24h: Josafá
12
13 | 24h: Wellington
14 | 24h: Leandro
15 | 24h: Josafá
16 | 24h: Leandro
17 | 24h: Wellington
18 | 24h: Josafá
19
20 | 24h: Wellington
21 | 24h: Leandro
22 | 24h: Josafá
23
24
25
26 | 24h: Wellington
27
28 | 24h: Leandro
29
30
31
`,
      con: `
01 | 24h: Sebastião, José Cláudio
02 | 24h: Valter
03 | 24h: José Cláudio, Sebastião
04 | 24h: Valter
05 | 24h: Deisyenne
06 | 24h: Aline, Deisyenne
07 | 24h: Sebastião, Valter
08 | 24h: Aline, Sebastião
09 | 24h: Valter, José Cláudio
10 | 24h: Sebastião | 12h: Aline
11 | 24h: Valter
12 | 24h: Sebastião, Deisyenne
13 | 24h: Deisyenne, Sebastião
14
15 | 24h: José Cláudio, Aline
16 | 24h: Valter
17 | 24h: José Cláudio
18 | 24h: José Cláudio, Valter
19
20 | 24h: Oliveira
21
22
23 | 24h: Oliveira
24 | 24h: Oliveira
25
26 | 24h: Oliveira, José Cláudio
27 | 24h: Oliveira
28
29 | 24h: Oliveira
30 | 24h: Oliveira
31
`,
      ate: `
01 | 24h: Nivaldo
02 | 24h: Jadilnei
03 | 24h: Normand
04 | 24h: Nivaldo
05 | 24h: Hudson
06 | 24h: Jadilnei
07 | 24h: Normand
08 | 24h: Hudson
09 | 24h: Nivaldo
10 | 24h: Jadilnei
11 | 24h: Normand
12 | 24h: Hudson
13 | 24h: Nivaldo
14 | 24h: Jadilnei
15 | 24h: Hudson | 6h: Jadilnei
16 | 24h: Normand
17
18 | 24h: Nivaldo
19 | 24h: Hudson
20 | 24h: Normand
21
22
23
24 | 24h: Nivaldo
25 | 24h: Jadilnei
26 | 24h: Normand
27 | 24h: Hudson
28
29 | 24h: Normand
30
31 | 24h: Hudson
`
    },
    "2026-11": {
      fontes: {
        hom: "Escala do DPCV nov/2026 - Hugo Cesar Pereira Santos, 21/10/2026",
        pat: "Escala dos peritos do DPVL nov/2026 - Thiago Sirqueira Gomes de Abreu, 20/10/2026",
        tra: "Escala dos peritos do DPCT nov/2026 - Márcio Resende e Silva, 20/10/2026",
        fot: "Fotógrafos plantão nov/2026 - Aline Corado Gomes, 20/10/2026",
        con: "Escala dos condutores nov/2026 - Aline Corado Gomes, 19/10/2026",
        ate: "Atendimento plantão DPLC/DPCE nov/2026 - Aline Corado Gomes, 19/10/2026"
      },
      hom: `
01 | ocorrência 24h: Diogo, Fernanda | laudo 12h: Hesther, Lívia, Olegário
02 | ocorrência 24h: Lívia, Tarcizio | laudo 12h: Hugo Lincoln
03 | ocorrência 24h: Percilia, Tarcizio | laudo 12h: Hugo Cesar
04 | ocorrência 24h: Hesther, Lidiane | laudo 12h: Hugo Cesar
05 | ocorrência 24h: Paulo, Percilia | laudo 12h: Hugo Cesar, Kaisson
06 | ocorrência 24h: Hugo Lincoln, Rogério | laudo 12h: Kaisson, Lívia, Olegário
07 | ocorrência 24h: Lívia, Olegário | laudo 12h: Diogo, Fernanda, Hugo Lincoln
08 | ocorrência 24h: Diogo, Fernanda | laudo 12h: Henrique, Lívia, Olegário
09 | ocorrência 24h: Hugo Lincoln, Wagner | laudo 12h: Henrique, Hesther, Hugo Cesar, Lidiane
10 | ocorrência 24h: Kaisson, Paulo | laudo 12h: Henrique, Percilia, Tarcizio
11 | ocorrência 24h: Henrique, Hesther | laudo 12h: Tarcizio
12 | ocorrência 24h: Paulo, Percilia | laudo 12h: Fernanda, Hugo Cesar, Kaisson, Lidiane, Tarcizio
13 | ocorrência 24h: Henrique, Hugo Lincoln | laudo 12h: Kaisson, Olegário
14 | ocorrência 24h: Henrique, Lívia | laudo 12h: Diogo, Wagner
15 | ocorrência 24h: Diogo, Fernanda | laudo 12h: Lívia, Wagner
16 | ocorrência 24h: Henrique, Lidiane | laudo 12h: Hesther, Hugo Cesar, Hugo Lincoln, Kaisson, Rogério
17 | ocorrência 24h: Kaisson, Wagner | laudo 12h: Henrique, Hugo Cesar, Percilia, Rogério, Tarcizio
18 | ocorrência 24h: Hesther, Lidiane | laudo 12h: Henrique, Hugo Cesar, Rogério, Tarcizio
19 | ocorrência 24h: Paulo, Percilia | laudo 12h: Fernanda, Henrique, Hugo Cesar, Rogério, Tarcizio
20 | ocorrência 24h: Lívia, Rogério | laudo 12h: Hugo Lincoln, Olegário
21 | ocorrência 24h: Lívia, Olegário | laudo 12h: Diogo, Paulo, Wagner
22 | ocorrência 24h: Diogo, Fernanda | laudo 12h: Olegário, Paulo, Wagner
23 | ocorrência 24h: Hugo Lincoln, Wagner | laudo 12h: Hesther, Hugo Cesar, Lidiane, Rogério
24 | ocorrência 24h: Kaisson, Percilia | laudo 12h: Hesther, Hugo Cesar, Rogério
25 | ocorrência 24h: Hesther, Lidiane | laudo 12h: Hugo Cesar, Rogério
26 | ocorrência 24h: Fernanda, Paulo | laudo 12h: Hugo Cesar, Kaisson, Percilia, Rogério
27 | ocorrência 24h: Kaisson, Tarcizio | laudo 12h: Hugo Lincoln, Lidiane, Rogério
28 | ocorrência 24h: Olegário, Tarcizio | laudo 12h: Diogo, Paulo, Rogério, Wagner
29 | ocorrência 24h: Diogo, Olegário | laudo 12h: Fernanda, Paulo, Wagner
30 | ocorrência 24h: Lidiane, Wagner | laudo 12h: Hesther, Hugo Cesar, Hugo Lincoln, Percilia
`,
      pat: `
01 | ocorrência 24h: Marcos José, Rafaello
02 | ocorrência 24h: Fernando Tomaim, Rafaello
03 | ocorrência 24h: Marcos José, Renato
04 | ocorrência 24h: Fábio, Solon | laudo 12h: Denise, Marcos José, Renato, Solon
05 | ocorrência 24h: Marcos José, Valquiria | laudo 12h: Fábio
06 | ocorrência 24h: Andrea, Moisés | laudo 12h: Fernando Tomaim, Marcos José, Rafaello, Valquiria
07 | ocorrência 24h: Rafaello, Marcos José
08 | ocorrência 24h: Solon, Valquiria | laudo 12h: Marcos José, Rafaello
09 | ocorrência 24h: Fernando Tomaim, Moisés | laudo 12h: Marcos José
10 | ocorrência 24h: Andrea, Marcos José | laudo 12h: Solon
11 | ocorrência 24h: Denise, Fábio | laudo 12h: Andrea
12 | ocorrência 24h: Rony, Valquiria | laudo 12h: Andrea, Denise, Fábio, Renato
13 | ocorrência 24h: Andrea, Renato | laudo 12h: Fernando Tomaim, Moisés, Rony, Valquiria, Vinicius
14 | ocorrência 24h: Denise, Renato | laudo 12h: Vinicius
15 | ocorrência 24h: Rony, Vinicius | laudo 12h: Solon
16 | ocorrência 24h: Fernando Tomaim, Moisés | laudo 12h: Rony
17 | ocorrência 24h: Denise, Rony
18 | ocorrência 24h: Fábio, Solon | laudo 12h: Andrea, Denise, Moisés, Rony
19 | ocorrência 24h: Rony, Valquiria | laudo 12h: Andrea, Fábio, Renato
20 | ocorrência 24h: Renato, Vinicius | laudo 12h: Fernando Tomaim, Rony, Valquiria
21 | ocorrência 24h: Renato, Vinicius
22 | ocorrência 24h: Fábio, Rony
23 | ocorrência 24h: Fábio, Fernando Tomaim | laudo 12h: Moisés, Renato
24 | ocorrência 24h: Andrea, Vinicius | laudo 12h: Denise
25 | ocorrência 24h: Moisés, Solon | laudo 12h: Fábio
26 | ocorrência 24h: Denise, Valquiria | laudo 12h: Rafaello
27 | ocorrência 24h: Denise, Rafaello | laudo 12h: Fernando Tomaim, Valquiria, Vinicius, Moisés
28 | ocorrência 24h: Andrea, Rafaello | laudo 12h: Vinicius
29 | ocorrência 24h: Solon, Vinicius
30 | ocorrência 24h: Fernando Tomaim, Moisés | laudo 12h: Rafaello, Solon
`,
      tra: `
01 | ocorrência 24h: Jerfferson | laudo 12h: Eduardo
02 | ocorrência 24h: Lívia | laudo 12h: Jerfferson, Gyzele Xavier
03 | ocorrência 24h: Lívia | laudo 12h: Mariana Rosa, Thatiany
04 | ocorrência 24h: Eduardo
05 | ocorrência 24h: Eduardo | laudo 12h: Lívia, Mariana Rosa
06 | ocorrência 24h: Jerfferson
07 | ocorrência 24h: Mariana Rosa | laudo 12h: Alysson, Jerfferson
08 | ocorrência 24h: Gyzele Xavier | laudo 12h: Eduardo
09 | ocorrência 24h: Gyzele Xavier
10 | ocorrência 24h: Mariana Rosa | laudo 12h: Thatiany
11 | ocorrência 24h: Eduardo
12 | ocorrência 24h: Thatiany | laudo 12h: Mariana Rosa
13 | ocorrência 24h: Jerfferson
14 | ocorrência 24h: Alysson | laudo 12h: Eduardo, Jerfferson
15 | ocorrência 24h: Jerfferson | laudo 12h: Alysson, Eduardo
16 | ocorrência 24h: Gyzele Xavier
17 | ocorrência 24h: Mariana Rosa | laudo 12h: Thatiany, Gyzele Xavier
18 | ocorrência 24h: Thatiany
19 | ocorrência 24h: Eduardo
20 | ocorrência 24h: Mariana Rosa
21 | ocorrência 24h: Alysson
22 | ocorrência 24h: Eduardo | laudo 12h: Alysson, Gyzele Xavier
23 | ocorrência 24h: Alysson | laudo 12h: Lívia
24 | ocorrência 24h: Mariana Rosa | laudo 12h: Alysson, Lívia, Thatiany
25 | ocorrência 24h: Thatiany
26 | ocorrência 24h: Thatiany | laudo 12h: Mariana Rosa
27 | ocorrência 24h: Jerfferson
28 | ocorrência 24h: Alysson | laudo 12h: Jerfferson
29 | ocorrência 24h: Alysson | laudo 12h: Gyzele Xavier
30 | ocorrência 24h: Thatiany
`,
      fot: `
01 | 24h: David, Wellington
02 | 24h: Paulo
03 | 24h: Josafá
04 | 24h: Paulo
05 | 24h: Wellington
06 | 6h: Josafá
07 | 24h: Wellington
08 | 24h: David
09 | 24h: Paulo
10 | 24h: Josafá
11 | 24h: Paulo
12 | 24h: David
13
14 | 24h: Wellington
15 | 24h: David
16 | 24h: Paulo
17 | 24h: Josafá
18 | 24h: Paulo
19 | 24h: David
20 | 24h: Josafá
21 | 24h: Wellington
22 | 24h: David
23 | 24h: Paulo
24 | 24h: Paulo
25
26 | 24h: David
27 | 24h: Josafá
28 | 24h: Wellington
29 | 24h: Wellington
30
`,
      con: `
01 | 24h: Sebastião
02 | 24h: Sebastião
03 | 24h: José Cláudio, Aline
04
05 | 24h: Sebastião, José Cláudio
06
07 | 24h: Deisyenne, Sebastião
08 | 24h: Aline, Deisyenne
09
10 | 24h: José Cláudio, Aline
11 | 24h: Valter
12 | 24h: Deisyenne, José Cláudio
13 | 24h: Valter
14 | 24h: José Cláudio
15 | 24h: Deisyenne, Aline
16 | 24h: Deisyenne
17 | 24h: José Cláudio, Sebastião
18 | 24h: Valter
19 | 24h: Aline, Valter
20 | 24h: Oliveira
21 | 24h: Oliveira, José Cláudio
22 | 24h: Sebastião, Aline
23 | 24h: Valter, Oliveira
24 | 24h: Deisyenne, Sebastião
25 | 24h: Oliveira, Valter
26 | 24h: Valter, Oliveira
27
28 | 24h: Oliveira
29 | 24h: Aline, Deisyenne
30 | 24h: Oliveira
`,
      ate: `
01 | 24h: Elias
02 | 24h: Normand | 12h: Nivaldo
03 | 24h: Hudson
04 | 24h: Nivaldo, Normand
05 | 24h: Elias
06 | 24h: Nivaldo
07 | 24h: Normand
08 | 24h: Hudson
09 | 24h: Jadilnei
10 | 24h: Hudson
11 | 24h: Elias
12 | 24h: Normand
13 | 24h: Nivaldo
14 | 24h: Hudson
15 | 24h: Jadilnei
16 | 24h: Elias
17 | 24h: Hudson
18 | 24h: Jadilnei
19 | 24h: Elias | 6h: Jadilnei
20 | 24h: Nivaldo
21 | 24h: Hudson
22 | 24h: Nivaldo
23 | 24h: Normand, Elias
24 | 24h: Jadilnei
25 | 24h: Elias
26 | 24h: Normand
27 | 24h: Nivaldo
28 | 24h: Hudson
29 | 24h: Normand
30 | 24h: Jadilnei | 12h: Nivaldo
`
    }
  }
};
