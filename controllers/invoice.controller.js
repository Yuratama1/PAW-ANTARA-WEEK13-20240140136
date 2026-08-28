const orderService =
  require('../services/order.service');

// =========================
// INVOICE LIST
// =========================

async function renderInvoices(
  req,
  res
) {
  try {
    const orders =
      await orderService
        .getAllOrders();

    res.render(
      'invoices',
      {
        title:
          'Daftar Invoice',

        storeName:
          process.env.STORE_NAME ||
          'Toko Kita',

        user:
          req.user,

        orders:
          orders.map(
            (order) =>
              order.toJSON()
          ),
      }
    );
  } catch (error) {
    console.error(
      'Invoice error:',
      error
    );

    res.status(500).send(
      'Gagal memuat invoice: ' +
      error.message
    );
  }
}

// =========================
// INVOICE DETAIL
// =========================

async function renderInvoiceDetail(
  req,
  res
) {
  try {
    const order =
      await orderService
        .getOrderById(
          req.params.id
        );

    if (!order) {
      return res
        .status(404)
        .send(
          'Invoice tidak ditemukan.'
        );
    }

    res.render(
      'invoice-detail',
      {
        title:
          `Invoice #${order.id}`,

        storeName:
          process.env.STORE_NAME ||
          'Toko Kita',

        user:
          req.user,

        order:
          order.toJSON(),

        error:
          null,
      }
    );
  } catch (error) {
    console.error(
      'Invoice detail error:',
      error
    );

    res.status(500).send(
      'Gagal memuat detail invoice: ' +
      error.message
    );
  }
}

// =========================
// UPDATE STATUS
// =========================

async function updateInvoiceStatus(
  req,
  res
) {
  try {
    const {
      status,
    } = req.body;

    await orderService
      .updateOrderStatus(
        req.params.id,
        status
      );

    return res.redirect(
      `/invoices/${req.params.id}`
    );
  } catch (error) {
    console.error(
      'Update invoice status error:',
      error
    );

    const order =
      await orderService
        .getOrderById(
          req.params.id
        );

    if (!order) {
      return res
        .status(404)
        .send(
          'Invoice tidak ditemukan.'
        );
    }

    return res
      .status(400)
      .render(
        'invoice-detail',
        {
          title:
            `Invoice #${order.id}`,

          storeName:
            process.env.STORE_NAME ||
            'Toko Kita',

          user:
            req.user,

          order:
            order.toJSON(),

          error:
            error.message,
        }
      );
  }
}

module.exports = {
  renderInvoices,
  renderInvoiceDetail,
  updateInvoiceStatus,
};