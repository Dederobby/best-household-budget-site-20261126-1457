// DompetKeluarga — data anggaran Keluarga Prasetyo, Jakarta.
// Semua angka di situs ini dihitung dari daftar transaksi di bawah:
// total pemasukan, pengeluaran per kategori, dan tabungan adalah jumlah
// dari transaksi — bukan angka yang diketik terpisah. Satu keluarga,
// 4 orang (Budi, Sari, Dina, Andi), November 2026 sebagai bulan berjalan.

export const HOUSEHOLD = {
  name: 'Keluarga Prasetyo',
  members: 'Budi, Sari, Dina (13) & Andi (9)',
  city: 'Jakarta Timur',
  currency: 'IDR',
};

export const CATEGORIES = [
  { id: 'makanan', label: 'Makanan & Dapur', color: '#2f7d4f', icon: '🍲' },
  { id: 'transport', label: 'Transportasi', color: '#2563eb', icon: '🛵' },
  { id: 'rumah', label: 'Rumah & Utilitas', color: '#b45309', icon: '🏠' },
  { id: 'pendidikan', label: 'Pendidikan', color: '#7c3aed', icon: '🎒' },
  { id: 'kesehatan', label: 'Kesehatan', color: '#dc2626', icon: '💊' },
  { id: 'hiburan', label: 'Hiburan & Makan Luar', color: '#db2777', icon: '🎬' },
  { id: 'pakaian', label: 'Pakaian & Lainnya', color: '#0891b2', icon: '👕' },
  { id: 'cicilan', label: 'Cicilan Motor', color: '#475569', icon: '🔑' },
];

export const MONTHS = [
  { id: '2026-10', label: 'Oktober 2026', note: '' },
  { id: '2026-11', label: 'November 2026', note: 'Bulan berjalan' },
  { id: '2026-12', label: 'Desember 2026', note: 'Rencana' },
];

// Anggaran per kategori, per bulan (rupiah).
export const BUDGETS = {
  '2026-10': { makanan: 4500000, transport: 2000000, rumah: 1800000, pendidikan: 2500000, kesehatan: 800000, hiburan: 1200000, pakaian: 900000, cicilan: 1250000 },
  '2026-11': { makanan: 4500000, transport: 2000000, rumah: 1800000, pendidikan: 2500000, kesehatan: 800000, hiburan: 1200000, pakaian: 900000, cicilan: 1250000 },
  '2026-12': { makanan: 4800000, transport: 2100000, rumah: 1900000, pendidikan: 2500000, kesehatan: 800000, hiburan: 1500000, pakaian: 1200000, cicilan: 1250000 },
};

// Transaksi: { tgl, ket, kat, jumlah, tipe: 'masuk' | 'keluar' }.
// Jumlah per kategori sama persis dengan total yang ditampilkan di Anggaran.
export const TRANSACTIONS = {
  '2026-11': [
    { tgl: '01 Nov', ket: 'Gaji Budi (ayah)', kat: null, jumlah: 12500000, tipe: 'masuk' },
    { tgl: '01 Nov', ket: 'Gaji Sari (ibu)', kat: null, jumlah: 4500000, tipe: 'masuk' },
    { tgl: '02 Nov', ket: 'Belanja bulanan Super Indo', kat: 'makanan', jumlah: 1150000, tipe: 'keluar' },
    { tgl: '03 Nov', ket: 'Bensin Pertalite', kat: 'transport', jumlah: 150000, tipe: 'keluar' },
    { tgl: '04 Nov', ket: 'SPP Dina (SMP)', kat: 'pendidikan', jumlah: 1200000, tipe: 'keluar' },
    { tgl: '05 Nov', ket: 'Listrik PLN', kat: 'rumah', jumlah: 425000, tipe: 'keluar' },
    { tgl: '06 Nov', ket: 'Pasar tradisional', kat: 'makanan', jumlah: 320000, tipe: 'keluar' },
    { tgl: '06 Nov', ket: 'SPP Andi (SD)', kat: 'pendidikan', jumlah: 650000, tipe: 'keluar' },
    { tgl: '07 Nov', ket: 'Bensin Pertalite', kat: 'transport', jumlah: 150000, tipe: 'keluar' },
    { tgl: '08 Nov', ket: 'Makan luar keluarga', kat: 'hiburan', jumlah: 285000, tipe: 'keluar' },
    { tgl: '08 Nov', ket: 'Dokter gigi Andi', kat: 'kesehatan', jumlah: 350000, tipe: 'keluar' },
    { tgl: '09 Nov', ket: 'Belanja mingguan', kat: 'makanan', jumlah: 480000, tipe: 'keluar' },
    { tgl: '10 Nov', ket: 'Air PDAM', kat: 'rumah', jumlah: 185000, tipe: 'keluar' },
    { tgl: '10 Nov', ket: 'Cicilan motor Honda Beat', kat: 'cicilan', jumlah: 1250000, tipe: 'keluar' },
    { tgl: '11 Nov', ket: 'Tol & parkir', kat: 'transport', jumlah: 180000, tipe: 'keluar' },
    { tgl: '12 Nov', ket: 'Internet IndiHome', kat: 'rumah', jumlah: 385000, tipe: 'keluar' },
    { tgl: '13 Nov', ket: 'Belanja mingguan', kat: 'makanan', jumlah: 510000, tipe: 'keluar' },
    { tgl: '14 Nov', ket: 'Gojek ke kantor', kat: 'transport', jumlah: 210000, tipe: 'keluar' },
    { tgl: '15 Nov', ket: 'Usaha sampingan Sari', kat: null, jumlah: 2000000, tipe: 'masuk' },
    { tgl: '15 Nov', ket: 'Iuran RT & kebersihan', kat: 'rumah', jumlah: 150000, tipe: 'keluar' },
    { tgl: '15 Nov', ket: 'Nonton bioskop', kat: 'hiburan', jumlah: 240000, tipe: 'keluar' },
    { tgl: '16 Nov', ket: 'Sayur & buah pasar', kat: 'makanan', jumlah: 290000, tipe: 'keluar' },
    { tgl: '17 Nov', ket: 'Les matematika Dina', kat: 'pendidikan', jumlah: 350000, tipe: 'keluar' },
    { tgl: '18 Nov', ket: 'Bensin Pertalite', kat: 'transport', jumlah: 160000, tipe: 'keluar' },
    { tgl: '19 Nov', ket: 'Gas LPG 2 tabung', kat: 'rumah', jumlah: 260000, tipe: 'keluar' },
    { tgl: '20 Nov', ket: 'Belanja mingguan', kat: 'makanan', jumlah: 465000, tipe: 'keluar' },
    { tgl: '20 Nov', ket: 'Baju anak', kat: 'pakaian', jumlah: 420000, tipe: 'keluar' },
    { tgl: '21 Nov', ket: 'Servis motor ringan', kat: 'transport', jumlah: 420000, tipe: 'keluar' },
    { tgl: '21 Nov', ket: 'Jajan anak-anak', kat: 'hiburan', jumlah: 175000, tipe: 'keluar' },
    { tgl: '22 Nov', ket: 'Obat & vitamin', kat: 'kesehatan', jumlah: 180000, tipe: 'keluar' },
    { tgl: '23 Nov', ket: 'Sepatu sekolah Andi', kat: 'pakaian', jumlah: 330000, tipe: 'keluar' },
    { tgl: '24 Nov', ket: 'Beras 25 kg', kat: 'makanan', jumlah: 385000, tipe: 'keluar' },
    { tgl: '24 Nov', ket: 'Gojek / Grab', kat: 'transport', jumlah: 190000, tipe: 'keluar' },
    { tgl: '25 Nov', ket: 'Periksa ke puskesmas', kat: 'kesehatan', jumlah: 120000, tipe: 'keluar' },
    { tgl: '26 Nov', ket: 'Pulsa & token listrik', kat: 'rumah', jumlah: 245000, tipe: 'keluar' },
    { tgl: '27 Nov', ket: 'Belanja mingguan', kat: 'makanan', jumlah: 600000, tipe: 'keluar' },
    { tgl: '27 Nov', ket: 'Buku & alat tulis', kat: 'pendidikan', jumlah: 200000, tipe: 'keluar' },
    { tgl: '28 Nov', ket: 'Bensin Pertalite', kat: 'transport', jumlah: 140000, tipe: 'keluar' },
    { tgl: '29 Nov', ket: 'Tol & parkir', kat: 'transport', jumlah: 200000, tipe: 'keluar' },
    { tgl: '29 Nov', ket: 'Makan luar akhir pekan', kat: 'hiburan', jumlah: 400000, tipe: 'keluar' },
  ],
  '2026-10': [
    { tgl: '01 Okt', ket: 'Gaji Budi (ayah)', kat: null, jumlah: 12500000, tipe: 'masuk' },
    { tgl: '01 Okt', ket: 'Gaji Sari (ibu)', kat: null, jumlah: 4500000, tipe: 'masuk' },
    { tgl: '02 Okt', ket: 'Belanja bulanan', kat: 'makanan', jumlah: 1200000, tipe: 'keluar' },
    { tgl: '03 Okt', ket: 'Bensin & tol', kat: 'transport', jumlah: 400000, tipe: 'keluar' },
    { tgl: '04 Okt', ket: 'SPP Dina (SMP)', kat: 'pendidikan', jumlah: 1200000, tipe: 'keluar' },
    { tgl: '05 Okt', ket: 'Listrik PLN', kat: 'rumah', jumlah: 440000, tipe: 'keluar' },
    { tgl: '06 Okt', ket: 'SPP Andi (SD)', kat: 'pendidikan', jumlah: 650000, tipe: 'keluar' },
    { tgl: '07 Okt', ket: 'Pasar tradisional', kat: 'makanan', jumlah: 480000, tipe: 'keluar' },
    { tgl: '09 Okt', ket: 'Makan luar keluarga', kat: 'hiburan', jumlah: 500000, tipe: 'keluar' },
    { tgl: '10 Okt', ket: 'Cicilan motor Honda Beat', kat: 'cicilan', jumlah: 1250000, tipe: 'keluar' },
    { tgl: '11 Okt', ket: 'Air PDAM', kat: 'rumah', jumlah: 190000, tipe: 'keluar' },
    { tgl: '12 Okt', ket: 'Internet IndiHome', kat: 'rumah', jumlah: 385000, tipe: 'keluar' },
    { tgl: '13 Okt', ket: 'Belanja mingguan', kat: 'makanan', jumlah: 620000, tipe: 'keluar' },
    { tgl: '14 Okt', ket: 'Dokter anak', kat: 'kesehatan', jumlah: 420000, tipe: 'keluar' },
    { tgl: '15 Okt', ket: 'Usaha sampingan Sari', kat: null, jumlah: 1500000, tipe: 'masuk' },
    { tgl: '16 Okt', ket: 'Bensin & parkir', kat: 'transport', jumlah: 350000, tipe: 'keluar' },
    { tgl: '18 Okt', ket: 'Nonton bioskop', kat: 'hiburan', jumlah: 320000, tipe: 'keluar' },
    { tgl: '19 Okt', ket: 'Belanja mingguan', kat: 'makanan', jumlah: 550000, tipe: 'keluar' },
    { tgl: '20 Okt', ket: 'Iuran RT & kebersihan', kat: 'rumah', jumlah: 150000, tipe: 'keluar' },
    { tgl: '21 Okt', ket: 'Les bahasa Inggris Dina', kat: 'pendidikan', jumlah: 550000, tipe: 'keluar' },
    { tgl: '23 Okt', ket: 'Bensin & tol', kat: 'transport', jumlah: 300000, tipe: 'keluar' },
    { tgl: '24 Okt', ket: 'Obat & vitamin', kat: 'kesehatan', jumlah: 290000, tipe: 'keluar' },
    { tgl: '25 Okt', ket: 'Belanja mingguan', kat: 'makanan', jumlah: 700000, tipe: 'keluar' },
    { tgl: '26 Okt', ket: 'Jajan anak-anak', kat: 'hiburan', jumlah: 280000, tipe: 'keluar' },
    { tgl: '27 Okt', ket: 'Baju kerja Budi', kat: 'pakaian', jumlah: 400000, tipe: 'keluar' },
    { tgl: '28 Okt', ket: 'Servis motor', kat: 'transport', jumlah: 450000, tipe: 'keluar' },
    { tgl: '29 Okt', ket: 'Belanja mingguan', kat: 'makanan', jumlah: 800000, tipe: 'keluar' },
    { tgl: '29 Okt', ket: 'Periksa gigi Sari', kat: 'kesehatan', jumlah: 180000, tipe: 'keluar' },
    { tgl: '30 Okt', ket: 'Gas LPG & pulsa', kat: 'rumah', jumlah: 555000, tipe: 'keluar' },
    { tgl: '30 Okt', ket: 'Makan luar akhir pekan', kat: 'hiburan', jumlah: 250000, tipe: 'keluar' },
    { tgl: '31 Okt', ket: 'Bensin & tol', kat: 'transport', jumlah: 450000, tipe: 'keluar' },
    { tgl: '31 Okt', ket: 'Seragam sekolah Andi', kat: 'pakaian', jumlah: 240000, tipe: 'keluar' },
  ],
  '2026-12': [
    { tgl: '01 Des', ket: 'Gaji Budi (ayah)', kat: null, jumlah: 12500000, tipe: 'masuk' },
    { tgl: '01 Des', ket: 'Gaji Sari (ibu)', kat: null, jumlah: 4500000, tipe: 'masuk' },
    { tgl: '01 Des', ket: 'Bonus akhir tahun Budi', kat: null, jumlah: 3000000, tipe: 'masuk' },
    { tgl: '02 Des', ket: 'Belanja bulanan (rencana)', kat: 'makanan', jumlah: 1500000, tipe: 'keluar' },
    { tgl: '03 Des', ket: 'Bensin & tol (rencana)', kat: 'transport', jumlah: 700000, tipe: 'keluar' },
    { tgl: '04 Des', ket: 'SPP Dina + Andi', kat: 'pendidikan', jumlah: 1200000, tipe: 'keluar' },
    { tgl: '05 Des', ket: 'Listrik PLN (rencana)', kat: 'rumah', jumlah: 450000, tipe: 'keluar' },
    { tgl: '08 Des', ket: 'Belanja mingguan (rencana)', kat: 'makanan', jumlah: 1200000, tipe: 'keluar' },
    { tgl: '10 Des', ket: 'Cicilan motor Honda Beat', kat: 'cicilan', jumlah: 1250000, tipe: 'keluar' },
    { tgl: '12 Des', ket: 'Internet + air (rencana)', kat: 'rumah', jumlah: 585000, tipe: 'keluar' },
    { tgl: '14 Des', ket: 'Les & kursus anak', kat: 'pendidikan', jumlah: 1300000, tipe: 'keluar' },
    { tgl: '15 Des', ket: 'Usaha sampingan Sari', kat: null, jumlah: 2000000, tipe: 'masuk' },
    { tgl: '16 Des', ket: 'Belanja mingguan (rencana)', kat: 'makanan', jumlah: 1100000, tipe: 'keluar' },
    { tgl: '18 Des', ket: 'Bensin & tol (rencana)', kat: 'transport', jumlah: 700000, tipe: 'keluar' },
    { tgl: '20 Des', ket: 'Hadiah & baju liburan', kat: 'pakaian', jumlah: 700000, tipe: 'keluar' },
    { tgl: '22 Des', ket: 'Makan luar liburan', kat: 'hiburan', jumlah: 600000, tipe: 'keluar' },
    { tgl: '23 Des', ket: 'Belanja mingguan (rencana)', kat: 'makanan', jumlah: 1000000, tipe: 'keluar' },
    { tgl: '24 Des', ket: 'Periksa kesehatan keluarga', kat: 'kesehatan', jumlah: 500000, tipe: 'keluar' },
    { tgl: '25 Des', ket: 'Liburan keluarga (rencana)', kat: 'hiburan', jumlah: 500000, tipe: 'keluar' },
    { tgl: '26 Des', ket: 'Bensin & tol (rencana)', kat: 'transport', jumlah: 700000, tipe: 'keluar' },
    { tgl: '27 Des', ket: 'Obat & vitamin', kat: 'kesehatan', jumlah: 300000, tipe: 'keluar' },
    { tgl: '28 Des', ket: 'Iuran RT & gas', kat: 'rumah', jumlah: 865000, tipe: 'keluar' },
    { tgl: '29 Des', ket: 'Makan luar akhir tahun', kat: 'hiburan', jumlah: 400000, tipe: 'keluar' },
    { tgl: '30 Des', ket: 'Pakaian tahun baru', kat: 'pakaian', jumlah: 500000, tipe: 'keluar' },
  ],
};

// Tujuan tabungan keluarga.
export const GOALS = [
  { id: 'darurat', nama: 'Dana Darurat', target: 30000000, terkumpul: 18450000, tenggat: 'Jun 2027', ket: '6x pengeluaran bulanan, untuk keadaan tak terduga.' },
  { id: 'liburan', nama: 'Liburan Keluarga ke Bandung', target: 8000000, terkumpul: 5200000, tenggat: 'Des 2026', ket: '3 hari 2 malam: hotel, bensin, makan, dan tiket wisata.' },
  { id: 'rumah', nama: 'DP Rumah', target: 100000000, terkumpul: 24750000, tenggat: 'Des 2028', ket: 'Uang muka rumah tapak 36/72 di pinggir Jakarta.' },
  { id: 'kuliah', nama: 'Pendidikan Kuliah Dina', target: 50000000, terkumpul: 7300000, tenggat: 'Jul 2031', ket: 'Tabungan pendidikan jangka panjang, dimulai sejak Dina SMP.' },
];

// Ringkasan 6 bulan terakhir (Jun–Nov 2026) untuk halaman Laporan.
export const HISTORY = [
  { bulan: 'Jun', pemasukan: 18200000, pengeluaran: 13500000 },
  { bulan: 'Jul', pemasukan: 18700000, pengeluaran: 14200000 },
  { bulan: 'Agu', pemasukan: 18500000, pengeluaran: 13900000 },
  { bulan: 'Sep', pemasukan: 19100000, pengeluaran: 14600000 },
  { bulan: 'Okt', pemasukan: 18500000, pengeluaran: 14550000 },
  { bulan: 'Nov', pemasukan: 19000000, pengeluaran: 13800000 },
];
