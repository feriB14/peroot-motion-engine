import fs from "node:fs/promises";

const narration = [
  "Tahun 2026 datang dengan janji baru: teknologi makin pintar, pekerjaan makin cepat, dan hidup katanya akan semakin mudah.",
  "Namun bagi banyak pekerja, pagi tetap dimulai dengan alarm, perjalanan panjang, dan pikiran yang sudah penuh sebelum hari dimulai.",
  "Di layar komputer, daftar tugas menunggu. Pesan masuk terus berdatangan. Semua terasa mendesak, seolah dunia akan berhenti kalau kita terlambat membalas.",
  "Rapat dijadwalkan untuk membahas pekerjaan, lalu rapat berikutnya membahas pekerjaan yang belum sempat dikerjakan karena terlalu banyak rapat.",
  "Target bertambah setiap bulan. Tanggung jawab melebar ke mana-mana. Tetapi ketika pembicaraan sampai pada kenaikan gaji, jawabannya sering meminta kita bersabar.",
  "Sementara itu, harga kebutuhan tidak pernah ikut bersabar. Tagihan datang tepat waktu, biaya sekolah berjalan terus, dan dapur tetap harus mengepul setiap hari.",
  "Kita mendengar kecerdasan buatan akan mengubah dunia kerja. Ada yang takut kehilangan pekerjaan, ada yang sibuk belajar agar tidak tertinggal.",
  "Perusahaan menyebutnya efisiensi. Pekerja berharap efisiensi juga berarti waktu istirahat, pembagian tugas yang masuk akal, dan penghargaan yang layak.",
  "Sayangnya, teknologi kadang hanya membuat pekerjaan selesai lebih cepat, lalu menghadirkan pekerjaan baru dengan tenggat yang lebih dekat.",
  "Di tengah semua itu, kita belajar tersenyum saat ditanya kabar. Jawabannya selalu baik, meski kepala sedang menghitung sisa tenaga dan isi rekening.",
  "Kita bukan mesin yang bisa terus menyala. Ada keluarga yang menunggu, tubuh yang perlu pulih, dan mimpi pribadi yang tidak boleh selamanya ditunda.",
  "Bekerja keras memang penting. Tetapi bekerja tanpa batas bukan bukti kesetiaan, dan kelelahan bukan medali yang harus dibanggakan.",
  "Tahun ini, mungkin kita perlu berani menetapkan batas. Menyelesaikan tugas dengan baik, tanpa menyerahkan seluruh hidup kepada pekerjaan.",
  "Kita juga perlu terus belajar. Bukan untuk mengejar setiap tren, melainkan agar punya pilihan, kemampuan, dan keberanian menghadapi perubahan.",
  "Semoga tempat kerja menjadi ruang untuk tumbuh, bukan tempat orang perlahan kehilangan dirinya demi angka yang terus naik.",
  "Karena pada akhirnya, keberhasilan bukan hanya tentang berapa banyak target yang tercapai. Keberhasilan juga tentang apakah kita masih punya waktu untuk hidup."
];

const wordCount = narration.join(" ").trim().split(/\\s+/).length;
if (narration.length !== 16 || wordCount < 260 || wordCount > 330) {
  throw new Error(`Naskah tidak lolos validasi: ${narration.length} segmen, ${wordCount} kata.`);
}

const project = {
  id: "peroot-work-anxiety-2026",
  title: "Tahun 2026: Bekerja untuk Hidup, Bukan Kehilangan Hidup",
  theme: "Keresahan pekerjaan di tahun 2026",
  format: "portrait",
  visualStyle: "2d-cartoon",
  fps: 30,
  narration
};

await fs.mkdir("projects", { recursive: true });
await fs.writeFile("projects/active.json", JSON.stringify(project, null, 2) + "\\n");
console.log("Naskah buatan PERoot berhasil disiapkan.");
console.log("Segmen:", narration.length);
console.log("Jumlah kata:", wordCount);
console.log("Target durasi: minimal 2 menit.");
