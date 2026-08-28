const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

// =========================
// TAMPILKAN HALAMAN LOGIN
// =========================
const renderLogin = (req, res) => {
  res.render('login', {
    title: 'Login',
    error: null,
  });
};

// =========================
// PROSES LOGIN
// =========================
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validasi input
    if (!email || !password) {
      return res.status(400).render('login', {
        title: 'Login',
        error: 'Email dan password wajib diisi.',
      });
    }

    // Cari user berdasarkan email
    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      return res.status(401).render('login', {
        title: 'Login',
        error: 'Email atau password salah.',
      });
    }

    // Cek password
    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).render('login', {
        title: 'Login',
        error: 'Email atau password salah.',
      });
    }

    // Generate JWT
    const token = jwt.sign(
      {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || '1d',
      }
    );

    // Simpan JWT ke cookie
    res.cookie('token', token, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000,
    });

    // Redirect berdasarkan role
    if (user.role === 'admin') {
      return res.redirect('/admin');
    }

    return res.redirect('/');
  } catch (error) {
    console.error('Login error:', error);

    return res.status(500).render('login', {
      title: 'Login',
      error: 'Terjadi kesalahan pada server.',
    });
  }
};

// =========================
// LOGOUT
// =========================
const logout = (req, res) => {
  res.clearCookie('token');

  return res.redirect('/login');
};

module.exports = {
  renderLogin,
  login,
  logout,
};