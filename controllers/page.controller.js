const productService =
  require('../services/product.service');

const orderService =
  require('../services/order.service');

// =========================
// HOME
// =========================

async function renderHome(
  req,
  res
) {
  try {

    const products =
      await productService
        .getAllProducts();

    const storeName =
      process.env.STORE_NAME ||
      'Toko Kita';

    res.render(
      'index',
      {
        products:
          products.map(
            (product) =>
              product.toJSON()
          ),

        storeName,

        error:
          req.query.error ||
          null,
      }
    );

  } catch (error) {

    console.error(
      'Render home error:',
      error
    );

    res.status(500).send(
      'Gagal memuat halaman: ' +
      error.message
    );

  }
}

// =========================
// SUBMIT ORDER
// =========================

async function submitOrder(
  req,
  res
) {
  try {

    const {
      items,
    } = req.body;

    // =========================
    // VALIDATE CART
    // =========================

    if (!items) {

      return res.redirect(
        '/?error=Keranjang masih kosong'
      );

    }

    let parsedItems;

    try {

      parsedItems =
        typeof items === 'string'
          ? JSON.parse(items)
          : items;

    } catch (error) {

      return res.redirect(
        '/?error=Data keranjang tidak valid'
      );

    }

    if (
      !Array.isArray(
        parsedItems
      ) ||
      parsedItems.length === 0
    ) {

      return res.redirect(
        '/?error=Keranjang masih kosong'
      );

    }

    // =========================
    // NORMALIZE ITEMS
    // =========================

    const normalizedItems =
      parsedItems.map(
        (item) => ({
          productId:
            parseInt(
              item.productId,
              10
            ),

          quantity:
            parseInt(
              item.quantity,
              10
            ),
        })
      );

    // =========================
    // CREATE ORDER
    // =========================

    const result =
      await orderService
        .createOrder({
          userId:
            req.user.id,

          buyerName:
            req.user.name,

          items:
            normalizedItems,
        });

    // =========================
    // FAILED
    // =========================

    if (!result.success) {

      return res.redirect(
        '/?error=' +
        encodeURIComponent(
          result.message
        )
      );

    }

    // =========================
    // SUCCESS
    // =========================

    const order =
      result.order.toJSON();

    res.render(
      'success',
      {
        storeName:
          process.env.STORE_NAME ||
          'Toko Kita',

        order,
      }
    );

  } catch (error) {

    console.error(
      'Submit order error:',
      error
    );

    res.status(500).send(
      'Gagal proses order: ' +
      error.message
    );

  }
}

module.exports = {
  renderHome,
  submitOrder,
};