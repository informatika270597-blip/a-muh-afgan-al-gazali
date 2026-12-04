// Data produk & pengaturan toko
const NOMOR_WA = "62895803408610";

const KATEGORI = [
    { nama: "Pintu & Jendela", ikon: "🚪", info: "Pintu kamar mandi, sliding, jendela nako" },
    { nama: "Kanopi & Pagar", ikon: "🏠", info: "Kanopi, pagar, dan railing tangga" },
    { nama: "Etalase & Rak", ikon: "🗄️", info: "Etalase toko dan rak dapur" }
];

const PRODUK = [
    { id: 1, nama: "Pintu Kamar Mandi Aluminium", kategori: "Pintu & Jendela", harga: 850000, satuan: "unit", ikon: "🚪", unggulan: true,
      desc: "Pintu aluminium anti karat dan anti bocor, cocok untuk area basah.",
      spek: ["Profil aluminium tebal 1,2 mm", "Panel ACP anti air", "Termasuk kunci dan engsel"] },
    { id: 2, nama: "Jendela Nako Kaca", kategori: "Pintu & Jendela", harga: 1450000, satuan: "unit", ikon: "🪟", unggulan: false,
      desc: "Jendela nako dengan kaca bening 5 mm untuk sirkulasi udara maksimal.",
      spek: ["Kaca bening 5 mm", "Rangka powder coating", "Ukuran sesuai pesanan"] },
    { id: 3, nama: "Pintu Sliding 2 Daun", kategori: "Pintu & Jendela", harga: 3200000, satuan: "set", ikon: "🚪", unggulan: true,
      desc: "Pintu geser dua daun yang hemat ruang dan meluncur halus.",
      spek: ["Roda bearing halus", "Kaca tempered 8 mm", "Rel aluminium kokoh"] },
    { id: 4, nama: "Kanopi Aluminium Minimalis", kategori: "Kanopi & Pagar", harga: 450000, satuan: "m²", ikon: "🏠", unggulan: true,
      desc: "Kanopi ringan, tahan panas dan hujan, tampilan modern.",
      spek: ["Atap spandek / ACP", "Rangka hollow aluminium", "Garansi pengerjaan"] },
    { id: 5, nama: "Pagar Aluminium Minimalis", kategori: "Kanopi & Pagar", harga: 780000, satuan: "meter", ikon: "🧱", unggulan: false,
      desc: "Pagar rumah anti karat dengan motif lurus yang rapi.",
      spek: ["Anti karat", "Finishing powder coating", "Tinggi 1,2 m"] },
    { id: 6, nama: "Railing Tangga Aluminium", kategori: "Kanopi & Pagar", harga: 650000, satuan: "meter", ikon: "🪜", unggulan: true,
      desc: "Railing tangga kuat dan aman dengan desain bersih.",
      spek: ["Handrail bulat nyaman", "Tiang kokoh", "Cocok indoor dan outdoor"] },
    { id: 7, nama: "Etalase Kaca Aluminium", kategori: "Etalase & Rak", harga: 2750000, satuan: "unit", ikon: "🗄️", unggulan: false,
      desc: "Etalase toko dengan kaca bening, pintu geser, dan kunci.",
      spek: ["Kaca 5 mm", "Rak dalam 3 tingkat", "Pintu geser berkunci"] },
    { id: 8, nama: "Rak Dapur Aluminium", kategori: "Etalase & Rak", harga: 1900000, satuan: "meter", ikon: "🍽️", unggulan: false,
      desc: "Kitchen set aluminium tahan lembap, tidak lapuk dan tidak dimakan rayap.",
      spek: ["Tahan lembap", "Anti rayap", "Laci dan pintu sesuai desain"] }
];
