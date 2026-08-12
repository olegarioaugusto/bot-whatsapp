const cron = require('node-cron');
const { getPendingMessages, updateMessageStatus } = require('./db');
const { sendWhatsAppMessage, getWhatsAppStatus } = require('./whatsappClient');
const { notifyTelegramUser } = require('./telegramBot');

function initScheduler() {
  // Roda a cada 20 segundos para verificar agendamentos pendentes
  cron.schedule('*/20 * * * * *', async () => {
    const pending = getPendingMessages();
    if (!pending || pending.length === 0) return;

    console.log(`⏰ Encontradas ${pending.length} mensagem(ns) pronta(s) para disparo...`);

    const waStatus = getWhatsAppStatus();
    if (!waStatus.isConnected) {
      console.warn('⚠️ Impossível disparar mensagens: WhatsApp desconectado.');
      return;
    }

    for (const msg of pending) {
      const numbers = msg.phone_numbers.split(/[,;\n]+/).map(n => n.trim()).filter(Boolean);
      let successCount = 0;
      let failCount = 0;
      let errors = [];

      for (const num of numbers) {
        try {
          console.log(`📤 Enviando mensagem id ${msg.id} para ${num}...`);
          await sendWhatsAppMessage(num, msg.message);
          successCount++;
        } catch (err) {
          console.error(`❌ Erro ao enviar mensagem id ${msg.id} para ${num}:`, err.message);
          failCount++;
          errors.push(`${num}: ${err.message}`);
        }
      }

      if (failCount === 0) {
        updateMessageStatus(msg.id, 'sent');
        console.log(`✅ Mensagem ID ${msg.id} disparada com sucesso!`);
        if (msg.telegram_chat_id) {
          notifyTelegramUser(
            msg.telegram_chat_id,
            `🚀 *Mensagem enviada no WhatsApp com sucesso!*\n\n` +
            `📱 *Destino:* ${numbers.join(', ')}\n` +
            `💬 *Conteúdo:* "${msg.message.substring(0, 100)}${msg.message.length > 100 ? '...' : ''}"`
          );
        }
      } else if (successCount > 0) {
        updateMessageStatus(msg.id, 'partially_sent', errors.join(' | '));
        if (msg.telegram_chat_id) {
          notifyTelegramUser(
            msg.telegram_chat_id,
            `⚠️ *Mensagem parcialmente enviada.*\n\n` +
            `Sucessos: ${successCount}\nFalhas: ${failCount}\nErros: ${errors.join(', ')}`
          );
        }
      } else {
        updateMessageStatus(msg.id, 'failed', errors.join(' | '));
        if (msg.telegram_chat_id) {
          notifyTelegramUser(
            msg.telegram_chat_id,
            `❌ *Falha no envio da mensagem agendada.*\n\n` +
            `Erros: ${errors.join(', ')}`
          );
        }
      }
    }
  });

  console.log('⏰ Agendador de tarefas (Cron Worker) ativo.');
}

module.exports = {
  initScheduler
};
