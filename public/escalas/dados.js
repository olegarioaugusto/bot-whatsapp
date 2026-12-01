/*
  Escalas de plantão - Divisão de Perícias em Locais de Crime (DPLC)
  Como atualizar: acrescente um novo mês em ESCALAS.meses com a chave "AAAA-MM".
  Cada linha: DIA | turno: nome, nome | turno: nome
  Turnos aceitos: 24h, 12h, 12h diurno, 6h. Dia sem ninguém: deixe só o número.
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
01 | 24h: Diogo, Fernanda | 12h: Hesther, Lívia, Olegário
02 | 24h: Lívia, Tarcizio | 12h: Hugo Lincoln
03 | 24h: Percilia, Tarcizio | 12h: Hugo Cesar
04 | 24h: Hesther, Lidiane | 12h: Hugo Cesar
05 | 24h: Paulo, Percilia | 12h: Hugo Cesar, Kaisson
06 | 24h: Hugo Lincoln, Rogério | 12h: Kaisson, Lívia, Olegário
07 | 24h: Lívia, Olegário | 12h: Diogo, Fernanda, Hugo Lincoln
08 | 24h: Diogo, Fernanda | 12h: Henrique, Lívia, Olegário
09 | 24h: Hugo Lincoln, Wagner | 12h: Henrique, Hesther, Hugo Cesar, Lidiane
10 | 24h: Kaisson, Paulo | 12h: Henrique, Percilia, Tarcizio
11 | 24h: Henrique, Hesther | 12h: Tarcizio
12 | 24h: Paulo, Percilia | 12h: Fernanda, Hugo Cesar, Kaisson, Lidiane, Tarcizio
13 | 24h: Henrique, Hugo Lincoln | 12h: Kaisson, Olegário
14 | 24h: Henrique, Lívia | 12h: Diogo, Wagner
15 | 24h: Diogo, Fernanda | 12h: Lívia, Wagner
16 | 24h: Henrique, Lidiane | 12h: Hesther, Hugo Cesar, Hugo Lincoln, Kaisson, Rogério
17 | 24h: Kaisson, Wagner | 12h: Henrique, Hugo Cesar, Percilia, Rogério, Tarcizio
18 | 24h: Hesther, Lidiane | 12h: Henrique, Hugo Cesar, Rogério, Tarcizio
19 | 24h: Paulo, Percilia | 12h: Fernanda, Henrique, Hugo Cesar, Rogério, Tarcizio
20 | 24h: Lívia, Rogério | 12h: Hugo Lincoln, Olegário
21 | 24h: Lívia, Olegário | 12h: Diogo, Paulo, Wagner
22 | 24h: Diogo, Fernanda | 12h: Olegário, Paulo, Wagner
23 | 24h: Hugo Lincoln, Wagner | 12h: Hesther, Hugo Cesar, Lidiane, Rogério
24 | 24h: Kaisson, Percilia | 12h: Hesther, Hugo Cesar, Rogério
25 | 24h: Hesther, Lidiane | 12h: Hugo Cesar, Rogério
26 | 24h: Fernanda, Paulo | 12h: Hugo Cesar, Kaisson, Percilia, Rogério
27 | 24h: Kaisson, Tarcizio | 12h: Hugo Lincoln, Lidiane, Rogério
28 | 24h: Olegário, Tarcizio | 12h: Diogo, Paulo, Rogério, Wagner
29 | 24h: Diogo, Olegário | 12h: Fernanda, Paulo, Wagner
30 | 24h: Lidiane, Wagner | 12h: Hesther, Hugo Cesar, Hugo Lincoln, Percilia
`,
      pat: `
01 | 24h: Marcos José, Rafaello
02 | 24h: Fernando Tomaim, Rafaello
03 | 24h: Marcos José, Renato
04 | 24h: Fábio, Solon | 12h: Denise, Marcos José, Renato, Solon
05 | 24h: Marcos José, Valquiria | 12h: Fábio
06 | 24h: Andrea, Moisés | 12h: Fernando Tomaim, Marcos José, Rafaello, Valquiria
07 | 24h: Rafaello, Marcos José
08 | 24h: Solon, Valquiria | 12h: Marcos José, Rafaello
09 | 24h: Fernando Tomaim, Moisés | 12h: Marcos José
10 | 24h: Andrea, Marcos José | 12h: Solon
11 | 24h: Denise, Fábio | 12h: Andrea
12 | 24h: Rony, Valquiria | 12h: Andrea, Denise, Fábio, Renato
13 | 24h: Andrea, Renato | 12h: Fernando Tomaim, Moisés, Rony, Valquiria, Vinicius
14 | 24h: Denise, Renato | 12h: Vinicius
15 | 24h: Rony, Vinicius | 12h: Solon
16 | 24h: Fernando Tomaim, Moisés | 12h: Rony
17 | 24h: Denise, Rony
18 | 24h: Fábio, Solon | 12h: Andrea, Denise, Moisés, Rony
19 | 24h: Rony, Valquiria | 12h: Andrea, Fábio, Renato
20 | 24h: Renato, Vinicius | 12h: Fernando Tomaim, Rony, Valquiria
21 | 24h: Renato, Vinicius
22 | 24h: Fábio, Rony
23 | 24h: Fábio, Fernando Tomaim | 12h: Moisés, Renato
24 | 24h: Andrea, Vinicius | 12h: Denise
25 | 24h: Moisés, Solon | 12h: Fábio
26 | 24h: Denise, Valquiria | 12h: Rafaello
27 | 24h: Denise, Rafaello | 12h: Fernando Tomaim, Valquiria, Vinicius, Moisés
28 | 24h: Andrea, Rafaello | 12h: Vinicius
29 | 24h: Solon, Vinicius
30 | 24h: Fernando Tomaim, Moisés | 12h: Rafaello, Solon
`,
      tra: `
01 | 24h: Jerfferson | 12h: Eduardo
02 | 24h: Lívia | 12h: Jerfferson, Gyzele Xavier
03 | 24h: Lívia | 12h: Mariana Rosa, Thatiany
04 | 24h: Eduardo
05 | 24h: Eduardo | 12h: Lívia, Mariana Rosa
06 | 24h: Jerfferson
07 | 24h: Mariana Rosa | 12h: Alysson, Jerfferson
08 | 24h: Gyzele Xavier | 12h: Eduardo
09 | 24h: Gyzele Xavier
10 | 24h: Mariana Rosa | 12h: Thatiany
11 | 24h: Eduardo
12 | 24h: Thatiany | 12h: Mariana Rosa
13 | 24h: Jerfferson
14 | 24h: Alysson | 12h: Eduardo, Jerfferson
15 | 24h: Jerfferson | 12h: Alysson, Eduardo
16 | 24h: Gyzele Xavier
17 | 24h: Mariana Rosa | 12h: Thatiany, Gyzele Xavier
18 | 24h: Thatiany
19 | 24h: Eduardo
20 | 24h: Mariana Rosa
21 | 24h: Alysson
22 | 24h: Eduardo | 12h: Alysson, Gyzele Xavier
23 | 24h: Alysson | 12h: Lívia
24 | 24h: Mariana Rosa | 12h: Alysson, Lívia, Thatiany
25 | 24h: Thatiany
26 | 24h: Thatiany | 12h: Mariana Rosa
27 | 24h: Jerfferson
28 | 24h: Alysson | 12h: Jerfferson
29 | 24h: Alysson | 12h: Gyzele Xavier
30 | 24h: Thatiany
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
