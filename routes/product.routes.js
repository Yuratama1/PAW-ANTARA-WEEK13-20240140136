const express =
  require('express');

const router =
  express.Router();

const {
  renderHome,
  submitOrder,
} = require(
  '../controllers/page.controller'
);

const {
  renderInvoices,
  renderInvoiceDetail,
  updateInvoiceStatus,
} = require(
  '../controllers/invoice.controller'
);

const {
  renderDashboard,
} = require(
  '../controllers/admin.controller'
);

const {
  renderAdminProducts,
  renderCreateProduct,
  createProduct,
  renderEditProduct,
  updateProduct,
  deleteProduct,
} = require(
  '../controllers/product.controller'
);

const {
  optionalAuth,
  authenticate,
  adminOnly,
  customerOnly,
} = require(
  '../middlewares/auth.middleware'
);

// =========================
// PUBLIC / CUSTOMER
// =========================

router.get(
  '/',
  optionalAuth,
  renderHome
);

router.post(
  '/order',
  authenticate,
  customerOnly,
  submitOrder
);

router.get(
  '/customer',
  authenticate,
  customerOnly,
  (req, res) => {
    res.send(
      `Halo ${req.user.name}, kamu login sebagai Customer`
    );
  }
);

// =========================
// ADMIN DASHBOARD
// =========================

router.get(
  '/admin',
  authenticate,
  adminOnly,
  renderDashboard
);

// =========================
// ADMIN PRODUCT CRUD
// =========================

router.get(
  '/admin/products',
  authenticate,
  adminOnly,
  renderAdminProducts
);

router.get(
  '/admin/products/create',
  authenticate,
  adminOnly,
  renderCreateProduct
);

router.post(
  '/admin/products',
  authenticate,
  adminOnly,
  createProduct
);

router.get(
  '/admin/products/:id/edit',
  authenticate,
  adminOnly,
  renderEditProduct
);

router.post(
  '/admin/products/:id/update',
  authenticate,
  adminOnly,
  updateProduct
);

router.post(
  '/admin/products/:id/delete',
  authenticate,
  adminOnly,
  deleteProduct
);

// =========================
// ADMIN INVOICE
// =========================

router.get(
  '/invoices',
  authenticate,
  adminOnly,
  renderInvoices
);

router.get(
  '/invoices/:id',
  authenticate,
  adminOnly,
  renderInvoiceDetail
);

router.post(
  '/invoices/:id/status',
  authenticate,
  adminOnly,
  updateInvoiceStatus
);

module.exports =
  router;