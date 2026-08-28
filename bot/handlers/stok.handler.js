const productService =
  require(
    '../../services/product.service'
  );

// =========================
// STOCK COMMAND
// =========================

function registerStokHandler(
  bot
) {
  bot.onText(
    /^\/stok$/,
    async (msg) => {
      const chatId =
        msg.chat.id;

      const adminChatId =
        process.env
          .ADMIN_TELEGRAM_CHAT_ID;

      // =========================
      // ADMIN AUTHORIZATION
      // =========================

      if (
        !adminChatId ||
        String(chatId) !==
          String(adminChatId)
      ) {
        return;
      }

      try {
        // =========================
        // DRY
        // =========================
        //
        // Data produk TIDAK diambil
        // langsung dari Sequelize.
        //
        // Telegram Bot menggunakan
        // service yang sama dengan:
        //
        // - Web katalog
        // - REST API
        // - Admin product
        // - AI
        //
        // =========================

        const products =
          await productService
            .getAllProducts();

        const productText =
          productService
            .formatProductListText(
              products
            );

        const message = [
          '📦 STOK PRODUK',
          '',
          productText,
        ].join('\n');

        await bot.sendMessage(
          chatId,
          message
        );
      } catch (error) {
        console.error(
          '❌ Error command /stok:',
          error.message
        );

        await bot.sendMessage(
          chatId,
          '❌ Gagal mengambil data stok produk.'
        );
      }
    }
  );
}

module.exports =
  registerStokHandler;