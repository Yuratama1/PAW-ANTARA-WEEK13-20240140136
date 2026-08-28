require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize, Product, User } = require('../models');

async function seed() {
  try {
    await sequelize.authenticate();
    console.log('Koneksi database berhasil');

    await sequelize.sync();

    // =========================
    // SEED PRODUCTS
    // =========================

    const existingProducts = await Product.count();

    if (existingProducts === 0) {
      await Product.bulkCreate([
        {
          name: 'Kaos Polos A',
          description:
            'Bahan cotton combed 30s, adem, tersedia warna hitam dan putih. Cocok untuk penggunaan sehari-hari.',
          price: 75000,
          stock: 50,
        },
        {
          name: 'Kaos Polos B',
          description:
            'Bahan cotton combed 24s yang lebih tebal dan premium, tersedia warna navy dan maroon.',
          price: 95000,
          stock: 30,
        },
        {
          name: 'Kaos Oversize',
          description:
            'Kaos oversize berbahan cotton combed dengan potongan modern dan nyaman.',
          price: 110000,
          stock: 35,
        },
        {
          name: 'Kaos Polo',
          description:
            'Kaos polo casual dengan bahan lembut, cocok untuk kegiatan santai maupun semi formal.',
          price: 125000,
          stock: 30,
        },
        {
          name: 'Kemeja Flanel',
          description:
            'Kemeja motif kotak-kotak dengan bahan tebal dan nyaman digunakan.',
          price: 150000,
          stock: 20,
        },
        {
          name: 'Kemeja Oxford',
          description:
            'Kemeja Oxford dengan desain clean dan bahan nyaman untuk kegiatan formal.',
          price: 195000,
          stock: 20,
        },
        {
          name: 'Hoodie Basic',
          description:
            'Hoodie basic berbahan fleece yang hangat dan nyaman digunakan sehari-hari.',
          price: 225000,
          stock: 25,
        },
        {
          name: 'Sweater Crewneck',
          description:
            'Sweater crewneck bergaya minimalis dengan bahan lembut dan nyaman.',
          price: 200000,
          stock: 25,
        },
        {
          name: 'Jaket Denim',
          description:
            'Jaket denim klasik dengan potongan modern dan bahan denim berkualitas.',
          price: 325000,
          stock: 15,
        },
        {
          name: 'Jaket Coach',
          description:
            'Jaket coach ringan dengan desain casual dan cocok digunakan sehari-hari.',
          price: 275000,
          stock: 20,
        },
        {
          name: 'Celana Chino Slim Fit',
          description:
            'Celana chino slim fit berbahan stretch yang nyaman digunakan.',
          price: 180000,
          stock: 30,
        },
        {
          name: 'Celana Cargo',
          description:
            'Celana cargo dengan beberapa kantong dan desain streetwear modern.',
          price: 235000,
          stock: 25,
        },
        {
          name: 'Celana Jeans',
          description:
            'Celana jeans regular fit dengan bahan denim kuat dan nyaman.',
          price: 250000,
          stock: 20,
        },
        {
          name: 'Sepatu Sneakers Canvas',
          description:
            'Sneakers canvas casual dengan desain simpel dan tersedia berbagai ukuran.',
          price: 220000,
          stock: 30,
        },
        {
          name: 'Sepatu Running',
          description:
            'Sepatu running ringan dengan sol nyaman untuk aktivitas olahraga.',
          price: 350000,
          stock: 15,
        },
        {
          name: 'Topi Baseball',
          description:
            'Topi baseball adjustable dengan desain minimalis dan casual.',
          price: 85000,
          stock: 40,
        },
        {
          name: 'Tas Sling Bag',
          description:
            'Tas sling bag compact untuk membawa barang kebutuhan sehari-hari.',
          price: 135000,
          stock: 30,
        },
        {
          name: 'Tas Backpack',
          description:
            'Backpack dengan ruang penyimpanan luas dan desain modern.',
          price: 275000,
          stock: 20,
        },
        {
          name: 'Dompet Kulit',
          description:
            'Dompet kulit sintetis dengan desain elegan dan beberapa slot kartu.',
          price: 120000,
          stock: 35,
        },
        {
          name: 'Beanie Knit',
          description:
            'Beanie berbahan rajut lembut untuk melengkapi gaya casual.',
          price: 70000,
          stock: 30,
        },
      ]);

      console.log('20 produk dummy berhasil ditambahkan');
    } else {
      console.log(
        `Produk sudah ada sebanyak ${existingProducts}, seeding produk dilewati supaya tidak duplikat`
      );
    }

    // =========================
    // SEED USERS
    // =========================

    const existingUsers = await User.count();

    if (existingUsers === 0) {
      const adminPassword = await bcrypt.hash('admin123', 10);
      const customerPassword = await bcrypt.hash('customer123', 10);

      await User.bulkCreate([
        {
          name: 'Administrator',
          email: 'admin@example.com',
          password: adminPassword,
          role: 'admin',
        },
        {
          name: 'Customer Demo',
          email: 'customer@example.com',
          password: customerPassword,
          role: 'customer',
        },
      ]);

      console.log('Akun Admin dan Customer berhasil ditambahkan');
    } else {
      console.log(
        `User sudah ada sebanyak ${existingUsers}, seeding user dilewati`
      );
    }

    console.log('\nSeeding selesai ✅');
    process.exit(0);

  } catch (err) {
    console.error('Gagal seeding:', err.message);
    process.exit(1);
  }
}

seed();