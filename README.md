# Pengumuman Seleksi Berkas — Lab Fisika Listrik dan Magnet ITS

## Privasi dan waktu publikasi
Repository dan situs GitHub Pages ini bersifat publik. Penghitung waktu pada halaman hanya membatasi tampilan; itu bukan kontrol akses. `data.json` masih dapat diunduh langsung setelah diunggah, dan enkripsi berbasis NRP tidak aman untuk menyimpan hasil peserta sungguhan karena NRP dapat ditebak dan dicoba secara offline. Jangan unggah data hasil seleksi sebelum waktu pengumuman. Untuk privasi yang kuat, gunakan layanan dengan autentikasi dan pemeriksaan akses di server.

## Pengaturan halaman
Di `index.html`, objek `CONFIG` mengatur periode, waktu buka WIB, file data, panjang NRP, pesan peserta lolos, tautan grup, dan kontak panitia. Jadwal bawaan adalah 3 Januari 2027 pukul 19.00 WIB. Pastikan waktu dan kontak sudah benar sebelum membagikan tautan.

## Mengelola data
1. Buka `alamat-web/kelola.html` dan pilih file Excel pendaftar. File Excel dibaca di perangkat panitia saja; jangan unggah file Excel ke repository.
2. Atur status dan kode wawancara. Klik **Simpan Excel** untuk menyimpan arsip lokal.
3. Tepat saat pengumuman dibuka, centang **Buka pengumuman**, lalu klik **Buat data.json**.
4. Unggah `data.json` yang baru ke repository untuk menggantikan file lama. Situs membaca hasil dari file tersebut.

Halaman utama menunggu sampai waktu di `CONFIG.waktuBuka` sebelum mengizinkan pencarian, tetapi waktu di browser dapat diubah dan file publik dapat diambil langsung. Karena itu, jangan mengunggah file berisi hasil sebelum waktunya. Data saat ini adalah placeholder kosong.
