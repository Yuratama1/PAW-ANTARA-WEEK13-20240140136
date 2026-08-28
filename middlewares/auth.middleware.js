const jwt = require('jsonwebtoken');

// =========================
// AUTHENTICATION
// =========================
const authenticate = (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.redirect('/login');
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.user = decoded;

    next();
  } catch (error) {
    console.error(
      'Auth middleware error:',
      error.message
    );

    res.clearCookie('token');

    return res.redirect('/login');
  }
};

// =========================
// ADMIN ONLY
// =========================
const adminOnly = (req, res, next) => {
  if (!req.user) {
    return res.redirect('/login');
  }

  if (req.user.role !== 'admin') {
    return res
      .status(403)
      .send(
        '403 Forbidden - Halaman ini hanya dapat diakses Admin'
      );
  }

  next();
};

// =========================
// CUSTOMER ONLY
// =========================
const customerOnly = (req, res, next) => {
  if (!req.user) {
    return res.redirect('/login');
  }

  if (req.user.role !== 'customer') {
    return res
      .status(403)
      .send(
        '403 Forbidden - Halaman ini hanya dapat diakses Customer'
      );
  }

  next();
};

module.exports = {
  authenticate,
  adminOnly,
  customerOnly,
};