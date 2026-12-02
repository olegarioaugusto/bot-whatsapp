# 📱 Telegram Bot + WhatsApp Scheduler WebApp

Aplicação completa para agendamento de mensagens no WhatsApp via Telegram Mini App, com banco de dados SQLite, sistema de automação e suporte a hospedagem na nuvem 24/7.

---

## 📌 Funcionalidades

- **Telegram Mini App (WebApp):** Interface moderna e responsiva integrada diretamente na janela do Telegram.
- **Automação do WhatsApp:** Conexão via QR Code mantida de forma persistente.
- **Worker/Agendador Cron:** Verifica automaticamente os agendamentos pendentes e realiza os disparos.
- **Notificações:** O Bot do Telegram notifica você assim que cada mensagem for entregue com sucesso no WhatsApp.
- **Pronto para Nuvem:** Pode ser executado em um servidor 24 horas por dia para funcionar mesmo com seu computador desligado.

---

## 🛠️ Como Testar Localmente

### 1. Obter o Token do Bot no Telegram
1. No Telegram, busque pelo bot **[@BotFather](https://t.me/BotFather)**.
2. Envie o comando `/newbot` e siga as instruções para criar seu bot.
3. Guarde o **Token de Acesso HTTP API** gerado.

### 2. Configurar o arquivo `.env`
No diretório do projeto, copie o arquivo `.env.example` para `.env`:
```bash
cp .env.example .env
```
Abra o `.env` e cole o seu token do Telegram:
```env
PORT=3000
WEBAPP_URL=http://localhost:3000
TELEGRAM_BOT_TOKEN=seu_token_aqui
```

### 3. Instalar Dependências e Iniciar
Abra o terminal na pasta do projeto e execute:
```bash
npm install
npm start
```

Ao iniciar:
1. O terminal exibirá o **QR Code do WhatsApp**.
2. Abra o WhatsApp no seu celular > *Dispositivos conectados* > *Conectar um dispositivo* e escaneie o código.
3. Abra o Telegram e envie `/start` para o seu Bot!

---

## ☁️ Como Rodar 24 Horas por Dia (Nuvem / Sem PC Ligado)

Para que o bot dispare mensagens com seu computador desligado, suba a aplicação para uma hospedagem na nuvem:

### Opção A: Railway.app (Recomendado)
1. Crie uma conta no [Railway.app](https://railway.app).
2. Clique em **New Project** > **Deploy from GitHub repo** (adicione esta pasta a um repositório seu no GitHub).
3. Adicione um **Persistent Volume** para a pasta `/app/auth_info_baileys` e `/app/scheduled_messages.db` (para não perder o QR Code e o banco de dados quando a nuvem reiniciar).
4. Adicione as variáveis de ambiente `TELEGRAM_BOT_TOKEN` e `WEBAPP_URL` (coloque a URL fornecida pelo Railway).

### Opção B: Render.com
1. Crie uma conta no [Render.com](https://render.com).
2. Crie um **Web Service**, selecione a opção **Docker** ou **Node**.
3. Adicione as variáveis de ambiente `.env`.

### Configurar o Bot para abrir o WebApp no Telegram:
No `@BotFather`:
1. Envie `/mybots` > selecione seu bot > **Bot Settings** > **Menu Button** > **Configure menu button**.
2. Cole a URL pública do seu servidor (ex: `https://meubot.up.railway.app`).

Pronto! Agora o botão do WebApp aparecerá nativamente no Telegram e o sistema rodará 24/7!

---

## Escalas de plantão (DPLC)

Página estática em `public/escalas/` (servida em `/escalas/` pelo servidor Express, ou aberta direto no navegador). No GitHub Pages fica em `/escalas/`.

- **Dia:** quem está de plantão em cada divisão, com faixa do mês clicável.
- **Mês inteiro:** tabela com todas as divisões, dia a dia.
- **Por servidor:** calendário individual, total de plantões e horas.

Para cadastrar um novo mês, edite `public/escalas/dados.js` e acrescente a chave `"AAAA-MM"` seguindo o formato do mês existente.

## Horário escolar 2026 (todos os turnos)

Página estática em `public/horario/` (servida em `/horario/` pelo servidor Express, ou aberta direto no navegador). No GitHub Pages é a página inicial do site e pode ser instalada como app (manifesto e ícones em `icones/`).

- **Turnos:** matutino, vespertino e noturno, com seletor de turno; o painel "Aula agora" acha sozinho o turno em andamento (inclusive intervalo).
- **Dia:** semana atual com as datas (setas trocam a semana); em feriado, recesso ou férias a grade some e aparece o motivo, com opção de ver mesmo assim; um cartão por turma; tocar num nome destaca as aulas do professor (demais em hachura).
- **Grade geral:** a semana inteira na mesma disposição da planilha; tocar num nome destaca as aulas do professor (demais em hachura).
- **Por turma:** grade semanal da turma e aulas por professor.
- **Por professor:** soma todos os turnos: aulas, horas, turmas, dias na escola e janelas, com uma grade por turno; tocar numa turma destaca as aulas dela (demais em hachura).

- **Calendário:** calendário escolar, um mês por vez (setas, botão "Hoje" e troca de ano), com o nome do evento dentro do dia, número em círculo nos dias com atividade na escola, totais conferidos com os oficiais, próximos eventos e feriados.
- **Avisos:** aba reservada (em construção).

Uma faixa no topo faz a contagem regressiva para o fim das aulas (a partir de 30 dias antes) e some depois do último dia. Dias de trabalho coletivo contam como letivos, mas aparecem como "sem aula". O painel "Aula agora" usa o calendário: em feriado, recesso ou férias não mostra "Aula agora" e aponta o próximo dia letivo.

Para alterar o calendário, edite `public/horario/calendario.js` (um bloco por ano).

Para alterar, edite `public/horario/dados.js`: cada turno tem `horarios` (intervalo entre colchetes), `turmas` e `dias` (uma linha por aula, nomes na ordem das turmas; opcionalmente `PROFESSOR/DISCIPLINA`).
