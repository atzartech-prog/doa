# 🕌 DoaOnWeb - Kumpulan 100 Doa Islami & Artinya

**DoaOnWeb** adalah aplikasi web luring (*offline-friendly*) premium yang dirancang untuk menampilkan, mengelompokkan, dan merapikan 100 doa harian Islami beserta teks Arab, Latin, terjemahan Indonesia, dan rujukan sumbernya. 

Aplikasi ini menggunakan basis data yang diekstraksi langsung dari berkas [doa.txt](file:///data/data/com.termux/files/home/storage/downloads/doaonweb/doa.txt) di perangkat Anda. Dibuat menggunakan arsitektur web modern murni (HTML5, CSS3, dan JavaScript ES6) yang dapat dijalankan secara instan hanya dengan mengeklik dua kali berkas `index.html` tanpa memerlukan instalasi server atau koneksi internet (*zero CORS block*).

---

## ✨ Fitur-Fitur Premium

1.  **Desain Estetik & Mewah (Emerald & Gold Theme):**
    *   Mengadopsi skema warna hijau zamrud (*emerald green*) khas Islami yang dipadukan dengan aksen emas hangat dan gaya visual *glassmorphism* modern.
2.  **Mode Gelap & Terang Dinamis:**
    *   Mendukung pergantian tema gelap (*Dark Mode*) dan terang (*Light Mode*) yang nyaman di mata, lengkap dengan penyimpanan otomatis preferensi di perangkat (*LocalStorage*).
3.  **Kategori Doa Dinamis:**
    *   Menyaring 100 doa ke dalam kategori rapi sesuai isi berkas sumber:
        *   Kawanan Utama
        *   Doa Perlindungan & Keamanan
        *   Doa Taubat, Ampunan, & Istighfar
        *   Doa Rezeki, Kecukupan, & Urusan Dunia
        *   Doa Keluarga, Jodoh, & Keturunan
        *   Keteguhan Jiwa, Hidayah, & Akhir yang Baik
        *   Doa Keseharian & Etika
4.  **Sistem Pencarian Cepat & Pengurutan:**
    *   Pencarian instan berdasarkan judul doa, lafadz latin, arti, maupun sumber rujukan. Pengurutan doa bisa diatur secara numerik (1-100), urutan terbalik (100-1), maupun alfabetik (A-Z).
5.  **Pengatur Ukuran Font Arab:**
    *   Slider responsif untuk memperbesar atau memperkecil teks Arab di dalam modal detail doa agar mudah dibaca oleh semua kalangan usia.
6.  **Sistem Favorit Lokal:**
    *   Beri tanda bintang pada doa pilihan Anda untuk menyimpannya ke tab *Doa Favorit* agar mudah diakses kembali kapan saja.
7.  **Salin & Bagikan Sosial Media:**
    *   Salin teks doa berformat rapi (lengkap dengan teks Arab, Latin, dan arti) ke clipboard atau bagikan langsung ke media sosial seperti WhatsApp atau Telegram via Web Share API.
8.  **Dikte Suara Terjemahan (TTS):**
    *   Membacakan judul dan terjemahan doa secara otomatis dalam bahasa Indonesia yang fasih memanfaatkan teknologi Web Speech API bawaan peramban.
9.  **Tasbih Digital Terintegrasi:**
    *   Fitur penghitung tasbih (*tasbih clicker*) digital yang elegan, dilengkapi dengan suara ketukan prosedural (Web Audio API) yang bekerja luring, target putaran khusus (3, 7, 33, 100, bebas), dan reset instan.
10. **Doa Acak Hari Ini (Random Widget):**
    *   Menampilkan widget doa harian pilihan secara acak di dashboard untuk sarana pengingat rohani baru setiap harinya.

---

## 📂 Struktur Berkas Proyek

```text
doaonweb/
├── index.html          # Halaman beranda utama dan kerangka antarmuka pengguna
├── css/
│   └── style.css       # Pengaturan tata letak CSS responsif, tema dinamis, & visual
├── js/
│   ├── data.js         # Berkas basis data 100 doa yang telah diurai (auto-parsed)
│   └── app.js          # Logika aplikasi (Filter, Pencarian, Favorit, TTS, & Tasbih)
├── doa.txt             # Berkas dokumen teks sumber 100 doa asli
└── README.md           # Panduan dokumentasi lengkap aplikasi (berkas ini)
```

---

## 🚀 Cara Menjalankan Aplikasi

1.  Buka direktori [doaonweb](file:///data/data/com.termux/files/home/storage/downloads/doaonweb/) di dalam ponsel Anda.
2.  Buka berkas **[index.html](file:///data/data/com.termux/files/home/storage/downloads/doaonweb/index.html)** menggunakan browser modern apa pun (Chrome, Firefox, Safari, Samsung Internet, Edge).
3.  Aplikasi langsung berjalan sepenuhnya luring dan aman dari hambatan kebijakan CORS browser karena semua data terintegrasi secara modular!
