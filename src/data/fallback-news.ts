import type { EditorialStat, FaqItem, MastheadMember, NewsArticle } from "@/types/news";

export const FALLBACK_ARTICLES: NewsArticle[] = [
  {
    id: 1001,
    slug: "zakat-fitrah-2027-besaran-waktu-cara-hitung",
    title: "Zakat Fitrah: Besaran, Waktu Bayar, dan Cara Hitungnya untuk Keluarga",
    excerpt:
      "Zakat fitrah sebesar 2,5 kg atau 3,5 liter beras per jiwa. Simak waktu membayar dan contoh hitungannya untuk keluarga.",
    url: "https://ekschool.id/2026/12/29/zakat-fitrah-2027-besaran-waktu-cara-hitung/",
    image: "https://ekschool.id/wp-content/uploads/2026/12/stok-beras-bulog-nataru.jpg",
    categories: ["Lifestyle", "News"],
    primaryCategory: "Lifestyle",
    filterBucket: "Lifestyle",
    publishedAt: "2026-12-29T19:40:00",
    author: "Redaksi Ekschool",
    readMinutes: 4,
  },
  {
    id: 1002,
    slug: "cara-memilih-takjil-aman-ramadan",
    title: "Cara Memilih Takjil yang Aman, Kenali Ciri Boraks hingga Pewarna Tekstil",
    excerpt:
      "Cara memilih takjil yang aman saat Ramadan: kenali ciri makanan berformalin, boraks, dan pewarna tekstil menurut BPOM.",
    url: "https://ekschool.id/2026/12/29/cara-memilih-takjil-aman-ramadan/",
    image: "https://ekschool.id/wp-content/uploads/2026/12/bahaya-minuman-manis.jpg",
    categories: ["Food", "News"],
    primaryCategory: "Food",
    filterBucket: "Food & Travel",
    publishedAt: "2026-12-29T19:20:00",
    author: "Redaksi Ekschool",
    readMinutes: 3,
  },
  {
    id: 1003,
    slug: "pola-tidur-saat-puasa-ramadan-pelajar",
    title: "Atur Pola Tidur saat Puasa, Ini Cara biar Nggak Ngantuk di Kelas",
    excerpt:
      "Pola tidur saat puasa berubah karena harus bangun sahur. Ini pembagian jam tidur dan tips agar tetap segar di sekolah.",
    url: "https://ekschool.id/2026/12/29/pola-tidur-saat-puasa-ramadan-pelajar/",
    image: "https://ekschool.id/wp-content/uploads/2026/12/kebutuhan-tidur-remaja.jpg",
    categories: ["School life", "News"],
    primaryCategory: "School life",
    filterBucket: "School Life",
    publishedAt: "2026-12-29T19:00:00",
    author: "Redaksi Ekschool",
    readMinutes: 4,
  },
  {
    id: 1004,
    slug: "hal-yang-membatalkan-puasa-ramadan",
    title: "8 Hal yang Membatalkan Puasa, Pelajar Perlu Tahu Sebelum Ramadan 2027",
    excerpt:
      "Ada delapan hal yang membatalkan puasa menurut kitab Fath al-Qarib. Kenali juga kondisi yang tidak membatalkannya.",
    url: "https://ekschool.id/2026/12/29/hal-yang-membatalkan-puasa-ramadan/",
    image: "https://ekschool.id/wp-content/uploads/2026/12/pola-minum-2-4-2-puasa.jpg",
    categories: ["Lifestyle", "News"],
    primaryCategory: "Lifestyle",
    filterBucket: "Lifestyle",
    publishedAt: "2026-12-29T18:40:00",
    author: "Redaksi Ekschool",
    readMinutes: 5,
  },
  {
    id: 1005,
    slug: "niat-puasa-ramadan-doa-buka-puasa",
    title: "Niat Puasa Ramadan dan Doa Buka Puasa, Lengkap Arab, Latin, dan Artinya",
    excerpt:
      "Bacaan niat puasa Ramadan dan doa buka puasa lengkap dengan tulisan Arab, latin, arti, serta waktu membacanya.",
    url: "https://ekschool.id/2026/12/29/niat-puasa-ramadan-doa-buka-puasa/",
    image: "https://ekschool.id/wp-content/uploads/2026/12/bulan-rajab-1448-h.jpg",
    categories: ["Lifestyle", "News"],
    primaryCategory: "Lifestyle",
    filterBucket: "Lifestyle",
    publishedAt: "2026-12-29T18:20:00",
    author: "Redaksi Ekschool",
    readMinutes: 3,
  },
  {
    id: 1006,
    slug: "jadwal-tka-2027-sd-smp-setelah-ramadan",
    title: "Jadwal TKA 2027 SD dan SMP Mepet Lebaran, Atur Belajar sejak Ramadan",
    excerpt:
      "Jadwal TKA 2027 untuk SD dan SMP di Jawa Barat jatuh tak lama setelah libur Lebaran. Ini cara mengatur belajar selama Ramadan.",
    url: "https://ekschool.id/2026/12/25/jadwal-tka-2027-sd-smp-setelah-ramadan/",
    image: "https://ekschool.id/wp-content/uploads/2026/12/jadwal-tka-2027-siswa.jpg",
    categories: ["School life", "News"],
    primaryCategory: "School life",
    filterBucket: "School Life",
    publishedAt: "2026-12-25T13:00:00",
    author: "Redaksi Ekschool",
    readMinutes: 4,
  },
  {
    id: 1007,
    slug: "sma-swasta-di-bandung-nilai-tka-tinggi-pilihan-lain",
    title: "Selain Aloysius, Ini 5 SMA Swasta di Bandung dengan Nilai TKA Tinggi",
    excerpt:
      "Lima SMA swasta di Bandung lain yang masuk 100 besar nilai TKA 2026 Jawa Barat, dari Bintang Mulia sampai Santa Angela.",
    url: "https://ekschool.id/2026/12/25/sma-swasta-di-bandung-nilai-tka-tinggi-pilihan-lain/",
    image:
      "https://ekschool.id/wp-content/uploads/2026/12/nilai-tka-sma-swasta-bandung-santa-angela.jpg",
    categories: ["High school", "School life", "News"],
    primaryCategory: "High school",
    filterBucket: "High School",
    publishedAt: "2026-12-25T12:30:00",
    author: "Redaksi Ekschool",
    readMinutes: 5,
  },
  {
    id: 1008,
    slug: "pembongkaran-teras-cihampelas-dihentikan-sementara-nataru",
    title: "Pembongkaran Teras Cihampelas Dihentikan Sementara Selama Libur Nataru",
    excerpt:
      "Pembongkaran Teras Cihampelas dihentikan sementara selama libur Nataru demi kenyamanan wisatawan. Simak jadwal dan rencana lanjutannya.",
    url: "https://ekschool.id/2026/12/25/pembongkaran-teras-cihampelas-dihentikan-sementara-nataru/",
    image: "https://ekschool.id/wp-content/uploads/2026/12/pembongkaran-teras-cihampelas.jpg",
    categories: ["News"],
    primaryCategory: "News",
    filterBucket: "News",
    publishedAt: "2026-12-25T12:00:00",
    author: "Redaksi Ekschool",
    readMinutes: 3,
  },
  {
    id: 1009,
    slug: "harga-pangan-jelang-ramadan-2027-jabar",
    title: "Harga Pangan Jelang Ramadan 2027 Diantisipasi, Jabar Siapkan Operasi Pasar",
    excerpt:
      "Pemda se-Jawa Barat mengantisipasi harga pangan jelang Ramadan 2027 karena waktunya berdekatan dengan Nataru. Ini langkahnya.",
    url: "https://ekschool.id/2026/12/25/harga-pangan-jelang-ramadan-2027-jabar/",
    image: "https://ekschool.id/wp-content/uploads/2026/12/harga-pangan-jelang-ramadan-2027.jpg",
    categories: ["News"],
    primaryCategory: "News",
    filterBucket: "News",
    publishedAt: "2026-12-25T11:30:00",
    author: "Redaksi Ekschool",
    readMinutes: 3,
  },
  {
    id: 1010,
    slug: "sekolah-swasta-di-bandung-sd-sampai-sma",
    title: "5 Sekolah Swasta di Bandung yang Punya Jenjang SD sampai SMA",
    excerpt:
      "Lima sekolah swasta di Bandung yang menyediakan jenjang SD sampai SMA dalam satu naungan, lengkap dengan alamat tiap jenjangnya.",
    url: "https://ekschool.id/2026/12/25/sekolah-swasta-di-bandung-sd-sampai-sma/",
    image:
      "https://ekschool.id/wp-content/uploads/2026/12/sekolah-swasta-di-bandung-sd-sampai-sma.jpg",
    categories: ["School life", "News"],
    primaryCategory: "School life",
    filterBucket: "School Life",
    publishedAt: "2026-12-25T11:00:00",
    author: "Redaksi Ekschool",
    readMinutes: 4,
  },
  {
    id: 1011,
    slug: "malam-tahun-baru-di-bandung-tidak-dipusatkan",
    title: "Malam Tahun Baru di Bandung Tidak Dipusatkan, Flyover Pasupati Bisa Ditutup",
    excerpt:
      "Malam tahun baru di Bandung tidak dipusatkan di satu titik. Simak aturan petasan, potensi penutupan Pasupati, dan nomor lapor darurat.",
    url: "https://ekschool.id/2026/12/25/malam-tahun-baru-di-bandung-tidak-dipusatkan/",
    image:
      "https://ekschool.id/wp-content/uploads/2026/12/malam-tahun-baru-di-bandung-pengamanan.jpg",
    categories: ["News"],
    primaryCategory: "News",
    filterBucket: "News",
    publishedAt: "2026-12-25T10:30:00",
    author: "Redaksi Ekschool",
    readMinutes: 3,
  },
  {
    id: 1012,
    slug: "lebaran-2027-berpotensi-beda-tanggal",
    title: "Awal Puasa Bisa Sama, Kenapa Lebaran 2027 Berpotensi Beda Tanggal?",
    excerpt:
      "Lebaran 2027 berpotensi beda tanggal meski awal puasanya diperkirakan sama. Ini penjelasan soal Ramadan 29 hari dan 30 hari.",
    url: "https://ekschool.id/2026/12/25/lebaran-2027-berpotensi-beda-tanggal/",
    image: "https://ekschool.id/wp-content/uploads/2026/12/lebaran-2027-sidang-isbat-syawal.jpg",
    categories: ["News"],
    primaryCategory: "News",
    filterBucket: "News",
    publishedAt: "2026-12-25T10:00:00",
    author: "Redaksi Ekschool",
    readMinutes: 4,
  },
  {
    id: 1013,
    slug: "sma-swasta-terbaik-di-bandung-nilai-tka-2026",
    title: "5 SMA Swasta Terbaik di Bandung Berdasarkan Nilai TKA 2026",
    excerpt:
      "Daftar 5 SMA swasta terbaik di Bandung berdasarkan rerata nilai TKA 2026, lengkap dengan alamat dan peringkatnya di Jawa Barat.",
    url: "https://ekschool.id/2026/12/25/sma-swasta-terbaik-di-bandung-nilai-tka-2026/",
    image:
      "https://ekschool.id/wp-content/uploads/2026/12/sma-swasta-terbaik-di-bandung-alfa-centauri.jpg",
    categories: ["High school", "School life", "News"],
    primaryCategory: "High school",
    filterBucket: "High School",
    publishedAt: "2026-12-25T09:30:00",
    author: "Redaksi Ekschool",
    readMinutes: 5,
  },
  {
    id: 1014,
    slug: "macet-lembang-libur-nataru-titik-rawan",
    title: "Antisipasi Macet Lembang saat Libur Nataru, Ini Titik Rawan dan Jadwal Puncaknya",
    excerpt:
      "Antisipasi macet Lembang saat libur Nataru. Cek titik rawan, jadwal puncak kunjungan, dan rencana sistem satu arah dari Polres Cimahi.",
    url: "https://ekschool.id/2026/12/25/macet-lembang-libur-nataru-titik-rawan/",
    image: "https://ekschool.id/wp-content/uploads/2026/12/macet-lembang-libur-nataru.jpg",
    categories: ["Travel", "News"],
    primaryCategory: "Travel",
    filterBucket: "Food & Travel",
    publishedAt: "2026-12-25T09:00:00",
    author: "Redaksi Ekschool",
    readMinutes: 3,
  },
  {
    id: 1015,
    slug: "sidang-isbat-ramadan-2027-cara-penetapan-awal-puasa",
    title: "Mengenal Sidang Isbat Ramadan 2027, Begini Cara Awal Puasa Ditetapkan",
    excerpt:
      "Apa itu sidang isbat Ramadan 2027? Simak tahapan, kriteria hilal MABIMS, dan alasan pemerintah belum menetapkan awal puasa 1448 H.",
    url: "https://ekschool.id/2026/12/25/sidang-isbat-ramadan-2027-cara-penetapan-awal-puasa/",
    image: "https://ekschool.id/wp-content/uploads/2026/12/sidang-isbat-ramadan.jpg",
    categories: ["News"],
    primaryCategory: "News",
    filterBucket: "News",
    publishedAt: "2026-12-25T08:30:00",
    author: "Redaksi Ekschool",
    readMinutes: 4,
  },
];

export const POPULAR_ARTICLES: NewsArticle[] = [
  {
    id: 2001,
    slug: "cara-agar-tidak-stres-saat-banyak-tugas-kuliah",
    title: "Cara Agar Tidak Stres Saat Banyak Tugas Kuliah",
    excerpt:
      "Tumpukan deadline tugas kuliah sering bikin kewalahan. Ini strategi manajemen waktu, jeda sehat, dan cara menjaga fokus biar kuliah tetap waras.",
    url: "https://ekschool.id/2023/11/20/cara-agar-tidak-stres-saat-banyak-tugas-kuliah/",
    image: "https://ekschool.id/wp-content/uploads/2023/09/laptop-3087585_1280.jpg",
    categories: ["Campuss", "School life"],
    primaryCategory: "Campuss",
    filterBucket: "School Life",
    publishedAt: "2023-11-20T10:00:00",
    author: "Redaksi Ekschool",
    readMinutes: 4,
    isPopular: true,
    rank: 1,
  },
  {
    id: 2002,
    slug: "noovoleum-perusahaan-rintisan-di-bandung-siap-beli-minyak-jelantah-warga",
    title: "Noovoleum, Perusahaan Rintisan di Bandung Siap Beli Minyak Jelantah Warga",
    excerpt:
      "Inovasi startup asal Bandung ini mengubah minyak jelantah rumah tangga jadi energi ramah lingkungan sekaligus memberi nilai tambah bagi warga.",
    url: "https://ekschool.id/2023/11/05/noovoleum-perusahaan-rintisan-di-bandung-siap-beli-minyak-jelantah-warga/",
    image:
      "https://ekschool.id/wp-content/uploads/2023/11/WhatsApp-Image-2023-11-05-at-10.18.30.jpeg",
    categories: ["News", "Bandung"],
    primaryCategory: "News",
    filterBucket: "News",
    publishedAt: "2023-11-05T10:18:00",
    author: "Redaksi Ekschool",
    readMinutes: 3,
    isPopular: true,
    rank: 2,
  },
  {
    id: 2003,
    slug: "berkenalan-dengan-panitia-jumaahan-komunitas-buku-di-bandung",
    title: "Berkenalan dengan Panitia Jumaahan, Komunitas Buku di Bandung",
    excerpt:
      "Pecinta buku di Bandung wajib melipir bareng Panitia Jumaahan — ruang kumpul santai buat bedah bacaan, tukar perspektif, dan cari teman baru.",
    url: "https://ekschool.id/2024/01/15/berkenalan-dengan-panitia-jumaahan-komunitas-buku-di-bandung/",
    image:
      "https://ekschool.id/wp-content/uploads/2024/01/169884095010-pecinta-buku-wajib-melipir-bareng-panitia-jumaahan-di-kedai-jante.jpeg",
    categories: ["Lifestyle", "Collaboration"],
    primaryCategory: "Lifestyle",
    filterBucket: "Lifestyle",
    publishedAt: "2024-01-15T14:00:00",
    author: "Redaksi Ekschool",
    readMinutes: 5,
    isPopular: true,
    rank: 3,
  },
  {
    id: 2004,
    slug: "lima-film-indonesia-yang-berlatar-masa-sma",
    title: "Lima Film Indonesia yang Berlatar Masa SMA",
    excerpt:
      "Dari kisah persahabatan sampai cinta monyet legendaris, ini deretan film Indonesia berlatar putih abu-abu yang selalu bikin nostalgia.",
    url: "https://ekschool.id/2023/02/22/lima-film-indonesia-yang-berlatar-masa-sma/",
    image: "https://ekschool.id/wp-content/uploads/2023/02/people-g5b177891f_1920.jpg",
    categories: ["Film", "Lifestyle"],
    primaryCategory: "Film",
    filterBucket: "Lifestyle",
    publishedAt: "2023-02-22T09:00:00",
    author: "Redaksi Ekschool",
    readMinutes: 4,
    isPopular: true,
    rank: 4,
  },
];

export const TRENDING_TAGS = [
  { label: "Pelajar", query: "pelajar" },
  { label: "Kota Bandung", query: "Bandung" },
  { label: "TKA 2027", query: "TKA" },
  { label: "Ramadan", query: "Ramadan" },
  { label: "SMA Swasta", query: "SMA" },
  { label: "Jawa Barat", query: "Jabar" },
  { label: "Lembang", query: "Lembang" },
];

export const EDITORIAL_STATS: EditorialStat[] = [
  {
    value: 454,
    suffix: "+",
    label: "BERITA NEWS",
    sublabel: "Update harian Bandung & nasional",
    bg: "#CF2B09",
  },
  {
    value: 99,
    suffix: "+",
    label: "LIFESTYLE",
    sublabel: "Gaya hidup, film & komunitas",
    bg: "#A52207",
  },
  {
    value: 82,
    suffix: "+",
    label: "SCHOOL LIFE",
    sublabel: "Tips belajar, SMA & asesmen",
    bg: "#7C1A06",
  },
  {
    value: 44,
    suffix: "+",
    label: "DUNIA KAMPUS",
    sublabel: "Kehidupan mahasiswa & beasiswa",
    bg: "#531104",
  },
];

export const MASTHEAD_MEMBERS: MastheadMember[] = [
  { role: "Dewan Redaksi", names: "Shofi Sulhidar" },
  { role: "Pemimpin Redaksi", names: "Wafi Wifqatillah" },
  { role: "Reporter & Content", names: "Fadly Nur Insani, Resha Sabilla Faruq" },
  { role: "Foto & Video", names: "Djuli Pamungkas, Fajri Achmad N. F." },
  { role: "Graphic Designer", names: "Rizki Bani Sabiq" },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apa itu Ekschool.id?",
    answer:
      "Ekschool.id adalah portal media informasi digital dan gaya hidup pelajar bertajuk 'Discover Your Space' yang menyajikan berita terkini, info sekolah menengah & kampus, beasiswa, hingga cerita komunitas dan budaya anak muda — khususnya di Bandung dan Jawa Barat.",
  },
  {
    question: "Rubrik apa saja yang ada di Ekschool.id?",
    answer:
      "Ekschool menghadirkan lima pilar konten utama: News (berita aktual Bandung & nasional), School Life (High School, Campus, dan Beasiswa), Lifestyle (kesehatan mental, film, musik, kuliner), Collaboration bersama komunitas, serta Photo Story.",
  },
  {
    question: "Bagaimana cara kolaborasi atau publikasi acara sekolah/kampus?",
    answer:
      "OSIS, BEM, ekstrakurikuler, maupun komunitas kreatif bisa mengajukan media partner atau liputan khusus melalui halaman Contact dan rubrik Collaboration di ekschool.id.",
  },
  {
    question: "Apakah pelajar & mahasiswa bisa ikut magang di redaksi?",
    answer:
      "Bisa banget! Ekschool membuka peluang melalui halaman Career & Internship untuk penulis, reporter muda, fotografer, videografer, hingga desainer grafis yang ingin belajar langsung di dunia media digital.",
  },
  {
    question: "Dari mana data berita di halaman ini diambil?",
    answer:
      "Seluruh headline, ringkasan, dan foto editorial pada halaman ini ditarik langsung dari kanal resmi ekschool.id dan setiap artikel terhubung ke publikasi aslinya di ekschool.id.",
  },
];
