// app.js — DompetKeluarga: router hash, render halaman, dan semua interaksi.
// Semua angka dihitung dari daftar transaksi (data.js): tambah atau hapus
// transaksi langsung mengubah total, batang anggaran, dan grafik.

import { HOUSEHOLD, CATEGORIES, MONTHS, BUDGETS, TRANSACTIONS, GOALS, HISTORY } from './data.js';
import { gambarDonat, gambarBatang, rupiahSingkat } from './charts.js';

const state = {
  bulan: '2026-11',
  transaksi: JSON.parse(JSON.stringify(TRANSACTIONS)),
  goals: JSON.parse(JSON.stringify(GOALS)),
  filterKat: 'semua',
  filterTipe: 'semua',
  pesan: '',
};

let gambarUlang = null;

export function fmt(n) {
  return 'Rp' + Math.round(n).toLocaleString('id-ID');
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function katById(id) {
  return CATEGORIES.find((c) => c.id === id) || { label: 'Pemasukan', color: '#2f7d4f', icon: '💰' };
}

function bulanLabel(id) {
  return (MONTHS.find((m) => m.id === id) || {}).label || id;
}

function bulanNote(id) {
  return (MONTHS.find((m) => m.id === id) || {}).note || '';
}

function pemasukan(bulan) {
  return state.transaksi[bulan].filter((t) => t.tipe === 'masuk').reduce((s, t) => s + t.jumlah, 0);
}

function pengeluaran(bulan) {
  return state.transaksi[bulan].filter((t) => t.tipe === 'keluar').reduce((s, t) => s + t.jumlah, 0);
}

function perKategori(bulan) {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const t of state.transaksi[bulan]) {
    if (t.tipe === 'keluar' && t.kat && out[t.kat] !== undefined) out[t.kat] += t.jumlah;
  }
  return out;
}

function totalBudget(bulan) {
  return Object.values(BUDGETS[bulan]).reduce((a, b) => a + b, 0);
}

function statusAnggaran(terpakai, anggaran) {
  const rasio = anggaran ? terpakai / anggaran : 0;
  if (rasio > 1) return { teks: 'Melebihi', kelas: 'lebih' };
  if (rasio >= 0.8) return { teks: 'Hampir habis', kelas: 'hampir' };
  return { teks: 'Aman', kelas: 'aman' };
}

function pilihBulanHtml() {
  const opsi = MONTHS.map(
    (m) => `<option value="${m.id}"${m.id === state.bulan ? ' selected' : ''}>${m.label}${m.note ? ' — ' + m.note : ''}</option>`,
  ).join('');
  return `<label class="pilih-bulan">Bulan <select id="pilih-bulan">${opsi}</select></label>`;
}

function kartuRingkasan(bulan) {
  const masuk = pemasukan(bulan);
  const keluar = pengeluaran(bulan);
  const tabung = masuk - keluar;
  const persen = masuk ? Math.round((tabung / masuk) * 100) : 0;
  const sisa = totalBudget(bulan) - keluar;
  return `
  <section class="kartu-grid" aria-label="Ringkasan bulan">
    <div class="kartu masuk"><span class="kartu-label">Pemasukan</span><strong>${fmt(masuk)}</strong><span class="kartu-sub">${state.transaksi[bulan].filter((t) => t.tipe === 'masuk').length} pemasukan bulan ini</span></div>
    <div class="kartu keluar"><span class="kartu-label">Pengeluaran</span><strong>${fmt(keluar)}</strong><span class="kartu-sub">dari anggaran ${fmt(totalBudget(bulan))}</span></div>
    <div class="kartu tabung"><span class="kartu-label">Tabungan</span><strong>${fmt(tabung)}</strong><span class="kartu-sub">${persen}% dari pemasukan</span></div>
    <div class="kartu sisa"><span class="kartu-label">Sisa Anggaran</span><strong>${fmt(sisa)}</strong><span class="kartu-sub">${sisa >= 0 ? 'masih dalam anggaran' : 'anggaran terlampaui'}</span></div>
  </section>`;
}

function halamanBeranda() {
  const bulan = state.bulan;
  const keluar = pengeluaran(bulan);
  const perKat = perKategori(bulan);
  const donat = CATEGORIES.map((c) => ({ label: c.label, nilai: perKat[c.id], color: c.color })).filter((d) => d.nilai > 0);
  const teratas = [...CATEGORIES]
    .map((c) => ({ ...c, terpakai: perKat[c.id], anggaran: BUDGETS[bulan][c.id] }))
    .sort((a, b) => b.terpakai - a.terpakai)
    .slice(0, 5);
  const terbaru = [...state.transaksi[bulan]].slice(-6).reverse();
  const totalTerkumpul = state.goals.reduce((s, g) => s + g.terkumpul, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <div class="baris-judul">
    <div><h1>Beranda Anggaran</h1><p class="sub">${HOUSEHOLD.name} · ${HOUSEHOLD.members} · ${HOUSEHOLD.city}</p></div>
    ${pilihBulanHtml()}
  </div>
  ${kartuRingkasan(bulan)}
  <div class="dua-kolom">
    <section class="panel" aria-label="Pengeluaran per kategori">
      <h2>Ke mana uang pergi?</h2>
      <canvas id="donat" class="grafik" width="600" height="260" role="img" aria-label="Diagram donat pengeluaran per kategori"></canvas>
      <ul class="legenda">
        ${donat.map((d) => `<li><span class="titik" style="background:${d.color}"></span>${d.label}<b>${fmt(d.nilai)}</b><span>${Math.round((d.nilai / keluar) * 100)}%</span></li>`).join('')}
      </ul>
    </section>
    <section class="panel" aria-label="Anggaran terbesar">
      <h2>Anggaran terbesar bulan ini</h2>
      ${teratas.map((c) => {
        const rasio = Math.min(100, Math.round((c.terpakai / c.anggaran) * 100));
        const st = statusAnggaran(c.terpakai, c.anggaran);
        return `<div class="baris-anggaran">
          <div class="baris-anggaran-atas"><span>${c.icon} ${c.label}</span><span><b>${fmt(c.terpakai)}</b> / ${fmt(c.anggaran)}</span></div>
          <div class="batang"><div class="isi ${st.kelas}" style="width:${rasio}%"></div></div>
          <div class="baris-anggaran-bawah"><span class="lencana ${st.kelas}">${st.teks} · ${rasio}%</span><a href="#/anggaran">Lihat anggaran →</a></div>
        </div>`;
      }).join('')}
    </section>
  </div>
  <div class="dua-kolom">
    <section class="panel" aria-label="Tujuan tabungan">
      <h2>Tujuan Tabungan <a class="tautan-kecil" href="#/tabungan">Semua tujuan →</a></h2>
      <p class="ringkas">Terkumpul <b>${fmt(totalTerkumpul)}</b> dari target <b>${fmt(totalTarget)}</b> (${Math.round((totalTerkumpul / totalTarget) * 100)}%).</p>
      ${state.goals.slice(0, 3).map((g) => {
        const persen = Math.min(100, Math.round((g.terkumpul / g.target) * 100));
        return `<div class="tujuan-ringkas"><div class="tujuan-atas"><span>${g.nama}</span><span><b>${fmt(g.terkumpul)}</b> / ${fmt(g.target)}</span></div>
        <div class="batang"><div class="isi tabung" style="width:${persen}%"></div></div>
        <div class="tujuan-bawah"><span>${persen}% tercapai</span><span>tenggat ${g.tenggat}</span></div></div>`;
      }).join('')}
    </section>
    <section class="panel" aria-label="Transaksi terbaru">
      <h2>Transaksi Terbaru <a class="tautan-kecil" href="#/transaksi">Semua transaksi →</a></h2>
      <ul class="daftar-transaksi">
        ${terbaru.map((t) => `<li><span class="tgl">${t.tgl}</span><span class="ket">${esc(t.ket)}</span><span class="jumlah ${t.tipe}">${t.tipe === 'masuk' ? '+' : '−'}${fmt(t.jumlah)}</span></li>`).join('')}
      </ul>
    </section>
  </div>
  <section class="panel catatan" aria-label="Tentang angka di situs ini">
    <h2>Tentang angka di situs ini</h2>
    <p>Ini contoh anggaran rumah tangga yang konsisten: setiap total di halaman ini dihitung dari daftar transaksi di halaman <a href="#/transaksi">Transaksi</a> — pemasukan ${fmt(pemasukan(bulan))} dikurangi pengeluaran ${fmt(keluar)} sama dengan tabungan ${fmt(pemasukan(bulan) - keluar)}. Ubah bulannya, tambah atau hapus transaksi, dan semua angka ikut berubah.</p>
  </section>`;
}

function halamanAnggaran() {
  const bulan = state.bulan;
  const perKat = perKategori(bulan);
  const keluar = pengeluaran(bulan);
  const rows = CATEGORIES.map((c) => {
    const terpakai = perKat[c.id];
    const anggaran = BUDGETS[bulan][c.id];
    const rasio = Math.min(100, Math.round((terpakai / anggaran) * 100));
    const st = statusAnggaran(terpakai, anggaran);
    return `<tr>
      <td><span class="kat-nama">${c.icon} ${c.label}</span></td>
      <td class="angka">${fmt(anggaran)}</td>
      <td class="angka">${fmt(terpakai)}</td>
      <td class="angka">${fmt(anggaran - terpakai)}</td>
      <td><div class="batang kecil"><div class="isi ${st.kelas}" style="width:${rasio}%"></div></div><span class="persen">${rasio}%</span></td>
      <td><span class="lencana ${st.kelas}">${st.teks}</span></td>
    </tr>`;
  }).join('');
  return `
  <div class="baris-judul">
    <div><h1>Anggaran ${bulanLabel(bulan)}</h1><p class="sub">Anggaran lawan realisasi, per kategori. Status dihitung otomatis dari pemakaian.</p></div>
    ${pilihBulanHtml()}
  </div>
  ${kartuRingkasan(bulan)}
  <section class="panel" aria-label="Tabel anggaran">
    <table class="tabel">
      <thead><tr><th>Kategori</th><th>Anggaran</th><th>Terpakai</th><th>Sisa</th><th>Pemakaian</th><th>Status</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr><td><b>Total</b></td><td class="angka"><b>${fmt(totalBudget(bulan))}</b></td><td class="angka"><b>${fmt(keluar)}</b></td><td class="angka"><b>${fmt(totalBudget(bulan) - keluar)}</b></td><td colspan="2"><b>${Math.round((keluar / totalBudget(bulan)) * 100)}% anggaran terpakai</b></td></tr></tfoot>
    </table>
    <p class="petunjuk">Tip: tambah pengeluaran di halaman <a href="#/transaksi">Transaksi</a> dan batang di sini ikut bergerak — Oktober lalu Kesehatan dan Hiburan sempat <span class="lencana lebih">Melebihi</span> anggaran.</p>
  </section>`;
}

function halamanTransaksi() {
  const bulan = state.bulan;
  let daftar = [...state.transaksi[bulan]].reverse();
  if (state.filterKat !== 'semua') daftar = daftar.filter((t) => (t.kat || 'masuk') === state.filterKat);
  if (state.filterTipe !== 'semua') daftar = daftar.filter((t) => t.tipe === state.filterTipe);
  const totalTampil = daftar.reduce((s, t) => s + (t.tipe === 'masuk' ? t.jumlah : -t.jumlah), 0);
  const opsiKat = `<option value="semua">Semua kategori</option><option value="masuk">Pemasukan</option>` +
    CATEGORIES.map((c) => `<option value="${c.id}"${state.filterKat === c.id ? ' selected' : ''}>${c.label}</option>`).join('');
  return `
  <div class="baris-judul">
    <div><h1>Transaksi ${bulanLabel(bulan)}</h1><p class="sub">Semua pemasukan dan pengeluaran bulan ini, lengkap dengan kategorinya.</p></div>
    ${pilihBulanHtml()}
  </div>
  ${state.pesan ? `<p class="pesan" role="status">${esc(state.pesan)}</p>` : ''}
  <section class="panel" aria-label="Tambah transaksi">
    <h2>Tambah Transaksi</h2>
    <form id="form-transaksi" class="form">
      <label>Tanggal <input name="tgl" required maxlength="12" placeholder="cth: 30 Nov" value="30 Nov"></label>
      <label class="lebar">Keterangan <input name="ket" required maxlength="60" placeholder="cth: Belanja mingguan"></label>
      <label>Jenis
        <select name="tipe"><option value="keluar">Pengeluaran</option><option value="masuk">Pemasukan</option></select>
      </label>
      <label>Kategori
        <select name="kat">${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}</select>
      </label>
      <label>Jumlah (Rp) <input name="jumlah" required inputmode="numeric" pattern="[0-9., ]+" placeholder="cth: 250000"></label>
      <button type="submit">+ Tambah</button>
    </form>
    <p class="petunjuk">Transaksi baru langsung masuk hitungan: total di Beranda, batang Anggaran, dan grafik Laporan ikut berubah. Kategori hanya dipakai untuk pengeluaran.</p>
  </section>
  <section class="panel" aria-label="Daftar transaksi">
    <div class="baris-filter">
      <label>Saring kategori <select id="filter-kat">${opsiKat}</select></label>
      <label>Saring jenis <select id="filter-tipe">
        <option value="semua">Semua</option>
        <option value="masuk"${state.filterTipe === 'masuk' ? ' selected' : ''}>Pemasukan</option>
        <option value="keluar"${state.filterTipe === 'keluar' ? ' selected' : ''}>Pengeluaran</option>
      </select></label>
      <span class="hasil-saring">${daftar.length} transaksi · bersih ${totalTampil >= 0 ? '+' : '−'}${fmt(Math.abs(totalTampil))}</span>
    </div>
    <table class="tabel">
      <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th>Jumlah</th><th></th></tr></thead>
      <tbody>
        ${daftar.map((t) => {
          const idx = state.transaksi[bulan].indexOf(t);
          return `<tr>
            <td>${esc(t.tgl)}</td><td>${esc(t.ket)}</td>
            <td>${t.tipe === 'masuk' ? 'Pemasukan' : katById(t.kat).label}</td>
            <td class="angka ${t.tipe}">${t.tipe === 'masuk' ? '+' : '−'}${fmt(t.jumlah)}</td>
            <td><button class="hapus" data-idx="${idx}" aria-label="Hapus ${esc(t.ket)}">Hapus</button></td>
          </tr>`;
        }).join('') || '<tr><td colspan="5">Tidak ada transaksi yang cocok dengan saringan.</td></tr>'}
      </tbody>
    </table>
  </section>`;
}

function halamanTabungan() {
  const totalTerkumpul = state.goals.reduce((s, g) => s + g.terkumpul, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <div class="baris-judul">
    <div><h1>Tujuan Tabungan</h1><p class="sub">Terkumpul ${fmt(totalTerkumpul)} dari target ${fmt(totalTarget)} — ${Math.round((totalTerkumpul / totalTarget) * 100)}% dari semua tujuan.</p></div>
  </div>
  ${state.pesan ? `<p class="pesan" role="status">${esc(state.pesan)}</p>` : ''}
  <div class="grid-tujuan">
    ${state.goals.map((g) => {
      const persen = Math.min(100, Math.round((g.terkumpul / g.target) * 100));
      const kurang = Math.max(0, g.target - g.terkumpul);
      return `<section class="panel tujuan" aria-label="${esc(g.nama)}">
        <h2>${esc(g.nama)}</h2>
        <p class="tujuan-ket">${esc(g.ket)}</p>
        <div class="tujuan-angka"><strong>${fmt(g.terkumpul)}</strong><span>dari ${fmt(g.target)}</span></div>
        <div class="batang besar"><div class="isi tabung" style="width:${persen}%"></div></div>
        <div class="tujuan-bawah"><span><b>${persen}%</b> tercapai</span><span>${kurang > 0 ? 'kurang ' + fmt(kurang) : 'target tercapai!'}</span></div>
        <p class="tujuan-tenggat">Tenggat: ${g.tenggat}</p>
        <form class="form-tambah-dana" data-goal="${g.id}">
          <label>Tambah dana (Rp) <input name="dana" required inputmode="numeric" pattern="[0-9., ]+" placeholder="cth: 500000"></label>
          <button type="submit">+ Tambah Dana</button>
        </form>
      </section>`;
    }).join('')}
  </div>
  <section class="panel" aria-label="Tambah tujuan baru">
    <h2>Tambah Tujuan Baru</h2>
    <form id="form-tujuan" class="form">
      <label class="lebar">Nama tujuan <input name="nama" required maxlength="50" placeholder="cth: Umroh keluarga"></label>
      <label>Target (Rp) <input name="target" required inputmode="numeric" pattern="[0-9., ]+" placeholder="cth: 25000000"></label>
      <label>Terkumpul awal (Rp) <input name="terkumpul" inputmode="numeric" pattern="[0-9., ]*" placeholder="0"></label>
      <label>Tenggat <input name="tenggat" maxlength="20" placeholder="cth: Des 2027"></label>
      <button type="submit">+ Tambah Tujuan</button>
    </form>
  </section>`;
}

function halamanLaporan() {
  const tabunganRata = Math.round(HISTORY.reduce((s, r) => s + (r.pemasukan - r.pengeluaran), 0) / HISTORY.length);
  const terbaik = [...HISTORY].sort((a, b) => (b.pemasukan - b.pengeluaran) - (a.pemasukan - a.pengeluaran))[0];
  const perKat = perKategori(state.bulan);
  const terbesar = [...CATEGORIES].sort((a, b) => perKat[b.id] - perKat[a.id])[0];
  const persenTerbesar = Math.round((perKat[terbesar.id] / pengeluaran(state.bulan)) * 100);
  const baris = HISTORY.map((r) => {
    const tabung = r.pemasukan - r.pengeluaran;
    return `<tr><td>${r.bulan} 2026</td><td class="angka">${fmt(r.pemasukan)}</td><td class="angka">${fmt(r.pengeluaran)}</td><td class="angka">${fmt(tabung)}</td><td class="angka">${Math.round((tabung / r.pemasukan) * 100)}%</td></tr>`;
  }).join('');
  return `
  <div class="baris-judul">
    <div><h1>Laporan 6 Bulan</h1><p class="sub">Juni sampai November 2026: pemasukan lawan pengeluaran, dan apa yang bisa diperbaiki.</p></div>
  </div>
  <section class="panel" aria-label="Grafik pemasukan dan pengeluaran">
    <h2>Pemasukan vs Pengeluaran</h2>
    <canvas id="batang" class="grafik tinggi" width="900" height="300" role="img" aria-label="Diagram batang pemasukan dan pengeluaran 6 bulan"></canvas>
  </section>
  <div class="dua-kolom">
    <section class="panel" aria-label="Ringkasan 6 bulan">
      <h2>Yang terlihat dari 6 bulan ini</h2>
      <ul class="wawasan">
        <li><b>Rata-rata tabungan ${fmt(tabunganRata)} per bulan</b> — sekitar 24% dari pemasukan. Target keluarga: 25%.</li>
        <li><b>Bulan terbaik: ${terbaik.bulan} 2026</b> — tabungan ${fmt(terbaik.pemasukan - terbaik.pengeluaran)} (${Math.round(((terbaik.pemasukan - terbaik.pengeluaran) / terbaik.pemasukan) * 100)}% dari pemasukan).</li>
        <li><b>${terbesar.label} adalah pos terbesar</b> bulan ${bulanLabel(state.bulan)}: ${fmt(perKat[terbesar.id])}, ${persenTerbesar}% dari semua pengeluaran.</li>
        <li><b>Oktober lalu dua pos melebihi anggaran</b> (Kesehatan dan Hiburan) — bulan ini keduanya kembali dalam anggaran.</li>
      </ul>
    </section>
    <section class="panel" aria-label="Tabel bulanan">
      <h2>Tabel Bulanan</h2>
      <table class="tabel">
        <thead><tr><th>Bulan</th><th>Pemasukan</th><th>Pengeluaran</th><th>Tabungan</th><th>%</th></tr></thead>
        <tbody>${baris}</tbody>
      </table>
      <p class="petunjuk">Saran: potong Rp200.000 dari Hiburan bulan depan dan tabungan keluarga naik ke 28% — cukup untuk mempercepat Dana Darurat dua bulan lebih awal.</p>
    </section>
  </div>`;
}

const HALAMAN = {
  '': { judul: 'Beranda', render: halamanBeranda, gambar: () => {
    const donat = document.getElementById('donat');
    if (donat) {
      const perKat = perKategori(state.bulan);
      gambarDonat(donat, CATEGORIES.map((c) => ({ label: c.label, nilai: perKat[c.id], color: c.color })).filter((d) => d.nilai > 0));
    }
  } },
  anggaran: { judul: 'Anggaran', render: halamanAnggaran, gambar: null },
  transaksi: { judul: 'Transaksi', render: halamanTransaksi, gambar: null },
  tabungan: { judul: 'Tabungan', render: halamanTabungan, gambar: null },
  laporan: { judul: 'Laporan', render: halamanLaporan, gambar: () => {
    const batang = document.getElementById('batang');
    if (batang) gambarBatang(batang, HISTORY.map((r) => ({ label: r.bulan, masuk: r.pemasukan, keluar: r.pengeluaran })));
  } },
};

function rute() {
  const hash = window.location.hash.replace(/^#\/?/, '').split('/')[0];
  return HALAMAN[hash] ? hash : '';
}

function kawat() {
  const pilih = document.getElementById('pilih-bulan');
  if (pilih) pilih.addEventListener('change', (e) => { state.bulan = e.target.value; state.pesan = ''; render(); });
  const formT = document.getElementById('form-transaksi');
  if (formT) formT.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(formT);
    const jumlah = parseInt(String(fd.get('jumlah')).replace(/[^0-9]/g, ''), 10);
    const ket = String(fd.get('ket')).trim();
    const tgl = String(fd.get('tgl')).trim() || '30 Nov';
    if (!ket || !jumlah || jumlah <= 0) { state.pesan = 'Isi keterangan dan jumlah yang benar dulu.'; render(); return; }
    const tipe = String(fd.get('tipe'));
    state.transaksi[state.bulan].push({ tgl, ket, kat: tipe === 'masuk' ? null : String(fd.get('kat')), jumlah, tipe });
    state.pesan = `Transaksi “${ket}” ${fmt(jumlah)} sudah ditambahkan — total bulan ini ikut berubah.`;
    render();
  });
  document.querySelectorAll('.hapus').forEach((btn) => btn.addEventListener('click', () => {
    const idx = parseInt(btn.dataset.idx, 10);
    const hapus = state.transaksi[state.bulan][idx];
    state.transaksi[state.bulan].splice(idx, 1);
    state.pesan = `Transaksi “${hapus.ket}” ${fmt(hapus.jumlah)} sudah dihapus.`;
    render();
  }));
  const filterKat = document.getElementById('filter-kat');
  if (filterKat) filterKat.addEventListener('change', (e) => { state.filterKat = e.target.value; render(); });
  const filterTipe = document.getElementById('filter-tipe');
  if (filterTipe) filterTipe.addEventListener('change', (e) => { state.filterTipe = e.target.value; render(); });
  document.querySelectorAll('.form-tambah-dana').forEach((form) => form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const dana = parseInt(String(fd.get('dana')).replace(/[^0-9]/g, ''), 10);
    if (!dana || dana <= 0) { state.pesan = 'Isi jumlah dana yang benar dulu.'; render(); return; }
    const goal = state.goals.find((g) => g.id === form.dataset.goal);
    goal.terkumpul += dana;
    state.pesan = `${fmt(dana)} ditambahkan ke “${goal.nama}” — sekarang ${fmt(goal.terkumpul)} dari ${fmt(goal.target)}.`;
    render();
  }));
  const formG = document.getElementById('form-tujuan');
  if (formG) formG.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(formG);
    const nama = String(fd.get('nama')).trim();
    const target = parseInt(String(fd.get('target')).replace(/[^0-9]/g, ''), 10);
    const terkumpul = parseInt(String(fd.get('terkumpul') || '0').replace(/[^0-9]/g, ''), 10) || 0;
    const tenggat = String(fd.get('tenggat')).trim() || '—';
    if (!nama || !target || target <= 0) { state.pesan = 'Isi nama tujuan dan target yang benar dulu.'; render(); return; }
    state.goals.push({ id: 'tujuan-' + Date.now(), nama, target, terkumpul, tenggat, ket: 'Tujuan baru keluarga.' });
    state.pesan = `Tujuan “${nama}” ditambahkan dengan target ${fmt(target)}.`;
    render();
  });
}

function render() {
  const key = rute();
  const hal = HALAMAN[key];
  document.title = `DompetKeluarga — ${hal.judul} | Anggaran ${HOUSEHOLD.name}`;
  document.querySelectorAll('.nav a').forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('aktif', href === '#/' + key || (key === '' && href === '#/'));
    if (href === '#/' + key || (key === '' && href === '#/')) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.getElementById('halaman').innerHTML = hal.render();
  gambarUlang = hal.gambar;
  if (hal.gambar) hal.gambar();
  kawat();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', () => { state.pesan = ''; render(); });
window.addEventListener('resize', () => { if (gambarUlang) gambarUlang(); });
render();
