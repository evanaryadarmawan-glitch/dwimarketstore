# Panduan Menjalankan DWI Marketplace

Situs ini terdiri dari file HTML statis + Firebase (Firestore untuk data, Authentication untuk login admin). Tidak perlu server backend sendiri.

## Isi folder
- `index.html` — situs publik (beranda, katalog, detail produk, layanan). **Tidak ada tombol/menu admin di sini.**
- `admin.html` — panel admin. **Sengaja tidak ditautkan dari `index.html`.** Simpan URL-nya (mis. `namadomainanda.com/admin.html`) secara pribadi.
- `firebase-config.js` — satu tempat untuk konfigurasi Firebase, dipakai kedua halaman.
- `styles.css` — tema warna putih & biru, dipakai kedua halaman.
- `favicon.svg` — ikon tab browser bertema gear + jarum.

## Langkah setup (sekali saja)

1. **Buat proyek Firebase** — buka https://console.firebase.google.com, klik "Add project", ikuti langkahnya (gratis).
2. **Daftarkan aplikasi web** — di dashboard proyek klik ikon `</>`, beri nama app, lalu salin objek `firebaseConfig` yang muncul.
3. **Tempel konfigurasi** — buka `firebase-config.js`, ganti semua nilai `GANTI_DENGAN_...` dengan hasil salinan di langkah 2.
4. **Aktifkan Firestore** — menu **Build → Firestore Database → Create database** → pilih mode *production* → pilih region terdekat (mis. asia-southeast2/Jakarta).
5. **Atur Firestore Rules** — tab **Rules**, ganti isinya dengan:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read: if true;
         allow write: if request.auth != null;
       }
     }
   }
   ```
   Ini membuat data toko bisa dibaca semua pengunjung, tapi hanya bisa diubah oleh admin yang sudah login.
6. **Aktifkan login admin** — menu **Build → Authentication → Get started** → tab **Sign-in method** → aktifkan **Email/Password** → tab **Users** → **Add user**, isi email & kata sandi admin Anda.
7. **Isi data awal** — buka `admin.html` di browser, login dengan akun dari langkah 6, lalu tambahkan kategori dan produk lewat tab **Kategori** dan **Produk**. Isi juga tab **Pengaturan** (nomor layanan, alamat, dll).

## Menjalankan / deploy

- **Coba lokal:** karena halaman memakai `type="module"`, buka lewat local server (bukan langsung double-click file), misalnya jalankan `npx serve .` di folder ini, lalu buka `http://localhost:3000`.
- **Online (disarankan):** deploy folder ini ke layanan hosting statis apa pun, misalnya:
  - **Firebase Hosting** (paling menyatu): install `firebase-tools`, `firebase init hosting`, `firebase deploy`.
  - **Netlify** atau **Vercel**: drag-and-drop folder ini ke dashboard mereka.
- Setelah online, `index.html` bisa diakses publik, sementara `admin.html` dibuka lewat URL langsung (mis. `https://situsanda.com/admin.html`) dari perangkat mana pun — datanya otomatis sinkron karena semuanya membaca/menulis ke Firestore yang sama.

## Catatan tentang foto produk

Foto diunggah lewat panel admin disimpan sebagai data gambar langsung di dokumen Firestore (base64), maksimal 4 foto per produk. Ini praktis untuk mulai, tapi Firestore membatasi ukuran 1 dokumen ~1MB — jadi gunakan foto berukuran kecil/terkompresi. Untuk katalog besar dengan banyak foto beresolusi tinggi, pertimbangkan migrasi ke **Firebase Storage** di kemudian hari (saya bisa bantu kalau sudah siap ke tahap itu).

## Mengganti/menghapus admin
Buka **Firebase Console → Authentication → Users** — tambah, ubah kata sandi, atau hapus akun admin dari sana. Perubahan langsung berlaku di `admin.html`.
