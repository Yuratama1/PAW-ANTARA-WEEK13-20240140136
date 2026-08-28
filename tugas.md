# Tugas Pertemuan 13 — Bot Messaging, Long Polling, dan Reuse Logic

**Nama:** Yuratama Fadhilah Nugroho  
**NIM:** 20240140136  

---

## Deskripsi

Pada tugas Pertemuan 13 dilakukan pengembangan aplikasi toko berbasis Express.js dengan penambahan dan perbaikan beberapa fitur utama, yaitu:

- Data produk dalam jumlah banyak
- CRUD produk oleh Admin
- Login dengan dua role, yaitu Customer dan Admin
- Pemesanan beberapa jenis produk dalam satu transaksi
- Detail invoice
- Perubahan status pesanan oleh Admin
- Integrasi Telegram Bot menggunakan Long Polling
- Chat AI untuk membantu Customer
- Penerapan prinsip DRY (Don't Repeat Yourself)
- Perbaikan tampilan aplikasi

Seluruh bukti implementasi ditampilkan pada dokumentasi berikut.

---

# 1. Data Produk

Aplikasi memiliki data produk dalam jumlah banyak sehingga katalog tidak hanya berisi satu atau dua data dummy.

Data produk disimpan pada database PostgreSQL dan ditampilkan pada halaman katalog.

![Data Produk](docs/screenshots/01-data-produk.png)

**Keterangan:**  
Screenshot di atas merupakan bukti untuk poin **1 — Data Produk**. Halaman katalog menampilkan banyak data produk lengkap dengan nama, deskripsi, harga, dan stok.

---

# 2. CRUD Produk oleh Admin

Admin memiliki akses untuk melakukan pengelolaan data produk melalui fitur Create, Read, Update, dan Delete.

## 2.1 Create Produk

### Sebelum Create

![Create Produk Before](docs/screenshots/02-create-before.png)

**Keterangan:**  
Screenshot di atas menunjukkan kondisi sebelum Admin menambahkan produk baru melalui halaman pengelolaan produk.

### Setelah Create

![Create Produk After](docs/screenshots/03-create-after.png)

**Keterangan:**  
Screenshot di atas menunjukkan produk baru berhasil ditambahkan dan muncul pada daftar produk.

---

## 2.2 Update Produk

### Sebelum Update

![Update Produk Before](docs/screenshots/04-update-before.png)

**Keterangan:**  
Screenshot menunjukkan data produk sebelum dilakukan perubahan oleh Admin.

### Setelah Update

![Update Produk After](docs/screenshots/05-update-after.png)

**Keterangan:**  
Screenshot menunjukkan data produk setelah proses update berhasil dilakukan.

---

## 2.3 Delete Produk

### Sebelum Delete

![Delete Produk Before](docs/screenshots/06-delete-before.png)

**Keterangan:**  
Screenshot menunjukkan produk masih tersedia pada daftar produk sebelum proses delete dilakukan.

### Setelah Delete

![Delete Produk After](docs/screenshots/07-delete-after.png)

**Keterangan:**  
Screenshot menunjukkan produk berhasil dihapus dan sudah tidak tersedia pada daftar produk.

---

# 3. Login dengan 2 Role

Aplikasi menyediakan autentikasi dengan dua role berbeda:

1. Customer
2. Admin

Setiap role memiliki hak akses dan halaman tujuan yang berbeda.

## 3.1 Login Customer

![Login Customer](docs/screenshots/08-login-customer.png)

**Keterangan:**  
Screenshot di atas merupakan bukti login menggunakan akun **Customer** berhasil. Customer diarahkan ke halaman katalog dan dapat menggunakan fitur keranjang serta Chat AI.

---

## 3.2 Login Admin

![Login Admin](docs/screenshots/09-login-admin.png)

**Keterangan:**  
Screenshot di atas merupakan bukti login menggunakan akun **Admin** berhasil. Admin mendapatkan akses ke Dashboard, pengelolaan produk, dan invoice.

---

# 4. Multiple Product Order

Sistem telah dikembangkan agar Customer dapat memesan lebih dari satu jenis produk dalam satu transaksi.

Struktur order menggunakan tabel:

- `orders`
- `order_items`

Satu data pada `orders` dapat memiliki beberapa data pada `order_items`.

## 4.1 Proses Multiple Order

![Multiple Order](docs/screenshots/10-multiple-order.png)

**Keterangan:**  
Screenshot di atas merupakan bukti untuk poin **4 — Multiple Order**. Customer memasukkan minimal dua jenis produk berbeda ke dalam satu keranjang sebelum melakukan checkout.

---

## 4.2 Bukti Multiple Product Tersimpan

![Multiple Order Invoice](docs/screenshots/11-multiple-order-invoice.png)

**Keterangan:**  
Screenshot menunjukkan bahwa beberapa jenis produk yang dipesan Customer berhasil tersimpan dalam **satu transaksi/invoice**, bukan menjadi order terpisah.

---

# 5. Invoice dan Ubah Status oleh Admin

Admin dapat melihat daftar pesanan, membuka detail invoice, serta mengubah status pesanan.

Status pesanan yang tersedia:

- `pending`
- `processing`
- `completed`
- `cancelled`

## 5.1 Detail Invoice

![Invoice Detail](docs/screenshots/12-invoice-detail.png)

**Keterangan:**  
Screenshot di atas menunjukkan Admin membuka detail invoice. Halaman menampilkan informasi Customer, seluruh produk yang dipesan, quantity, harga, subtotal, total pembayaran, dan status pesanan.

---

## 5.2 Status Sebelum Diubah

![Status Before](docs/screenshots/13-status-before.png)

**Keterangan:**  
Screenshot menunjukkan status pesanan sebelum dilakukan perubahan oleh Admin, misalnya masih berstatus `pending`.

---

## 5.3 Status Setelah Diubah

![Status After](docs/screenshots/14-status-after.png)

**Keterangan:**  
Screenshot menunjukkan status pesanan berhasil diubah oleh Admin, misalnya dari `pending` menjadi `processing` atau `completed`.

---

# 6. Perbaikan Tampilan

Tampilan aplikasi telah diperbaiki agar lebih terstruktur dan mudah digunakan.

Perbaikan tampilan meliputi:

- Layout katalog produk
- Product card
- Keranjang belanja
- Multiple product checkout
- Chat AI
- Login
- Dashboard Admin
- Halaman CRUD produk
- Daftar invoice
- Detail invoice
- Navigasi berdasarkan role

![Tampilan Akhir](docs/screenshots/15-tampilan-akhir.png)

**Keterangan:**  
Screenshot di atas merupakan bukti tampilan akhir aplikasi setelah dilakukan pengembangan. Halaman telah memiliki layout katalog, keranjang, Chat AI, serta navigasi yang lebih terstruktur.

---

# 7. Telegram Bot dan Long Polling

Aplikasi terintegrasi dengan Telegram Bot menggunakan mekanisme **Long Polling**.

Telegram Bot menyediakan command:

```text
/start
/stok
```

Command `/stok` digunakan Admin untuk melihat data stok produk melalui Telegram.

Selain itu, ketika Customer berhasil membuat pesanan, sistem dapat mengirimkan notifikasi order baru kepada Admin melalui Telegram Bot.

Implementasi Telegram menggunakan package:

```text
node-telegram-bot-api
```

dengan konfigurasi:

```text
polling: true
```

Dengan demikian, bot dapat menerima update dari Telegram menggunakan mekanisme Long Polling.

---

# 8. Penerapan DRY (Don't Repeat Yourself)

Prinsip DRY diterapkan dengan memisahkan business logic ke dalam folder `services`.

Contoh service yang digunakan:

```text
services/
├── product.service.js
├── order.service.js
└── gemini.service.js
```

Data produk tidak diambil menggunakan query database yang ditulis berulang pada setiap fitur.

Sebagai contoh, fungsi:

```js
productService.getAllProducts()
```

digunakan kembali untuk mendapatkan data produk.

Sedangkan proses pembuatan order dipusatkan pada:

```js
orderService.createOrder()
```

Fungsi tersebut digunakan oleh proses checkout sehingga logic validasi produk, pengecekan stok, pembuatan order, pembuatan order item, pengurangan stok, dan notifikasi tidak perlu ditulis berulang.

Arsitektur sederhananya:

```text
Web / Chat AI
      |
      v
Order Service
      |
      v
PostgreSQL
      |
      +---- orders
      |
      +---- order_items
```

Sedangkan pengambilan data produk:

```text
Web
 |
API
 |
Telegram Bot ----> Product Service ----> PostgreSQL
 |
Chat AI
```

Dengan pendekatan tersebut, perubahan business logic dapat dilakukan pada satu tempat dan digunakan kembali oleh beberapa fitur.

---

# 9. Kesimpulan

Berdasarkan pengembangan yang telah dilakukan, aplikasi telah memiliki fitur:

- Banyak data produk
- CRUD produk oleh Admin
- Login Customer dan Admin
- Role-based authorization
- Multiple product cart
- Multiple product order dalam satu transaksi
- Penyimpanan order menggunakan `orders` dan `order_items`
- Detail invoice
- Update status pesanan oleh Admin
- Telegram Bot
- Long Polling
- Command `/stok`
- Notifikasi order melalui Telegram
- Chat AI
- Reuse business logic
- Penerapan prinsip DRY
- Perbaikan tampilan aplikasi

Dengan demikian, aplikasi telah dikembangkan sesuai kebutuhan tugas Pertemuan 13.