const { default: makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion, DisconnectReason } = require('@whiskeysockets/baileys');
const qrcodeTerminal = require('qrcode-terminal');
const QRCode = require('qrcode');
const pino = require('pino');
const path = require('path');

let sock = null;
let currentQrCodeDataUrl = null;
let isConnected = false;

async function connectToWhatsApp() {
  const authPath = path.resolve(__dirname, '../auth_info_baileys');
  const { state, saveCreds } = await useMultiFileAuthState(authPath);

  let version;
  try {
    const fetched = await fetchLatestBaileysVersion();
    version = fetched.version;
  } catch (e) {
    version = [2, 3000, 1015901307];
  }

  sock = makeWASocket({
    version,
    auth: state,
    logger: pino({ level: 'silent' }),
    printQRInTerminal: false,
    browser: ['TelegramWhatsAppBot', 'Chrome', '1.0.0']
  });

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('connection.update', async (update) => {
    const { connection, lastDisconnect, qr } = update;

    if (qr) {
      console.log('\n==================================================');
      console.log('📱 ESCANEIE O QR CODE ABAIXO COM SEU WHATSAPP:');
      console.log('==================================================\n');
      qrcodeTerminal.generate(qr, { small: true });
      try {
        currentQrCodeDataUrl = await QRCode.toDataURL(qr);
      } catch (err) {
        console.error('Erro ao gerar imagem QR DataURL:', err);
      }
      isConnected = false;
    }

    if (connection === 'close') {
      const statusCode = lastDisconnect?.error?.output?.statusCode;
      const shouldReconnect = statusCode !== DisconnectReason.loggedOut;
      console.log('⚠️ Conexão fechada. Motivo:', statusCode, 'Reconectando:', shouldReconnect);
      isConnected = false;
      if (shouldReconnect) {
        setTimeout(connectToWhatsApp, 3000);
      }
    } else if (connection === 'open') {
      console.log('🚀 Conectado com sucesso ao WhatsApp (via Baileys - 35MB RAM)!');
      isConnected = true;
      currentQrCodeDataUrl = null;
    }
  });
}

function formatPhoneNumber(numberStr) {
  let cleaned = numberStr.replace(/\D/g, '');
  if ((cleaned.length === 10 || cleaned.length === 11) && !cleaned.startsWith('55')) {
    cleaned = '55' + cleaned;
  }
  return cleaned;
}

async function sendWhatsAppMessage(phoneNumber, messageText) {
  if (!sock || !isConnected) {
    throw new Error('Sessão do WhatsApp não está conectada no momento.');
  }

  const rawNumber = formatPhoneNumber(phoneNumber);
  
  let jid = null;
  try {
    const results = await sock.onWhatsApp(rawNumber);
    if (results && results[0] && results[0].exists) {
      jid = results[0].jid;
    }
  } catch (err) {
    console.warn('Busca onWhatsApp inicial:', err.message);
  }

  if (!jid && rawNumber.startsWith('55') && rawNumber.length === 13) {
    const withoutNinth = rawNumber.substring(0, 4) + rawNumber.substring(5);
    try {
      const resultsAlt = await sock.onWhatsApp(withoutNinth);
      if (resultsAlt && resultsAlt[0] && resultsAlt[0].exists) {
        jid = resultsAlt[0].jid;
      }
    } catch (err) {
      console.warn('Busca sem 9º dígito:', err.message);
    }
  }

  if (!jid) {
    jid = `${rawNumber}@s.whatsapp.net`;
  }

  const sent = await sock.sendMessage(jid, { text: messageText });
  return sent;
}

function getWhatsAppStatus() {
  return {
    isConnected,
    qrCodeUrl: currentQrCodeDataUrl
  };
}

module.exports = {
  connectToWhatsApp,
  sendWhatsAppMessage,
  getWhatsAppStatus
};
