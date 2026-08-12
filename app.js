// Inicialização do Telegram WebApp SDK
const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
}

let userTelegramChatId = null;

if (tg?.initDataUnsafe?.user?.id) {
  userTelegramChatId = String(tg.initDataUnsafe.user.id);
}

// Elementos da DOM
const form = document.getElementById('schedule-form');
const phoneNumbersInput = document.getElementById('phone-numbers');
const scheduledDatetimeInput = document.getElementById('scheduled-datetime');
const messageTextInput = document.getElementById('message-text');
const charCountSpan = document.getElementById('char-count');
const waStatusBadge = document.getElementById('wa-status-badge');
const waStatusText = document.getElementById('wa-status-text');
const qrBanner = document.getElementById('qr-banner');
const qrImage = document.getElementById('qr-image');
const messagesListContainer = document.getElementById('messages-list');
const msgCountSpan = document.getElementById('msg-count');

// Define data/hora padrão para daqui a 5 minutos no horário local
function setDefaultDateTime() {
  const now = new Date();
  now.setMinutes(now.getMinutes() + 5);
  
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  
  scheduledDatetimeInput.value = `${year}-${month}-${day}T${hours}:${minutes}`;
}

// Alternar abas
function switchTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

  document.getElementById(`tab-btn-${tabName}`).classList.add('active');
  document.getElementById(`tab-${tabName}`).classList.add('active');

  if (tabName === 'list') {
    loadMessages();
  }
}

// Atualizar contador de caracteres
messageTextInput.addEventListener('input', () => {
  charCountSpan.textContent = `${messageTextInput.value.length} caracteres`;
});

// Verificar status do WhatsApp periodicamente
async function checkStatus() {
  try {
    const res = await fetch('/api/status');
    const data = await res.json();

    if (data.success && data.whatsapp) {
      const wa = data.whatsapp;
      if (wa.isConnected) {
        waStatusBadge.className = 'status-badge connected';
        waStatusText.textContent = 'WhatsApp Conectado';
        qrBanner.classList.add('hidden');
      } else if (wa.qrCodeUrl) {
        waStatusBadge.className = 'status-badge disconnected';
        waStatusText.textContent = 'QR Code Pendente';
        qrImage.src = wa.qrCodeUrl;
        qrBanner.classList.remove('hidden');
      } else {
        waStatusBadge.className = 'status-badge connecting';
        waStatusText.textContent = 'Conectando...';
        qrBanner.classList.add('hidden');
      }
    }
  } catch (err) {
    console.error('Erro ao verificar status do WhatsApp:', err);
  }
}

// Submeter formulário de agendamento
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const phone_numbers = phoneNumbersInput.value.trim();
  const scheduled_at = scheduledDatetimeInput.value;
  const message = messageTextInput.value.trim();

  if (!phone_numbers || !scheduled_at || !message) {
    alert('Por favor, preencha todos os campos.');
    return;
  }

  const btnSubmit = document.getElementById('btn-submit');
  btnSubmit.disabled = true;

  try {
    const res = await fetch('/api/schedule', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        telegram_chat_id: userTelegramChatId,
        phone_numbers,
        scheduled_at,
        message
      })
    });

    const data = await res.json();

    if (data.success) {
      if (tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
      alert('🎉 Mensagem agendada com sucesso!');
      messageTextInput.value = '';
      charCountSpan.textContent = '0 caracteres';
      switchTab('list');
    } else {
      if (tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred('error');
      alert(`⚠️ Erro ao agendar: ${data.error}`);
    }
  } catch (err) {
    alert('Erro de comunicação com o servidor.');
    console.error(err);
  } finally {
    btnSubmit.disabled = false;
  }
});

// Carregar histórico de mensagens agendadas
async function loadMessages() {
  try {
    let url = '/api/messages';
    if (userTelegramChatId) {
      url += `?telegram_chat_id=${encodeURIComponent(userTelegramChatId)}`;
    }

    const res = await fetch(url);
    const data = await res.json();

    if (data.success) {
      renderMessages(data.messages);
    }
  } catch (err) {
    console.error('Erro ao carregar mensagens:', err);
    messagesListContainer.innerHTML = '<div class="empty-state">Erro ao carregar mensagens.</div>';
  }
}

function renderMessages(messages) {
  msgCountSpan.textContent = messages.length;

  if (messages.length === 0) {
    messagesListContainer.innerHTML = '<div class="empty-state">Nenhum agendamento encontrado.</div>';
    return;
  }

  messagesListContainer.innerHTML = messages.map(msg => {
    const statusClass = msg.status === 'sent' ? 'sent' : (msg.status === 'failed' ? 'failed' : 'pending');
    const statusLabel = msg.status === 'sent' ? 'Enviada' : (msg.status === 'failed' ? 'Falhou' : 'Pendente');
    
    let dateFormatted = msg.scheduled_at;
    if (msg.scheduled_at && msg.scheduled_at.includes(' ')) {
      const [datePart, timePart] = msg.scheduled_at.split(' ');
      const [year, month, day] = datePart.split('-');
      const [hour, minute] = timePart.split(':');
      dateFormatted = `${day}/${month}/${year} às ${hour}:${minute}`;
    }

    return `
      <div class="msg-card">
        <div class="msg-header">
          <span class="msg-phone">📱 ${msg.phone_numbers}</span>
          <span class="msg-status ${statusClass}">${statusLabel}</span>
        </div>
        <div class="msg-body">${escapeHtml(msg.message)}</div>
        <div class="msg-footer">
          <span>⏰ ${dateFormatted}</span>
          ${msg.status === 'pending' ? `
            <div class="action-buttons">
              <button class="btn-send-now" onclick="sendNow(${msg.id})">⚡ Enviar Agora</button>
              <button class="btn-delete" onclick="deleteMessage(${msg.id})">Cancelar</button>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
}

async function sendNow(id) {
  if (!confirm('Deseja realmente enviar esta mensagem imediatamente pelo WhatsApp?')) return;

  try {
    const res = await fetch(`/api/messages/${id}/send-now`, { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      if (tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
      alert('🚀 Mensagem enviada com sucesso!');
      loadMessages();
    } else {
      if (tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred('error');
      alert(`⚠️ Erro ao enviar: ${data.error}`);
    }
  } catch (err) {
    alert('Erro de comunicação ao disparar mensagem.');
  }
}

async function deleteMessage(id) {
  if (!confirm('Deseja realmente cancelar este agendamento?')) return;

  try {
    const res = await fetch(`/api/messages/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.success) {
      loadMessages();
    }
  } catch (err) {
    alert('Erro ao excluir mensagem.');
  }
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Inicializações ao carregar página
setDefaultDateTime();
checkStatus();
setInterval(checkStatus, 5000);
loadMessages();
