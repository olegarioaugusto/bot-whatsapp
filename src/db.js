const { DatabaseSync } = require('node:sqlite');
const path = require('path');

const dbPath = path.resolve(__dirname, '../scheduled_messages.db');
const db = new DatabaseSync(dbPath);

function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      telegram_chat_id TEXT,
      phone_numbers TEXT NOT NULL,
      message TEXT NOT NULL,
      scheduled_at TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      error_reason TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);
  console.log('✅ Banco de dados SQLite nativo (node:sqlite) inicializado com sucesso.');
}

function addScheduledMessage({ telegram_chat_id, phone_numbers, message, scheduled_at }) {
  const stmt = db.prepare(`
    INSERT INTO messages (telegram_chat_id, phone_numbers, message, scheduled_at, status)
    VALUES (?, ?, ?, ?, 'pending')
  `);
  const result = stmt.run(telegram_chat_id, phone_numbers, message, scheduled_at);
  return result.lastInsertRowid;
}

function getPendingMessages() {
  const stmt = db.prepare(`
    SELECT * FROM messages 
    WHERE status = 'pending' AND datetime(scheduled_at) <= datetime('now', 'localtime')
  `);
  return stmt.all();
}

function getMessageById(id) {
  const stmt = db.prepare('SELECT * FROM messages WHERE id = ?');
  return stmt.get(id);
}

function getAllMessages(telegram_chat_id) {
  let query = 'SELECT * FROM messages ORDER BY id DESC LIMIT 50';
  let params = [];
  if (telegram_chat_id) {
    query = 'SELECT * FROM messages WHERE telegram_chat_id = ? ORDER BY id DESC LIMIT 50';
    params = [telegram_chat_id];
  }
  const stmt = db.prepare(query);
  return stmt.all(...params);
}

function updateMessageStatus(id, status, error_reason = null) {
  const stmt = db.prepare(`
    UPDATE messages SET status = ?, error_reason = ? WHERE id = ?
  `);
  stmt.run(status, error_reason, id);
}

function deleteScheduledMessage(id) {
  const stmt = db.prepare('DELETE FROM messages WHERE id = ?');
  return stmt.run(id);
}

module.exports = {
  initDb,
  addScheduledMessage,
  getPendingMessages,
  getMessageById,
  getAllMessages,
  updateMessageStatus,
  deleteScheduledMessage
};
