const bot =
  require('../config/telegram');

const registerStartHandler =
  require(
    './handlers/start.handler'
  );

const registerStokHandler =
  require(
    './handlers/stok.handler'
  );

// =========================
// START TELEGRAM BOT
// =========================

function startBot() {
  if (!bot) {
    console.log(
      'ℹ️ Telegram Bot tidak dijalankan.'
    );

    return;
  }

  // =========================
  // REGISTER HANDLERS
  // =========================

  registerStartHandler(bot);
  registerStokHandler(bot);

  // =========================
  // POLLING ERROR
  // =========================

  bot.on(
    'polling_error',
    (error) => {
      console.error(
        '❌ Telegram polling error:',
        error.message
      );
    }
  );

  // =========================
  // GENERAL ERROR
  // =========================

  bot.on(
    'error',
    (error) => {
      console.error(
        '❌ Telegram bot error:',
        error.message
      );
    }
  );

  console.log(
    '🤖 Telegram Bot aktif menggunakan Long Polling'
  );
}

module.exports =
  startBot;