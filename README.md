# INAA SKINCARE ONLINE STORE

Website e-commerce statis untuk toko skincare **Inaa Skincare** yang dibangun menggunakan **HTML5, CSS3, dan Vanilla JavaScript**, serta siap dipublikasikan langsung melalui **GitHub Pages**.

## Identitas Toko
- **Nama Toko:** Inaa Skincare
- **WhatsApp:** [081256776788](https://wa.me/6281256776788)
- **Instagram:** [@inaaskincare](https://www.instagram.com/inaaskincare/)
- **Alamat:** Jl. Perintis Kemerdekaan

## Fitur Utama
1. **Beranda (`index.html`)**: Hero banner promosi, kategori skincare, produk terlaris, produk terbaru, produk diskon, dan testimoni pelanggan.
2. **Katalog Produk (`products.html`)**: 7 kategori lengkap (*Facial Wash, Toner, Serum, Moisturizer, Sunscreen, Masker Wajah, Paket Skincare*) dengan pencarian real-time dan filter kategori, merek, serta harga.
3. **Detail Produk (`product-detail.html`)**: Foto besar, deskripsi, manfaat utama, ukuran/varian, pengaturan jumlah, tombol Tambah ke Keranjang, dan Beli Sekarang.
4. **Keranjang Belanja (`cart.html`) & Wishlist (`wishlist.html`)**: Penyimpanan persisten menggunakan `localStorage`.
5. **Checkout WhatsApp (`checkout.html`)**: Formulir data pelanggan dengan pembuatan format ringkasan pesanan otomatis menuju WhatsApp Inaa Skincare.
6. **Login & Registrasi (`login.html`, `register.html`)**: Validasi formulir frontend dengan pemberitahuan keamanan mode demo.

## Catatan Foto Produk
Seluruh file gambar di dalam `assets/images/` saat ini menggunakan placeholder berlabel jelas sesuai masing-masing merek dan varian. Sebelum atau sesudah publikasi, Anda dapat mengganti file gambar di folder `assets/images/` dengan foto kemasan resmi dari merek terkait menggunakan nama file yang sama.

## Panduan Upload ke GitHub & Mengaktifkan GitHub Pages

1. **Buat Repository Baru di GitHub**
   - Buka [github.com](https://github.com) dan login ke akun Anda.
   - Klik tombol **New** (ikon `+` di pojok kanan atas -> **New repository**).
   - Beri nama repository, misalnya `inaa-skincare`, pilih **Public**, lalu klik **Create repository**.

2. **Upload Seluruh File Proyek**
   - Klik tautan **uploading an existing file** pada halaman repository baru Anda.
   - Ekstrak file ZIP proyek ini, lalu seret seluruh isi folder `inaa-skincare/` (termasuk `index.html`, folder `css/`, `js/`, `assets/`, `.nojekyll`, `404.html`, dll.) ke area upload GitHub.
   - Pastikan file `index.html` berada tepat di root (halaman utama) repository, bukan di dalam sub-folder tambahan.
   - Klik **Commit changes**.

3. **Aktifkan GitHub Pages**
   - Masuk ke tab **Settings** di repository GitHub Anda.
   - Pada menu sebelah kiri, klik **Pages**.
   - Di bagian **Build and deployment** -> **Source**, pilih **Deploy from a branch**.
   - Pilih branch `main` (atau `master`) dan folder `/ (root)`, lalu klik **Save**.
   - Tunggu 1–2 menit hingga tautan website aktif muncul di bagian atas halaman **Pages** (contoh: `https://username.github.io/inaa-skincare/`).
