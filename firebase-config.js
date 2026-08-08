// =====================================================================
// KONFIGURASI FIREBASE — WAJIB DIISI SEBELUM SITUS BISA SINKRON
// =====================================================================
// 1. Buka https://console.firebase.google.com -> buat proyek baru (gratis).
// 2. Di dalam proyek: klik ikon "</>" (Add app -> Web) untuk mendaftarkan
//    situs ini, lalu salin objek "firebaseConfig" yang muncul ke bawah ini.
// 3. Aktifkan Firestore Database: menu "Build -> Firestore Database" ->
//    "Create database" -> mode production -> pilih region terdekat.
// 4. Aktifkan login admin: menu "Build -> Authentication" -> tab "Sign-in
//    method" -> aktifkan "Email/Password" -> tab "Users" -> "Add user"
//    (buat 1 akun email+password khusus admin toko).
// 5. Atur rules Firestore (menu Firestore -> Rules) supaya hanya admin
//    yang login yang bisa menulis data, tapi semua orang bisa membaca:
//
//    rules_version = '2';
//    service cloud.firestore {
//      match /databases/{database}/documents {
//        match /{document=**} {
//          allow read: if true;
//          allow write: if request.auth != null;
//        }
//      }
//    }
//
// Setelah 5 langkah di atas selesai, ganti nilai-nilai di bawah ini
// dengan milik proyek Anda sendiri (JANGAN pakai punya orang lain).
// =====================================================================

export const firebaseConfig = {
  apiKey: "AIzaSyDHOYgxv8Q8fQM-ZEuwXU3bE4pOnnuFd2I",
  authDomain: "dwi-market.firebaseapp.com",
  projectId: "dwi-market",
  storageBucket: "dwi-market.firebasestorage.app",
  messagingSenderId: "809090602290",
  appId: "1:809090602290:web:a045cd8b08f4dfd63f732b",
  measurementId: "G-1M2WDGJ9TC"
};
