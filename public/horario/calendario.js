/* CALENDÁRIO ESCOLAR - Rede estadual de Goiás (SIAP / SEDUC-GO)

   COMO EDITAR
   - Cada ano tem: inicio e fim do ano letivo, os totais oficiais (para conferência),
     a lista de eventos e, se houver, dias úteis sem aula além de feriado/recesso/férias.
   - Eventos: uma linha por data ou intervalo, no formato
       MM-DD | categoria | nome (opcional)
       MM-DD..MM-DD | categoria
   - Feriados municipais (categoria feriadomun) não constam do calendário estadual: a conferência
     com os totais oficiais ignora esses dias.
   - "aula: false" numa categoria = dia que conta como letivo para o Estado, mas sem aula
     para os alunos (trabalho coletivo, início do ano letivo).
   - Dia letivo = segunda a sexta, entre inicio e fim, que não seja feriado, recesso,
     férias nem esteja em "semAula". Sábados letivos vão em "sabadosLetivos".
   - Categorias disponíveis: veja CAT_CALENDARIO, abaixo ("curto" é o rótulo usado no celular; pode ter hífen invisível U+00AD marcando onde a palavra pode quebrar). */
window.CAT_CALENDARIO = {
  feriadomun:  { nome: "Feriado municipal", curto: "Feriado", cor: "#b8001f", letivo: false, municipal: true },
  feriado:     { nome: "Feriado",                                   curto: "Feriado", cor: "#e93323", letivo: false },
  recesso:     { nome: "Recesso escolar",                           curto: "Recesso", cor: "#9fce62", letivo: false },
  ferias:      { nome: "Férias",                                    curto: "Férias", cor: "#9fcbda", letivo: false },
  inicio:      { nome: "Início do ano letivo e trabalho coletivo",  curto: "Início ano letivo", cor: "#a3a3a3", aula: false },
  acolhimento: { nome: "Início / retorno das aulas",                curto: "Início aulas", cor: "#5c4a78" },
  trabalho:    { nome: "Trabalho coletivo",                         curto: "Trab. cole­tivo", cor: "#bfbfbf", aula: false },
  avaliacao:   { nome: "Avaliação",                                 curto: "Avalia­ção", cor: "#f6ce46", nota: "na legenda oficial, a mesma cor amarela serve para avaliação diagnóstica, formativa, externa/institucional, fluência leitora e MEC/CAEd" },
  blocos:      { nome: "Blocos de avaliações",                      curto: "Avalia­ções", cor: "#f6ce9f" },
  conselho:    { nome: "Conselho de classe / encerramento do bimestre", curto: "Conse­lho", cor: "#b86560" },
  culminancia: { nome: "Culminância eletiva",                       curto: "Culmi­nância", cor: "#f09e38" },
  paz:         { nome: "Dia Estadual da Paz na Escola",             curto: "Paz na Escola", cor: "#d6fdfe" },
  mariapenha:  { nome: "Dia e Semana Estadual da Lei Maria da Penha", curto: "Maria da Penha", cor: "#9168c6" },
  estudante:   { nome: "Dia do Estudante",                          curto: "Dia do Estu­dante", cor: "#0000f4" },
  transito:    { nome: "Dia e Semana Nacional de Trânsito nas Escolas", curto: "Trân­sito", cor: "#b1fc7b" },
  seguranca:   { nome: "Dia Nacional de Segurança e de Saúde nas Escolas", curto: "Segu­rança", cor: "#9999c8" },
  professor:   { nome: "Comemoração do Dia do Professor",           curto: "Dia do Profes­sor", cor: "#bb27f5" },
  familia:     { nome: "Dia Estadual da Família na Escola",         curto: "Família", cor: "#ec702d" },
  termino:     { nome: "Término das aulas / conselho de classe",    curto: "Término aulas", cor: "#194270" },
  atitude:     { nome: "Dia do Estudante de Atitude",               curto: "Estud. Atitude", cor: "#06cbf8" }
};

window.CALENDARIOS = {
  2026: {
    fonte: "Calendário Escolar 2026, SIAP (siap.educacao.go.gov.br)",
    inicio: "2026-01-19",
    fim: "2026-12-18",
    oficial: { semestre1: 106, semestre2: 95, total: 201, meses: [10, 17, 21, 18, 20, 20, 1, 21, 21, 19, 19, 14] },
    semAula: "10-15",
    sabadosLetivos: "",
    eventos: `
01-01 | feriado | Ano Novo
01-02 | recesso
01-05..01-09 | recesso
01-12..01-16 | recesso
01-19 | inicio
01-20 | acolhimento | Início das aulas e acolhimento dos estudantes
02-04 | trabalho
02-10..02-11 | avaliacao
02-16 | recesso
02-17 | feriado | Carnaval
02-18 | recesso
03-06 | trabalho
03-16 | blocos
03-20 | recesso
03-24..03-27 | blocos
04-02 | recesso
04-03 | feriado | Sexta-feira Santa
04-05 | feriado | Páscoa
04-10 | conselho
04-17 | paz
04-20 | recesso
04-21 | feriado | Tiradentes
05-01 | feriado | Dia do Trabalho
05-11 | feriadomun | Aniversário de Aparecida de Goiânia
05-06 | trabalho
06-04 | feriado | Corpus Christi
06-05 | recesso
06-08 | blocos
06-10..06-11 | avaliacao
06-16..06-19 | blocos
06-24 | culminancia
06-30 | conselho
07-01..07-30 | ferias
07-31 | trabalho
08-03 | acolhimento | Retorno das aulas
08-07 | mariapenha
08-11 | estudante
09-07 | feriado | Independência do Brasil
09-14 | blocos
09-16 | trabalho
09-18 | transito
09-22..09-25 | blocos
10-06 | avaliacao
10-07 | conselho
10-09 | seguranca
10-12 | feriado | Nossa Senhora Aparecida
10-15 | professor
10-21 | familia
10-24 | feriado | Lançamento da Pedra Fundamental de Goiânia
10-30 | feriado | Dia do Servidor Público (provável; não consta na lista de feriados)
11-02 | feriado | Finados
11-11 | trabalho
11-15 | feriado | Proclamação da República
11-20 | feriado | Dia Nacional de Zumbi e da Consciência Negra
11-23 | blocos
11-24..11-25 | avaliacao
12-01..12-04 | blocos
12-08 | culminancia
12-18 | termino
12-25 | feriado | Natal
`
  },
  2027: {
    fonte: "Calendário Escolar 2027, SIAP (siap.educacao.go.gov.br)",
    inicio: "2027-01-18",
    fim: "2027-12-17",
    oficial: { semestre1: 110, semestre2: 92, total: 202, meses: [10, 17, 21, 21, 19, 22, 0, 22, 20, 17, 20, 13] },
    semAula: "10-15",
    sabadosLetivos: "",
    eventos: `
01-01 | feriado | Ano Novo
01-02 | recesso
01-04..01-09 | recesso
01-11..01-15 | recesso
01-18 | inicio
01-19 | acolhimento | Início das aulas e acolhimento dos estudantes
02-02 | avaliacao
02-05 | trabalho
02-08 | recesso
02-09 | feriado | Carnaval
02-10 | recesso
03-01 | avaliacao
03-03 | trabalho
03-15 | atitude
03-25 | recesso
03-26 | feriado | Sexta-feira Santa
03-28 | feriado | Páscoa
03-30..04-01 | blocos
04-09 | conselho
04-20 | paz
04-21 | feriado | Tiradentes
05-01 | feriado | Dia do Trabalho
05-11 | feriadomun | Aniversário de Aparecida de Goiânia
05-05 | trabalho
05-27 | feriado | Corpus Christi
05-28 | recesso
06-01 | avaliacao
06-15..06-17 | blocos
06-23 | culminancia
06-30 | conselho
07-01..07-30 | ferias
08-02 | trabalho
08-03 | acolhimento | Retorno das aulas
08-06 | mariapenha
08-11 | estudante
09-01 | trabalho
09-06 | recesso
09-07 | feriado | Independência do Brasil
09-17 | transito
09-21..09-23 | blocos
10-05 | avaliacao
10-07 | seguranca
10-08 | conselho
10-11 | recesso
10-12 | feriado | Nossa Senhora Aparecida
10-15 | professor
10-21 | familia
10-28 | feriado | Dia do Servidor Público (provável; não consta na lista de feriados)
11-02 | feriado | Finados
11-03 | avaliacao
11-10 | trabalho
11-15 | feriado | Proclamação da República
11-20 | feriado | Dia Nacional de Zumbi e da Consciência Negra
11-30..12-02 | blocos
12-08 | culminancia
12-17 | termino
12-25 | feriado | Natal
`
  }
};
