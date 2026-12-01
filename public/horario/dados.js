/* HORÁRIO ESCOLAR 2026 - Colégio Estadual Dom Pedro I

   COMO EDITAR
   Cada turno (matutino, vespertino, noturno) tem:
   - horarios: início e fim de cada aula, separados por vírgula.
     Um horário entre colchetes [ ] é INTERVALO (não conta como aula).
   - turmas: a lista de turmas do turno, na ordem das colunas da planilha.
   - dias: um bloco por dia (seg, ter, qua, qui, sex), uma linha por aula.
     Em cada linha, os nomes seguem a MESMA ORDEM das turmas, separados por vírgula.
     Use DÉFICIT para aula sem professor e "-" para turma sem aula naquele horário.
   - nota: observações que aparecem no rodapé da página.

   O mesmo professor é reconhecido nos três turnos pela grafia do nome
   (ex.: OLEGÁRIO no matutino e no noturno = a mesma pessoa).
   Turmas com o mesmo nome em turnos diferentes (ex.: 2ºA) são turmas diferentes. */
window.HORARIO = {
  titulo: "Horário escolar 2026",
  escola: "Colégio Estadual Dom Pedro I",
  fuso: "America/Sao_Paulo",
  turnos: {

    matutino: {
      nome: "Matutino",
      // Horários conforme o "Horário semanal 2026" do professor Olegário Augusto.
      horarios: "07:00-07:50, 07:50-08:40, 08:40-09:30, [09:30-09:45], 09:45-10:35, 10:35-11:25, 11:25-12:15",
      // GRADE PARCIAL: por enquanto só as aulas do professor Olegário
      // (horário individual do matutino 2026). Substituir pela grade completa.
      parcial: "Grade parcial: por enquanto, só as aulas do professor Olegário estão cadastradas neste turno.",
      turmas: ["1ºAQ", "2ºA", "2ºB", "2ºC", "2ºD", "3ºAQ"],
      dias: {
        ter: `
-, OLEGÁRIO, -, -, -, -
OLEGÁRIO, -, -, -, -, -
-, -, -, -, -, OLEGÁRIO
-, -, -, -, OLEGÁRIO, -
-, -, -, OLEGÁRIO, -, -
-, -, OLEGÁRIO, -, -, -
`,
        qua: `
-, -, OLEGÁRIO, -, -, -
-, -, -, -, OLEGÁRIO, -
-, -, -, -, -, OLEGÁRIO
-, -, -, OLEGÁRIO, -, -
-, OLEGÁRIO, -, -, -, -
OLEGÁRIO, -, -, -, -, -
`
      },
      nota: ""
    },

    vespertino: {
      nome: "Vespertino",
      horarios: "",
      turmas: [],
      dias: {},
      nota: ""
    },

    noturno: {
      nome: "Noturno",
      // Fonte: planilha "HORÁRIO NOTURNO 2026" (transcrita em 01/12/2026).
      horarios: "19:00-19:40, 19:40-20:20, 20:20-21:00, 21:00-21:40, 21:40-22:20",
      turmas: ["1ºG", "2ºI", "2ºJ", "3ºI", "3ºJ", "3ºK", "3ºL", "1ºA", "2ºA", "3ºA", "3ºB"],
      nota: "Noturno: ordem dos dias lida dos blocos coloridos da planilha (vermelho = segunda, laranja = terça, azul-claro = quarta, verde = quinta, azul-escuro = sexta); segunda a quinta conferem com o horário individual do professor Olegário, sexta por eliminação. \"Thiago\" (com H) e \"Tiago\" são pessoas diferentes: os dois dão aula no mesmo horário na segunda-feira.",
      dias: {
        seg: `
MAURO, CLEYSLA, OCIONE, TIAGO, DENISE, RELTON, OZILDA, THIAGO, NATAL, FLÁVIA, OLEGÁRIO
RELTON, MAURO, OLEGÁRIO, OZILDA, CLEYSLA, TIAGO, OCIONE, THIAGO, NATAL, DENISE, FLÁVIA
THIAGO, OLEGÁRIO, NATAL, CLEYSLA, OZILDA, OCIONE, RELTON, WELSH, DENISE, TIAGO, FLÁVIA
DENISE, NATAL, THIAGO, FLÁVIA, OCIONE, OZILDA, CLEYSLA, WELSH, OLEGÁRIO, RELTON, TIAGO
OZILDA, THIAGO, RELTON, OLEGÁRIO, TIAGO, CLEYSLA, DENISE, DÉFICIT, FLÁVIA, NATAL, OCIONE
`,
        ter: `
MAURO, OZILDA, NATAL, FLÁVIA, RELTON, OLEGÁRIO, DENISE, ALEXANDRE, ELIELMA, TIAGO, OCIONE
MAURO, OCIONE, NATAL, DENISE, OZILDA, RELTON, TIAGO, ALEXANDRE, ELIELMA, FLÁVIA, OLEGÁRIO
FLÁVIA, OLEGÁRIO, MAURO, OCIONE, ZÉLIA, OZILDA, RELTON, ELIELMA, NATAL, DENISE, TIAGO
OZILDA, RELTON, MAURO, TIAGO, DENISE, OCIONE, OLEGÁRIO, WELSH, ELIELMA, NATAL, FLÁVIA
OCIONE, MAURO, DENISE, RELTON, OLEGÁRIO, TIAGO, OZILDA, WELSH, NATAL, ELIELMA, FLÁVIA
`,
        qua: `
CLEYSLA, MAURO, FLÁVIA, OZILDA, TIAGO, OLEGÁRIO, RELTON, OCIONE, NATAL, DENISE, GISELLE
FLÁVIA, MAURO, NATAL, CLEYSLA, OLEGÁRIO, RELTON, OZILDA, OCIONE, DENISE, TIAGO, GISELLE
MAURO, NATAL, CLEYSLA, OLEGÁRIO, OCIONE, OZILDA, DENISE, FLÁVIA, GISELLE, TIAGO, RELTON
RELTON, FLÁVIA, MAURO, OCIONE, OZILDA, CLEYSLA, TIAGO, GISELLE, OLEGÁRIO, NATAL, DENISE
OLEGÁRIO, OZILDA, MAURO, GISELLE, CLEYSLA, DENISE, OCIONE, RELTON, TIAGO, NATAL, FLÁVIA
`,
        qui: `
DODÔ, OCIONE, FLÁVIA, CÁSSIA, OZILDA, DENISE, TIAGO, ALEXANDRE, RELTON, DIVINO, KÁRYTTA
OCIONE, RELTON, DENISE, DODÔ, TIAGO, CÁSSIA, OZILDA, ALEXANDRE, FLÁVIA, DIVINO, KÁRYTTA
OLEGÁRIO, ALEXANDRE, OCIONE, DENISE, CÁSSIA, TIAGO, DODÔ, FLÁVIA, KÁRYTTA, RELTON, DIVINO
OZILDA, DENISE, ALEXANDRE, RELTON, DODÔ, TIAGO, OLEGÁRIO, OCIONE, DIVINO, KÁRYTTA, FLÁVIA
DENISE, OZILDA, OLEGÁRIO, TIAGO, RELTON, DODÔ, CÁSSIA, OCIONE, DIVINO, KÁRYTTA, ALEXANDRE
`,
        sex: `
ROSANIA, CLEYSLA, FERNANDA, OZILDA, DENISE, ZÉLIA, TIAGO, FLÁVIA, ELIELMA, NATAL, RELTON
CLEYSLA, FERNANDA, RELTON, OZILDA, ROSANIA, DENISE, ZÉLIA, FLÁVIA, ELIELMA, NATAL, TIAGO
NATAL, OZILDA, CLEYSLA, TIAGO, RELTON, ROSANIA, ZÉLIA, ELIELMA, FERNANDA, FLÁVIA, DENISE
OZILDA, DENISE, NATAL, ROSANIA, TIAGO, ZÉLIA, CLEYSLA, RELTON, ELIELMA, FERNANDA, FLÁVIA
FERNANDA, FLÁVIA, NATAL, DENISE, ZÉLIA, OZILDA, ROSANIA, CLEYSLA, RELTON, ELIELMA, TIAGO
`
      }
    }

  }
};
