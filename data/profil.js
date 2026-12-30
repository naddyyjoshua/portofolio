// ===== EDIT DI SINI: semua isi web ada di file ini =====
export const profil = {
  nama: "Sabhna Nadya Ahmad",
  panggilan: "Sabhna",
  peran: ["Mahasiswi Teknologi Informasi", "Senang eksplor hal-hal baru", "Setiap pengalaman menyimpan banyak cerita"],
  tagline: "A lovely soul, a curious mind, and a heart full of dreams.",
  tentang: [
    "Hai, aku Sabhna! Mahasiswi Teknologi Informasi yang punya banyak rasa penasaran dan selalu tertarik mencoba hal baru. Mulai dari dunia teknologi, desain, sampai berbagai kegiatan di luar perkuliahan",
    "Suka mengeksplorasi ide, menikmati proses mencoba, membuat kesalahan, mengembangkan kemampuan melalui berbagai proyek dan pengalaman.",
    "Aku juga aktif berorganisasi. Dari sana aku belajar kerja bareng, berani menyampaikan pendapat, dan menuntaskan tanggung jawab.",
  ],
  lokasi: "Semarang, Jawa Tengah",
  foto: "/sabhnaa.jpg", 


  
  suka: [
    { judul: "Web & Interface", isi: "Merancang tampilan website yang menarik, cantik, responsif, nyaman digunakan", rinci: "Mengembangkan website dengan memadukan desain dan teknologi." },
    { judul: "Data & Technology", isi: "Belajar mengolah data dan mengembangkan sistem berbasis teknologi", rinci: "Belajar mengolah, menganalisis, dan menyelesaikan masalah dengan data. Membangun logika pemrograman." },
    { judul: "Organization & Teamwork", isi: "Senang bekerja tim dan mengembangkan diri melalui kreativitas dan kolaborasi", rinci: "Pernah menjadi Anggota PDD, Ketua Divisi, Ketua tim kelompok." },
  ],

  
  keahlian: {
    Coding: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "PHP", "Laravel", "Python", "Bootstrap", "MySQL", "MariaDB", "Git", "GitHub", "VS Code", "Docker"],
    "Umum & kreatif": ["Word", "Excel", "PowerPoint", "Canva", "CapCut", "Figma", "Public Speaking", "Komunikasi", "Kepemimpinan", "Kerja Tim", "Manajemen Waktu"],
  },

  proyek: [
    { judul: "Katalog Fast Feast", deskripsi: "Web katalog makanan cepat saji karya kelompok. Menjadi ketua tim dan mengerjakan navbar serta bagian hero.", gambar: "/proyek/katalog.jpg", tag: ["HTML", "CSS", "Git", "GitHub"], link: "https://github.com/naddyyjoshua/katalog-fast-food" },
    { judul: "Prediksi Performa Siswa", deskripsi: "Proyek kelompok Machine Learning: web untuk memprediksi kelulusan siswa di mata pelajaran Matematika.", gambar: "/proyek/prediksi.jpg", tag: ["Python", "HTML"], link: "https://github.com/alvianitanr/tugas-ml_kelompok-pendidikan" },
    { judul: "AlfaStock", deskripsi: "Aplikasi stok barang dan manajemen stok pada toko. Tampilan Next.js tersambung ke API FastAPI dengan login JWT.", gambar: "/proyek/alfastock.png", link: "https://github.com/naddyyjoshua/Tugas-Akhir-IS", tag: ["Next.js", "Python", "FastAPI", "SQLite"] },
    { judul: "Prediksi Permintaan Telur", deskripsi: "Web memprediksi permintaan telur harian dengan Random Forest pada kandang ayam petelur.", gambar: "/proyek/telurr.png", link: "https://github.com/naddyyjoshua/prediksi-permintaan-telur", tag: ["Python", "Streamlit"] },
    { judul: "My Notes", deskripsi: "Aplikasi catatan di HP dengan daftar akun, login, editor catatan, dan profil.", gambar: "/proyek/mynotes.png", link: "https://github.com/naddyyjoshua/uas-mynotes", tag: ["Flutter", "Dart", "SQLite"] },
    { judul: "Inventaris Aset BMN", deskripsi: "Sistem inventaris aset dan ruangan dengan login dan hak akses admin.", gambar: "/proyek/bmn.png", link: "https://github.com/hidayatulkarimah487-cpu/tugas_web_bmn", tag: ["Laravel", "PHP"] },
    { judul: "Travel Aja", deskripsi: "Web perjalanan wisata: destinasi, paket, hotel, voucher, pembayaran, dan halaman admin.", gambar: "/proyek/travel.png", link: "https://github.com/naddyyjoshua/travel-aja", tag: ["PHP", "HTML", "CSS", "MySQL"] },
  ],

  // Taruh fotonya di public/sertifikat/, lalu isi gambar: "/sertifikat/hki.jpg" dst.
  sertifikat: [
    { judul: "Sertifikat Hak Cipta", penerbit: "DJKI", tahun: "2025", gambar: "/sertifikat/hakcipta.jpg" },
    { judul: "Kakak Asuh PBAK Universitas", penerbit: "UIN Salatiga", tahun: "2026", gambar: "/sertifikat/kasuhuniv.jpg" },
    { judul: "Kakak Asuh PBAK Fakultas", penerbit: "Fakultas Sains dan Teknologi", tahun: "2026", gambar: "/sertifikat/kasuhfakul.jpg" },
  ],

  // Link playlist Spotify (ganti kalau mau playlist lain)
  spotify: "https://open.spotify.com/playlist/1OKqoXmwfiUAMjRmUCCLSn",

  spotifyNama: "rinjani",
  spotifyJumlah: "87 lagu",
  // Sampul playlist. Biar muncul tanpa internet: simpan gambarnya jadi public/playlist.jpg lalu isi "/playlist.jpg"
  spotifySampul: "https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da84fd8743bcd165861491caedbe",

  // Urut dari yang paling lama
  pendidikan: [
    { waktu: "2010 - 2012", judul: "TK Muslimat NU 15", cerita: "Kota Malang" },
    { waktu: "2012 - 2017", judul: "SDN 03 Asrikaton", cerita: "Kabupaten Malang" },
    { waktu: "2017 - 2018", judul: "SDN 02 Bojonegoro", cerita: "Kabupaten Temanggung" },
    { waktu: "2018 - 2021", judul: "SMPN 01 Parakan", cerita: "Kabupaten Temanggung" },
    { waktu: "2021 - 2024", judul: "SMAS Plus Al-Wahid", cerita: "Kabupaten Tasikmalaya" },
    { waktu: "2024 - Sekarang", judul: "UIN Salatiga", cerita: "S1 Teknologi Informasi, Fakultas Sains dan Teknologi" },
  ],

  // Foto kegiatan: taruh di public/galeri/
  // 10 pigura. Bentuk potret/landscape menyesuaikan fotomu otomatis. Isi: "/galeri/1.jpg"
  galeri: ["/galeri/ft 1.jpg", "/galeri/ft 2.jpg", "/galeri/ft 3.jpg", "/galeri/ft 4.jpg", "/galeri/ft 5.jpg", "/galeri/ft 6.jpg", "/galeri/ft 7.jpg", "/galeri/ft 8.jpg", "/galeri/ft 9.jpg", "/galeri/ft 10.jpg"],

  // jenis boleh apa saja ("SMA", "Organisasi", ...): tombol pilihannya muncul otomatis
  pengalaman: [
    { jenis: "Organisasi", waktu: "2022 - 2023", judul: "Pramuka", tempat: "SMAS Plus Al-Wahid", cerita: "Divisi Publikasi, Dekorasi, dan Dokumentasi" },
    { jenis: "Organisasi", waktu: "2022 - 2023", judul: "OSIS", tempat: "SMAS Plus Al-Wahid", cerita: "Koordinator Seksi Bidang 9 Komunikasi Bahasa Inggris" },
    { jenis: "Organisasi", waktu: "2024 - Sekarang", judul: "AMSAW", tempat: "Kota Semarang", cerita: "Bendahara dan anggota AMSAW" },
    { jenis: "Organisasi", waktu: "2025", judul: "HMPS Teknologi Informasi", tempat: "UIN Salatiga", cerita: "Anggota Divisi Media dan Informasi" },
    { jenis: "Kepanitiaan", waktu: "2026", judul: "Kakak Asuh PBAK Universitas", tempat: "UIN Salatiga", cerita: "Kakak asuh kelompok 136. Sangat seru dan menambah pengalaman!" },
    { jenis: "Kepanitiaan", waktu: "2026", judul: "Kakak Asuh PBAK Fakultas", tempat: "UIN Salatiga", cerita: "Kakak asuh kelompok 136. Sangat seru dan menambah pengalaman!" },
    { jenis: "Kepanitiaan", waktu: "2025", judul: "IntechNite", tempat: "Taman Kota Salatiga", cerita: "Panitia Divisi Media dan Informasi" },
    { jenis: "Kepanitiaan", waktu: "2025", judul: "IntechFest", tempat: "UIN Salatiga", cerita: "Panitia Divisi Media dan Informasi" },
  ],

  
  sosial: {
    whatsapp: "6282329701784",
    email: "nadyasabhna@gmail.com",
    instagram: "sabhnaadyy", 
    github: "naddyyjoshua",
    discord: "chocolatodyy",
  },
};
