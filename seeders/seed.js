require('dotenv').config();

const bcrypt = require('bcryptjs');

const {
  sequelize,
  Product,
  User,
} = require('../models');

// =========================
// PRODUCT DATA
// =========================

const products = [
  {
    name: 'Kaos Polos Hitam',
    description:
      'Kaos polos warna hitam berbahan cotton combed 30s.',
    price: 75000,
    stock: 25,
  },
  {
    name: 'Kaos Polos Putih',
    description:
      'Kaos polos putih dengan bahan lembut dan nyaman.',
    price: 75000,
    stock: 30,
  },
  {
    name: 'Kaos Oversize Cream',
    description:
      'Kaos oversize warna cream dengan desain minimalis.',
    price: 95000,
    stock: 18,
  },
  {
    name: 'Kaos Oversize Navy',
    description:
      'Kaos oversize navy cocok untuk gaya casual.',
    price: 95000,
    stock: 20,
  },
  {
    name: 'Hoodie Basic Black',
    description:
      'Hoodie basic warna hitam dengan bahan fleece.',
    price: 225000,
    stock: 15,
  },
  {
    name: 'Hoodie Basic Grey',
    description:
      'Hoodie basic abu-abu nyaman untuk aktivitas harian.',
    price: 225000,
    stock: 12,
  },
  {
    name: 'Hoodie Oversize Navy',
    description:
      'Hoodie oversize warna navy dengan cutting modern.',
    price: 250000,
    stock: 10,
  },
  {
    name: 'Sweatshirt Cream',
    description:
      'Sweatshirt warna cream berbahan fleece premium.',
    price: 185000,
    stock: 14,
  },
  {
    name: 'Sweatshirt Black',
    description:
      'Sweatshirt hitam dengan desain sederhana dan nyaman.',
    price: 185000,
    stock: 16,
  },
  {
    name: 'Kemeja Flannel Red',
    description:
      'Kemeja flannel merah dengan motif kotak klasik.',
    price: 175000,
    stock: 10,
  },
  {
    name: 'Kemeja Flannel Blue',
    description:
      'Kemeja flannel biru cocok untuk gaya casual.',
    price: 175000,
    stock: 12,
  },
  {
    name: 'Kemeja Oxford White',
    description:
      'Kemeja Oxford putih untuk tampilan casual formal.',
    price: 195000,
    stock: 15,
  },
  {
    name: 'Celana Chino Black',
    description:
      'Celana chino hitam slim fit untuk aktivitas sehari-hari.',
    price: 210000,
    stock: 18,
  },
  {
    name: 'Celana Chino Cream',
    description:
      'Celana chino warna cream dengan bahan stretch.',
    price: 210000,
    stock: 17,
  },
  {
    name: 'Cargo Pants Black',
    description:
      'Cargo pants hitam dengan beberapa kantong multifungsi.',
    price: 245000,
    stock: 13,
  },
  {
    name: 'Cargo Pants Olive',
    description:
      'Cargo pants warna olive untuk gaya streetwear.',
    price: 245000,
    stock: 11,
  },
  {
    name: 'Jeans Regular Blue',
    description:
      'Celana jeans biru regular fit dengan bahan denim kuat.',
    price: 275000,
    stock: 14,
  },
  {
    name: 'Jeans Black',
    description:
      'Celana jeans hitam cocok untuk berbagai gaya.',
    price: 285000,
    stock: 12,
  },
  {
    name: 'Topi Baseball Black',
    description:
      'Topi baseball hitam dengan desain minimalis.',
    price: 85000,
    stock: 20,
  },
  {
    name: 'Topi Baseball Navy',
    description:
      'Topi baseball warna navy dengan adjustable strap.',
    price: 85000,
    stock: 18,
  },
  {
    name: 'Beanie Black',
    description:
      'Beanie hitam berbahan rajut lembut dan nyaman.',
    price: 65000,
    stock: 16,
  },
  {
    name: 'Beanie Grey',
    description:
      'Beanie abu-abu cocok untuk gaya casual.',
    price: 65000,
    stock: 14,
  },
  {
    name: 'Totebag Canvas Black',
    description:
      'Totebag canvas hitam dengan kapasitas cukup besar.',
    price: 70000,
    stock: 22,
  },
  {
    name: 'Totebag Canvas Cream',
    description:
      'Totebag canvas cream dengan desain sederhana.',
    price: 70000,
    stock: 21,
  },
  {
    name: 'Jacket Coach Black',
    description:
      'Coach jacket hitam ringan dan nyaman dipakai.',
    price: 295000,
    stock: 10,
  },
  {
    name: 'Jacket Coach Navy',
    description:
      'Coach jacket navy dengan tampilan clean.',
    price: 295000,
    stock: 9,
  },
  {
    name: 'Denim Jacket Blue',
    description:
      'Jaket denim biru klasik dengan bahan berkualitas.',
    price: 350000,
    stock: 8,
  },
  {
    name: 'Denim Jacket Black',
    description:
      'Jaket denim hitam cocok untuk outfit streetwear.',
    price: 360000,
    stock: 7,
  },
  {
    name: 'Windbreaker Black',
    description:
      'Windbreaker hitam ringan untuk aktivitas outdoor.',
    price: 280000,
    stock: 11,
  },
  {
    name: 'Windbreaker Olive',
    description:
      'Windbreaker olive tahan angin dengan desain modern.',
    price: 280000,
    stock: 10,
  },
];

// =========================
// SEED USERS
// =========================

async function seedUsers() {
  const adminPassword =
    await bcrypt.hash(
      'admin123',
      10
    );

  const customerPassword =
    await bcrypt.hash(
      'customer123',
      10
    );

  await User.findOrCreate({
    where: {
      email:
        'admin@example.com',
    },

    defaults: {
      name:
        'Admin Toko',

      email:
        'admin@example.com',

      password:
        adminPassword,

      role:
        'admin',
    },
  });

  await User.findOrCreate({
    where: {
      email:
        'customer@example.com',
    },

    defaults: {
      name:
        'Customer Demo',

      email:
        'customer@example.com',

      password:
        customerPassword,

      role:
        'customer',
    },
  });

  console.log(
    '✅ User admin dan customer siap'
  );
}

// =========================
// SEED PRODUCTS
// =========================

async function seedProducts() {
  for (
    const productData
    of products
  ) {
    const [
      product,
      created,
    ] =
      await Product.findOrCreate({
        where: {
          name:
            productData.name,
        },

        defaults:
          productData,
      });

    if (created) {
      console.log(
        `+ Produk: ${product.name}`
      );
    }
  }

  const totalProducts =
    await Product.count();

  console.log(
    `✅ Total produk sekarang: ${totalProducts}`
  );
}

// =========================
// MAIN SEED
// =========================

async function seed() {
  try {
    await sequelize.authenticate();

    console.log(
      '✅ Koneksi database berhasil'
    );

    await sequelize.sync();

    console.log(
      '✅ Sync database berhasil'
    );

    await seedUsers();

    await seedProducts();

    console.log('');
    console.log(
      '=============================='
    );

    console.log(
      '✅ SEEDING SELESAI'
    );

    console.log(
      '=============================='
    );

    console.log('');

    console.log(
      'Admin Login:'
    );

    console.log(
      'Email    : admin@example.com'
    );

    console.log(
      'Password : admin123'
    );

    console.log('');

    console.log(
      'Customer Login:'
    );

    console.log(
      'Email    : customer@example.com'
    );

    console.log(
      'Password : customer123'
    );

    console.log('');

    await sequelize.close();

    process.exit(0);
  } catch (error) {
    console.error(
      '❌ Seeding gagal:',
      error
    );

    try {
      await sequelize.close();
    } catch (
      closeError
    ) {
      // Ignore
    }

    process.exit(1);
  }
}

seed();