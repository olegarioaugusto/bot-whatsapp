const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcodeTerminal = require('qrcode-terminal');
const QRCode = require('qrcode');

let client = null;
let currentQrCodeDataUrl = null;
let isConnected = false;

async function connectToWhatsApp() {
  client = new Client({
    authStrategy: new LocalAuth({ dataPath: './wwebjs_auth' }),
    puppeteer: {
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--no-first-run',
        '--no-zygote',
        '--disable-gpu'
      ]
    }
  });

  client.on('qr', async (qr) => {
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
  });

  client.on('ready', () => {
    console.log('🚀 Conectado com sucesso ao WhatsApp!');
    isConnected = true;
    currentQrCodeDataUrl = null;
  });

  client.on('authenticated', () => {
    console.log('🔒 Sessão do WhatsApp autenticada!');
  });

  client.on('auth_failure', (msg) => {
    console.error('❌ Falha na autenticação do WhatsApp:', msg);
    isConnected = false;
  });

  client.on('disconnected', (reason) => {
    console.log('⚠️ Conexão com WhatsApp fechada. Motivo:', reason);
    isConnected = false;
    setTimeout(() => {
      client.initialize().catch(e => console.error('Erro ao reiniciar client:', e));
    }, 5000);
  });

  try {
    await client.initialize();
  } catch (err) {
    console.error('Erro ao inicializar WhatsApp Client:', err);
  }
}

async function sendWhatsAppMessage(phoneNumber, messageText) {
  if (!client || !isConnected) {
    throw new Error('Sessão do WhatsApp não está conectada no momento.');
  }

  let cleaned = phoneNumber.replace(/\D/g, '');
  
  if ((cleaned.length === 10 || cleaned.length === 11) && !cleaned.startsWith('55')) {
    cleaned = '55' + cleaned;
  }

  let numberDetails = await client.getNumberId(cleaned);

  if (!numberDetails && cleaned.startsWith('55') && cleaned.length === 13) {
    const withoutNinthDigit = cleaned.substring(0, 4) + cleaned.substring(5);
    numberDetails = await client.getNumberId(withoutNinthDigit);
  }

  if (!numberDetails) {
    throw new Error(`Número ${phoneNumber} (${cleaned}) não foi encontrado no WhatsApp.`);
  }

  const chatId = numberDetails._serialized;
  const sent = await client.sendMessage(chatId, messageText);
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
