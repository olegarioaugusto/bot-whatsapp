/*
  Escalas de plantão - Divisão de Perícias em Locais de Crime (DPLC)
  Como atualizar: acrescente um novo mês em ESCALAS.meses com a chave "AAAA-MM".
  Cada linha: DIA | turno: nome, nome | turno: nome
  Turnos aceitos: 24h, 12h, 12h diurno, 6h. Dia sem ninguém: deixe só o número.
  Peritos: escreva o tipo antes da carga horária, conforme o bloco da planilha:
    "ocorrência 24h: ..." / "ocorrência 12h: ..." / "laudo 12h: ..." / "laudo 24h: ..."
  Sem tipo (fotógrafos, condutores, atendimento): só a carga horária.
  Divisão sem escala no mês: não inclua a chave (aparece como "não cadastrada").
*/
window.ESCALAS = {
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
        hom: "Escala do DPCV dez/2026 - Hugo Cesar Pereira Santos, 22/11/2026"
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
