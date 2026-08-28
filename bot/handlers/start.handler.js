function registerStartHandler(bot) {
  bot.onText(
    /^\/start$/,
    async (msg) => {
      const chatId = msg.chat.id;

      const adminChatId =
        process.env.ADMIN_TELEGRAM_CHAT_ID;

      const storeName =
        process.env.STORE_NAME ||
        'Toko Kita';

      // Tampilkan Chat ID di terminal
      console.log(
        '=============================='
      );

      console.log(
        `Telegram Chat ID: ${chatId}`
      );

      console.log(
        `Masukkan ke .env: ADMIN_TELEGRAM_CHAT_ID=${chatId}`
      );

      console.log(
        '=============================='
      );

      // Jika admin belum dikonfigurasi
      if (!adminChatId) {
        await bot.sendMessage(
          chatId,
          [
            '⚙️ Admin belum dikonfigurasi.',
            '',
            'Chat ID kamu sudah ditampilkan di terminal server.',
            '',
            'Masukkan Chat ID tersebut ke ADMIN_TELEGRAM_CHAT_ID di file .env.',
          ].join('\n')
        );

        return;
      }

      // Cek apakah pengguna adalah admin
      if (
        String(chatId) !==
        String(adminChatId)
      ) {
        await bot.sendMessage(
          chatId,
          [
            'Halo 👋',
            '',
            `Bot ini merupakan bot admin ${storeName}.`,
            '',
            'Untuk melakukan pembelian, silakan gunakan website toko.',
          ].join('\n')
        );

        return;
      }

      // Response admin
      const text = [
        `👋 Halo Admin ${storeName}!`,
        '',
        '🤖 Telegram Bot aktif.',
        '',
        'Perintah yang tersedia:',
        '',
        '📦 /stok',
        'Melihat stok seluruh produk.',
        '',
        'ℹ️ /start',
        'Menampilkan menu bot.',
        '',
        '🔔 Bot juga akan menerima notifikasi otomatis ketika ada order baru dari website.',
      ].join('\n');

      await bot.sendMessage(
        chatId,
        text
      );
    }
  );
}

module.exports =
  registerStartHandler;