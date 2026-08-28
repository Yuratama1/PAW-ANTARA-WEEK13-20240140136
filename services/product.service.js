const { Product } = require('../models');
const { formatRupiah } = require('../utils/formatRupiah');

/**
 * DRY - SERVICE LAYER
 * Semua logic database produk dipusatkan di sini.
 * Bisa dipakai oleh:
 * - REST API
 * - Admin Web
 * - Telegram Bot
 * - AI/Gemini
 */

async function getAllProducts() {
  return Product.findAll({
    order: [['id', 'ASC']],
  });
}

async function getProductById(id) {
  return Product.findByPk(id);
}

async function createProduct(data) {
  const { name, description, price, stock } = data;

  if (!name) {
    throw new Error('Nama produk wajib diisi');
  }

  if (price === undefined || price === null || price === '') {
    throw new Error('Harga produk wajib diisi');
  }

  if (Number(price) < 0) {
    throw new Error('Harga produk tidak boleh negatif');
  }

  if (Number(stock) < 0) {
    throw new Error('Stok produk tidak boleh negatif');
  }

  return Product.create({
    name: name.trim(),
    description: description ? description.trim() : null,
    price: Number(price),
    stock: Number(stock) || 0,
  });
}

async function updateProduct(id, data) {
  const product = await getProductById(id);

  if (!product) {
    throw new Error('Produk tidak ditemukan');
  }

  const { name, description, price, stock } = data;

  if (!name) {
    throw new Error('Nama produk wajib diisi');
  }

  if (price === undefined || price === null || price === '') {
    throw new Error('Harga produk wajib diisi');
  }

  if (Number(price) < 0) {
    throw new Error('Harga produk tidak boleh negatif');
  }

  if (Number(stock) < 0) {
    throw new Error('Stok produk tidak boleh negatif');
  }

  await product.update({
    name: name.trim(),
    description: description ? description.trim() : null,
    price: Number(price),
    stock: Number(stock) || 0,
  });

  return product;
}

async function deleteProduct(id) {
  const product = await getProductById(id);

  if (!product) {
    throw new Error('Produk tidak ditemukan');
  }

  await product.destroy();

  return product;
}

function formatProductListText(products) {
  if (products.length === 0) {
    return 'Belum ada produk tersedia.';
  }

  const lines = products.map((p) => {
    const stockInfo =
      p.stock > 0
        ? `Stok: ${p.stock}`
        : 'HABIS';

    return (
      `#${p.id} — ${p.name}\n` +
      `${formatRupiah(p.price)} | ${stockInfo}`
    );
  });

  return lines.join('\n\n');
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  formatProductListText,
};