require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const { initDb, addScheduledMessage, getAllMessages, getMessageById, updateMessageStatus, deleteScheduledMessage } = require('./db');
const { connectToWhatsApp, sendWhatsAppMessage, getWhatsAppStatus } = require('./whatsappClient');
const { initTelegramBot, notifyTelegramUser } = require('./telegramBot');
const { initScheduler } = require('./scheduler');

const app = express();

// Porta fixa 3000 alinhada 100% com a porta do Railway (Port 3000)
const PORT = 3000;
const WEBAPP_URL = process.env.WEBAPP_URL || `http://localhost:${PORT}`;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// API Routes
app.post('/api/schedule', (req, res) => {
  try {
    const { telegram_chat_id, phone_numbers, message, scheduled_at } = req.body;

    if (!phone_numbers || !message || !scheduled_at) {
      return res.status(400).json({ success: false, error: 'Por favor, preencha números, mensagem e data/hora.' });
    }

    let formattedDate = scheduled_at.replace('T', ' ');
    if (formattedDate.length === 16) {
      formattedDate += ':00';
    }

    const id = addScheduledMessage({
      telegram_chat_id: telegram_chat_id || null,
      phone_numbers,
      message,
      scheduled_at: formattedDate
    });

    res.json({ success: true, id, message: 'Mensagem agendada com sucesso!' });
  } catch (err) {
    console.error('Erro na rota /api/schedule:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/messages', (req, res) => {
  try {
    const telegram_chat_id = req.query.telegram_chat_id;
    const messages = getAllMessages(telegram_chat_id);
    res.json({ success: true, messages });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/messages/:id/send-now', async (req, res) => {
  try {
    const id = req.params.id;
    const msg = getMessageById(id);

    if (!msg) {
      return res.status(404).json({ success: false, error: 'Mensagem não encontrada.' });
    }

    if (msg.status !== 'pending') {
      return res.status(400).json({ success: false, error: 'Esta mensagem já foi enviada ou processada.' });
    }

    const waStatus = getWhatsAppStatus();
    if (!waStatus.isConnected) {
      return res.status(400).json({ success: false, error: 'WhatsApp não está conectado no momento.' });
    }

    const numbers = msg.phone_numbers.split(/[,;\n]+/).map(n => n.trim()).filter(Boolean);
    let successCount = 0;
    let failCount = 0;
    let errors = [];

    for (const num of numbers) {
      try {
        await sendWhatsAppMessage(num, msg.message);
        successCount++;
      } catch (err) {
        failCount++;
        errors.push(`${num}: ${err.message}`);
      }
    }

    if (failCount === 0) {
      updateMessageStatus(msg.id, 'sent');
      if (msg.telegram_chat_id) {
        notifyTelegramUser(
          msg.telegram_chat_id,
          `🚀 *Mensagem enviada no WhatsApp (Envio Imediato)!*\n\n` +
          `📱 *Destino:* ${numbers.join(', ')}\n` +
          `💬 *Conteúdo:* "${msg.message.substring(0, 100)}${msg.message.length > 100 ? '...' : ''}"`
        );
      }
      res.json({ success: true, message: 'Mensagem enviada imediatamente com sucesso!' });
    } else {
      updateMessageStatus(msg.id, successCount > 0 ? 'partially_sent' : 'failed', errors.join(' | '));
      res.status(500).json({ success: false, error: `Erros: ${errors.join(', ')}` });
    }
  } catch (err) {
    console.error('Erro na rota /api/messages/:id/send-now:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.delete('/api/messages/:id', (req, res) => {
  try {
    const id = req.params.id;
    deleteScheduledMessage(id);
    res.json({ success: true, message: 'Agendamento removido.' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/status', (req, res) => {
  const waStatus = getWhatsAppStatus();
  res.json({ success: true, whatsapp: waStatus });
});

// Inicialização dos serviços
function startApp() {
  initDb();
  connectToWhatsApp().catch(err => console.error('Erro ao conectar WhatsApp:', err));
  initTelegramBot(process.env.TELEGRAM_BOT_TOKEN, WEBAPP_URL);
  initScheduler();

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n==================================================`);
    console.log(`🌐 Servidor Web & API ativo na porta ${PORT} (0.0.0.0)`);
    console.log(`📱 WebApp disponível em: ${WEBAPP_URL}`);
    console.log(`==================================================\n`);
  });
}

startApp();
