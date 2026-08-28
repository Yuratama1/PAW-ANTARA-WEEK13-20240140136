const {
  Product,
  Order,
} = require('../models');

const orderService =
  require('../services/order.service');

async function renderDashboard(
  req,
  res
) {
  try {
    const [
      totalProducts,
      totalOrders,
      pendingOrders,
      completedOrders,
      latestOrders,
    ] = await Promise.all([
      Product.count(),

      Order.count(),

      Order.count({
        where: {
          status: 'pending',
        },
      }),

      Order.count({
        where: {
          status: 'completed',
        },
      }),

      orderService.getRecentOrders(5),
    ]);

    const formattedOrders =
      latestOrders.map((order) => {
        const data =
          order.toJSON();

        const totalQuantity =
          data.items.reduce(
            (total, item) =>
              total +
              item.quantity,
            0
          );

        let productName = '-';

        if (
          data.items.length === 1
        ) {
          productName =
            data.items[0]
              .product?.name || '-';
        }

        if (
          data.items.length > 1
        ) {
          productName =
            `${data.items[0].product?.name || 'Produk'} ` +
            `+${data.items.length - 1} produk`;
        }

        /*
         * Compatibility sementara
         * dengan dashboard.ejs sebelumnya.
         */
        return {
          ...data,

          quantity:
            totalQuantity,

          Product: {
            name:
              productName,
          },
        };
      });

    res.render(
      'admin/dashboard',
      {
        title:
          'Admin Dashboard',

        storeName:
          process.env.STORE_NAME ||
          'Toko Kita',

        user:
          req.user,

        stats: {
          totalProducts,
          totalOrders,
          pendingOrders,
          completedOrders,
        },

        latestOrders:
          formattedOrders,
      }
    );
  } catch (error) {
    console.error(
      'Admin dashboard error:',
      error
    );

    res.status(500).send(
      'Gagal memuat dashboard admin: ' +
      error.message
    );
  }
}

module.exports = {
  renderDashboard,
};