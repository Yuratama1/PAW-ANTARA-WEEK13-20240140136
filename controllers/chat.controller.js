const {
  chatWithAI,
} = require(
  '../services/gemini.service'
);

const sendResponse =
  require(
    '../utils/response'
  );

// =========================
// CHAT CONTROLLER
// =========================

async function chat(
  req,
  res
) {
  try {
    const {
      message,
      history,
    } = req.body;

    // =========================
    // VALIDATION
    // =========================

    if (
      !message ||
      typeof message !==
        'string' ||
      !message.trim()
    ) {
      return sendResponse(
        res,
        {
          code: 400,

          success:
            false,

          message:
            'message wajib diisi',
        }
      );
    }

    // =========================
    // AI CHAT
    // =========================

    const result =
      await chatWithAI(
        message.trim(),

        Array.isArray(history)
          ? history
          : [],

        req.user
      );

    // =========================
    // NORMALIZE ORDER
    // =========================

    let orderCreated =
      null;

    if (
      result.orderCreated
    ) {
      const order =
        typeof result
          .orderCreated
          .toJSON ===
        'function'
          ? result
              .orderCreated
              .toJSON()
          : result
              .orderCreated;

      orderCreated = {
        id:
          order.id,

        buyerName:
          order.buyerName,

        totalAmount:
          order.totalAmount,

        status:
          order.status,

        items:
          Array.isArray(
            order.items
          )
            ? order.items.map(
                (item) => ({
                  productId:
                    item.productId,

                  productName:
                    item.product
                      ? item
                          .product
                          .name
                      : 'Produk',

                  quantity:
                    item.quantity,

                  price:
                    item.price,

                  subtotal:
                    item.subtotal,
                })
              )
            : [],
      };
    }

    // =========================
    // RESPONSE
    // =========================

    return sendResponse(
      res,
      {
        message:
          'Berhasil dapat balasan',

        data: {
          reply:
            result.reply,

          orderCreated,
        },
      }
    );
  } catch (error) {
    console.error(
      'Chat error:',
      error
    );

    return sendResponse(
      res,
      {
        code: 500,

        success:
          false,

        message:
          'Gagal menghubungi AI, coba lagi',
      }
    );
  }
}

module.exports = {
  chat,
};