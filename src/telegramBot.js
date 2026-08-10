const { Telegraf, Markup } = require('telegraf');

let bot = null;

function initTelegramBot(token, webAppUrl) {
  if (!token || token === 'seu_token_do_botfather_aqui') {
    console.warn('⚠️ TELEGRAM_BOT_TOKEN não foi configurado no arquivo .env.');
    return null;
  }

  bot = new Telegraf(token);

  const isHttps = webAppUrl && webAppUrl.startsWith('https://');

  bot.start((ctx) => {
    const name = ctx.from.first_name || 'Usuário';

    if (isHttps) {
      ctx.reply(
        `Olá, ${name}! 👋\n\nBem-vindo ao *Agendador de Mensagens do WhatsApp*.\nClique no botão abaixo para abrir a interface e agendar seus disparos!`,
        {
          parse_mode: 'Markdown',
          ...Markup.inlineKeyboard([
            [Markup.button.webApp('📱 Abrir Agendador (WebApp)', webAppUrl)]
          ])
        }
      );
    } else {
      ctx.reply(
        `Olá, ${name}! 👋\n\nBem-vindo ao *Agendador de Mensagens do WhatsApp*.\n\n🌐 *Ambiente Local:* Acesse a interface web no link abaixo:\n${webAppUrl}`,
        { parse_mode: 'Markdown' }
      );
    }
  });

  bot.help((ctx) => {
    ctx.reply(
      '🤖 *Comandos disponíveis:*\n\n' +
      '/start - Recebe o link para abrir a tela de agendamento\n' +
      '/status - Verifica o estado da conexão do WhatsApp e da aplicação\n' +
      '/help - Exibe esta ajuda',
      { parse_mode: 'Markdown' }
    );
  });

  bot.command('status', (ctx) => {
    const { getWhatsAppStatus } = require('./whatsappClient');
    const status = getWhatsAppStatus();
    const statusText = status.isConnected ? '🟢 Conectado ao WhatsApp' : '🔴 Desconectado do WhatsApp';
    ctx.reply(`ℹ️ *Status do Sistema:*\n\nWhatsApp: ${statusText}`, { parse_mode: 'Markdown' });
  });

  bot.launch()
    .then(() => console.log('🤖 Bot do Telegram rodando com sucesso!'))
    .catch((err) => console.error('Erro ao iniciar bot do Telegram:', err));

  process.once('SIGINT', () => bot.stop('SIGINT'));
  process.once('SIGTERM', () => bot.stop('SIGTERM'));

  return bot;
}

async function notifyTelegramUser(chatId, text) {
  if (!bot || !chatId) return;
  try {
    await bot.telegram.sendMessage(chatId, text, { parse_mode: 'Markdown' });
  } catch (err) {
    console.error(`Falha ao enviar notificação no Telegram para chatId ${chatId}:`, err);
  }
}

module.exports = {
  initTelegramBot,
  notifyTelegramUser
};
