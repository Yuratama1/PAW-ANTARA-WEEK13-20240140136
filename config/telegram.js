require('dotenv').config();

const TelegramBot =
  require('node-telegram-bot-api');

// =========================
// TELEGRAM CONFIG
// =========================

const token =
  process.env.TELEGRAM_BOT_TOKEN
    ? process.env.TELEGRAM_BOT_TOKEN.trim()
    : '';

// Token dianggap belum valid kalau:
// - kosong
// - masih placeholder
const invalidTokens = [
  '',
  'isi-token-dari-botfather',
  'your-telegram-bot-token',
];

const isValidToken =
  !invalidTokens.includes(token);

let bot = null;

// =========================
// CREATE BOT
// =========================

if (!isValidToken) {
  console.warn(
    '⚠️ TELEGRAM_BOT_TOKEN belum diset. ' +
    'Telegram Bot dinonaktifkan.'
  );
} else {
  bot =
    new TelegramBot(
      token,
      {
        polling: true,
      }
    );
}

module.exports = bot;