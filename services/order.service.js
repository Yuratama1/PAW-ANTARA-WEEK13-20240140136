const {
  sequelize,
  Order,
  OrderItem,
  Product,
  User,
} = require('../models');

const { formatRupiah } = require('../utils/formatRupiah');
const bot = require('../config/telegram');

// =========================
// CREATE ORDER
// =========================

async function createOrder({
  userId,
  buyerName,
  items,
}) {
  const transaction =
    await sequelize.transaction();

  try {
    if (!userId) {
      await transaction.rollback();

      return {
        success: false,
        message:
          'User harus login terlebih dahulu.',
      };
    }

    if (
      !Array.isArray(items) ||
      items.length === 0
    ) {
      await transaction.rollback();

      return {
        success: false,
        message:
          'Pesanan minimal memiliki satu produk.',
      };
    }

    const orderItems = [];

    let totalAmount = 0;

    // =========================
    // VALIDATE PRODUCTS
    // =========================

    for (const item of items) {
      const productId =
        parseInt(item.productId, 10);

      const quantity =
        parseInt(item.quantity, 10);

      if (
        !productId ||
        !quantity ||
        quantity < 1
      ) {
        throw new Error(
          'Data produk atau quantity tidak valid.'
        );
      }

      const product =
        await Product.findByPk(
          productId,
          {
            transaction,
            lock:
              transaction.LOCK.UPDATE,
          }
        );

      if (!product) {
        throw new Error(
          `Produk dengan ID ${productId} tidak ditemukan.`
        );
      }

      if (
        product.stock <
        quantity
      ) {
        throw new Error(
          `Stok ${product.name} tidak cukup. ` +
          `Tersedia ${product.stock}, ` +
          `diminta ${quantity}.`
        );
      }

      const price =
        Number(product.price);

      const subtotal =
        price * quantity;

      totalAmount += subtotal;

      orderItems.push({
        product,
        productId:
          product.id,
        quantity,
        price,
        subtotal,
      });
    }

    // =========================
    // CREATE ORDER
    // =========================

    const order =
      await Order.create(
        {
          userId,
          buyerName,
          totalAmount,
          status: 'pending',
        },
        {
          transaction,
        }
      );

    // =========================
    // CREATE ORDER ITEMS
    // =========================

    for (const item of orderItems) {
      await OrderItem.create(
        {
          orderId:
            order.id,

          productId:
            item.productId,

          quantity:
            item.quantity,

          price:
            item.price,

          subtotal:
            item.subtotal,
        },
        {
          transaction,
        }
      );

      // Update stock
      item.product.stock -=
        item.quantity;

      await item.product.save({
        transaction,
      });
    }

    await transaction.commit();

    const fullOrder =
      await getOrderById(
        order.id
      );

    await notifyAdminNewOrder(
      fullOrder
    );

    return {
      success: true,
      order: fullOrder,
    };
  } catch (error) {
    await transaction.rollback();

    return {
      success: false,
      message:
        error.message,
    };
  }
}

// =========================
// GET ORDER BY ID
// =========================

async function getOrderById(id) {
  return Order.findByPk(id, {
    include: [
      {
        model: User,
        as: 'customer',
        attributes: [
          'id',
          'name',
          'email',
        ],
      },

      {
        model: OrderItem,
        as: 'items',

        include: [
          {
            model: Product,
            as: 'product',
          },
        ],
      },
    ],
  });
}

// =========================
// GET ALL ORDERS
// =========================

async function getAllOrders() {
  return Order.findAll({
    include: [
      {
        model: User,
        as: 'customer',

        attributes: [
          'id',
          'name',
          'email',
        ],
      },

      {
        model: OrderItem,
        as: 'items',

        include: [
          {
            model: Product,
            as: 'product',
          },
        ],
      },
    ],

    order: [
      [
        'createdAt',
        'DESC',
      ],
    ],
  });
}

// =========================
// GET RECENT ORDERS
// =========================

async function getRecentOrders(
  limit = 5
) {
  return Order.findAll({
    include: [
      {
        model: User,
        as: 'customer',

        attributes: [
          'id',
          'name',
          'email',
        ],
      },

      {
        model: OrderItem,
        as: 'items',

        include: [
          {
            model: Product,
            as: 'product',
          },
        ],
      },
    ],

    order: [
      [
        'createdAt',
        'DESC',
      ],
    ],

    limit,
  });
}

// =========================
// UPDATE ORDER STATUS
// =========================

async function updateOrderStatus(
  id,
  status
) {
  const allowedStatus = [
    'pending',
    'processing',
    'completed',
    'cancelled',
  ];

  if (
    !allowedStatus.includes(
      status
    )
  ) {
    throw new Error(
      'Status order tidak valid.'
    );
  }

  const order =
    await Order.findByPk(id);

  if (!order) {
    throw new Error(
      'Order tidak ditemukan.'
    );
  }

  await order.update({
    status,
  });

  return getOrderById(
    order.id
  );
}

// =========================
// TELEGRAM NOTIFICATION
// =========================

async function notifyAdminNewOrder(
  order
) {
  const adminChatId =
    process.env
      .ADMIN_TELEGRAM_CHAT_ID;

  if (
    !bot ||
    !adminChatId ||
    adminChatId ===
      'isi-chat-id-admin'
  ) {
    console.log(
      'ℹ️ Notifikasi admin dilewati ' +
      '(bot/ADMIN_TELEGRAM_CHAT_ID belum diset)'
    );

    return;
  }

  if (!order) {
    return;
  }

  const lines = [
    '🔔 Order baru masuk!',
    '',
    `Order ID: #${order.id}`,
    `Pembeli: ${order.buyerName}`,
    '',
    '📦 Produk:',
  ];

  order.items.forEach(
    (item, index) => {
      lines.push(
        `${index + 1}. ${item.product.name}`
      );

      lines.push(
        `   ${item.quantity} x ${formatRupiah(item.price)}`
      );

      lines.push(
        `   Subtotal: ${formatRupiah(item.subtotal)}`
      );
    }
  );

  lines.push('');

  lines.push(
    `💰 Total: ${formatRupiah(order.totalAmount)}`
  );

  lines.push(
    `📋 Status: ${order.status}`
  );

  try {
    await bot.sendMessage(
      adminChatId,
      lines.join('\n')
    );
  } catch (error) {
    console.error(
      'Gagal kirim notifikasi Telegram:',
      error.message
    );
  }
}

module.exports = {
  createOrder,
  getOrderById,
  getAllOrders,
  getRecentOrders,
  updateOrderStatus,
  notifyAdminNewOrder,
};