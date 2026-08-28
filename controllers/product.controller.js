const productService = require('../services/product.service');
const sendResponse = require('../utils/response');

// =========================
// REST API - GET PRODUCTS
// =========================

async function getProducts(req, res) {
  try {
    const products =
      await productService.getAllProducts();

    return sendResponse(res, {
      message: 'Berhasil ambil produk',
      data: products,
    });
  } catch (err) {
    return sendResponse(res, {
      code: 500,
      success: false,
      message: err.message,
    });
  }
}

// =========================
// ADMIN - LIST PRODUCTS
// =========================

async function renderAdminProducts(req, res) {
  try {
    const products =
      await productService.getAllProducts();

    res.render('admin/products', {
      title: 'Kelola Produk',
      storeName:
        process.env.STORE_NAME || 'Toko Kita',
      user: req.user,
      products: products.map((product) =>
        product.toJSON()
      ),
    });
  } catch (error) {
    console.error(
      'Render products error:',
      error.message
    );

    res.status(500).send(
      'Gagal memuat produk: ' + error.message
    );
  }
}

// =========================
// ADMIN - FORM CREATE
// =========================

async function renderCreateProduct(req, res) {
  res.render('admin/product-form', {
    title: 'Tambah Produk',
    storeName:
      process.env.STORE_NAME || 'Toko Kita',
    user: req.user,
    product: null,
    error: null,
    mode: 'create',
  });
}

// =========================
// ADMIN - CREATE PRODUCT
// =========================

async function createProduct(req, res) {
  try {
    await productService.createProduct(req.body);

    return res.redirect('/admin/products');
  } catch (error) {
    return res.status(400).render(
      'admin/product-form',
      {
        title: 'Tambah Produk',
        storeName:
          process.env.STORE_NAME || 'Toko Kita',
        user: req.user,
        product: req.body,
        error: error.message,
        mode: 'create',
      }
    );
  }
}

// =========================
// ADMIN - FORM EDIT
// =========================

async function renderEditProduct(req, res) {
  try {
    const product =
      await productService.getProductById(
        req.params.id
      );

    if (!product) {
      return res
        .status(404)
        .send('Produk tidak ditemukan');
    }

    res.render('admin/product-form', {
      title: 'Edit Produk',
      storeName:
        process.env.STORE_NAME || 'Toko Kita',
      user: req.user,
      product: product.toJSON(),
      error: null,
      mode: 'edit',
    });
  } catch (error) {
    console.error(
      'Render edit product error:',
      error.message
    );

    res.status(500).send(
      'Gagal memuat produk'
    );
  }
}

// =========================
// ADMIN - UPDATE PRODUCT
// =========================

async function updateProduct(req, res) {
  try {
    await productService.updateProduct(
      req.params.id,
      req.body
    );

    return res.redirect('/admin/products');
  } catch (error) {
    return res.status(400).render(
      'admin/product-form',
      {
        title: 'Edit Produk',
        storeName:
          process.env.STORE_NAME || 'Toko Kita',
        user: req.user,
        product: {
          id: req.params.id,
          ...req.body,
        },
        error: error.message,
        mode: 'edit',
      }
    );
  }
}

// =========================
// ADMIN - DELETE PRODUCT
// =========================

async function deleteProduct(req, res) {
  try {
    await productService.deleteProduct(
      req.params.id
    );

    return res.redirect('/admin/products');
  } catch (error) {
    console.error(
      'Delete product error:',
      error.message
    );

    return res
      .status(400)
      .send(error.message);
  }
}

module.exports = {
  getProducts,
  renderAdminProducts,
  renderCreateProduct,
  createProduct,
  renderEditProduct,
  updateProduct,
  deleteProduct,
};