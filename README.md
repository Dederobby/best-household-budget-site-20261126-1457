# DompetKeluarga — Anggaran Rumah Tangga

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Dederobby/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Dederobby/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

Situs anggaran rumah tangga Keluarga Prasetyo (Jakarta, 4 orang): pemasukan Rp19.000.000, pengeluaran Rp13.800.000, dan tabungan Rp5.200.000 pada November 2026. Setiap angka dihitung dari daftar transaksi — bukan angka yang diketik terpisah — jadi tambah atau hapus transaksi dan semua total, batang anggaran, dan grafik ikut berubah.

## Use it

Serve `app/` with any static server (or `node serve.ts`) and open http://localhost:8080. It runs offline in a desktop browser and on phones — no network, no build step.

- **Beranda** — ringkasan bulan (pemasukan, pengeluaran, tabungan, sisa anggaran), pemilih bulan (Okt–Des 2026), diagram donat pengeluaran per kategori, 5 anggaran terbesar, ringkasan tujuan tabungan, dan transaksi terbaru.
- **Anggaran** — tabel anggaran lawan realisasi per kategori dengan batang pemakaian dan status Aman / Hampir habis / Melebihi.
- **Transaksi** — saring per kategori dan jenis, tambah transaksi (langsung masuk hitungan), hapus transaksi.
- **Tabungan** — 4 tujuan dengan batang progres dan tenggat, tambah dana ke tiap tujuan, tambah tujuan baru.
- **Laporan** — grafik batang pemasukan vs pengeluaran 6 bulan (buatan sendiri, kanvas), wawasan dari data, dan tabel bulanan.

## How it works

- `app/data.js` — semua angka: transaksi per bulan, anggaran per kategori, tujuan tabungan, riwayat 6 bulan.
- `app/app.js` — router hash, render halaman, dan semua interaksi (pemilih bulan, tambah/hapus transaksi, saring, tambah dana, tambah tujuan).
- `app/charts.js` — grafik kanvas buatan sendiri (donat + batang), tanpa pustaka.
- `app/style.css` — gaya situs: hijau daun tua, terakota, krem hangat.
- `main.ts` — menyalin `app/` + `screenshots/` ke `/output` dan menulis `dossier.json` dengan `buildDossier` dari `vendor/makefun-frontend.ts`.

## Layout

```
app/            static site (index.html + style.css + data.js + charts.js + app.js)
screenshots/    1-beranda.jpg, 2-transaksi.jpg, 3-tabungan.jpg, 4-phone.jpg
main.ts         hands the site in (copies app/ + screenshots/, writes dossier.json)
vendor/         makefun-frontend.ts (kit copy, unchanged)
serve.ts        local static server for development
```

## Entered on

[make.fun](https://make.fun/?ref=hafiz98&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards
