require('dotenv').config();

const {
  sequelize,
  Order,
  OrderItem,
} = require('../models');

async function resetOrders() {
  try {
    // =========================
    // DATABASE CONNECTION
    // =========================

    await sequelize.authenticate();

    console.log(
      'Koneksi database berhasil'
    );

    // =========================
    // DROP OLD TABLES
    // =========================

    console.log(
      'Menghapus tabel order lama...'
    );

    // Hapus child table lebih dulu
    await sequelize.query(`
      DROP TABLE IF EXISTS "order_items" CASCADE;
    `);

    // Baru hapus parent table
    await sequelize.query(`
      DROP TABLE IF EXISTS "orders" CASCADE;
    `);

    console.log(
      'Tabel order lama berhasil dihapus'
    );

    // =========================
    // CREATE NEW TABLES
    // =========================

    console.log(
      'Membuat struktur order baru...'
    );

    await Order.sync({
      force: false,
    });

    await OrderItem.sync({
      force: false,
    });

    console.log(
      '✅ Tabel orders berhasil dibuat ulang'
    );

    console.log(
      '✅ Tabel order_items berhasil dibuat'
    );

    console.log(
      '✅ Product dan User tidak dihapus'
    );

    // =========================
    // CLOSE CONNECTION
    // =========================

    await sequelize.close();

    process.exit(0);
  } catch (error) {
    console.error(
      '❌ Reset order gagal:',
      error
    );

    try {
      await sequelize.close();
    } catch (closeError) {
      // Abaikan error saat close
    }

    process.exit(1);
  }
}

resetOrders();