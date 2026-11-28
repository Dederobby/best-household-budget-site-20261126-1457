// charts.js — grafik kanvas buatan sendiri, tanpa pustaka.
// Satu pekerjaan tiap fungsi: menggambar satu jenis grafik dari data yang
// sudah dihitung pemanggilnya. Semua label memakai format Rupiah singkat.

export function rupiahSingkat(n) {
  if (n >= 1000000) {
    const jt = n / 1000000;
    return 'Rp' + (Number.isInteger(jt) ? jt : jt.toFixed(1).replace('.', ',')) + ' jt';
  }
  if (n >= 1000) return 'Rp' + Math.round(n / 1000) + ' rb';
  return 'Rp' + n;
}

function pasangUkuran(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(1, Math.round(rect.width));
  const h = Math.max(1, Math.round(rect.height));
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

// Donat pembagian pengeluaran per kategori. items: [{ label, nilai, color }].
export function gambarDonat(canvas, items) {
  const { ctx, w, h } = pasangUkuran(canvas);
  const total = items.reduce((s, it) => s + it.nilai, 0);
  const cx = w / 2;
  const cy = h / 2;
  const rLuar = Math.min(w, h) / 2 - 8;
  const rDalam = rLuar * 0.62;
  ctx.clearRect(0, 0, w, h);
  if (!total) {
    ctx.fillStyle = '#94a3b8';
    ctx.font = '14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Belum ada pengeluaran', cx, cy);
    return;
  }
  let sudut = -Math.PI / 2;
  for (const it of items) {
    const porsi = (it.nilai / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, rLuar, sudut, sudut + porsi);
    ctx.closePath();
    ctx.fillStyle = it.color;
    ctx.fill();
    sudut += porsi;
  }
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx, cy, rDalam, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#1c1917';
  ctx.font = '700 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Total', cx, cy - 4);
  ctx.font = '700 13px system-ui, sans-serif';
  ctx.fillText(rupiahSingkat(total), cx, cy + 16);
}

// Batang ganda pemasukan vs pengeluaran per bulan.
// rows: [{ label, masuk, keluar }].
export function gambarBatang(canvas, rows) {
  const { ctx, w, h } = pasangUkuran(canvas);
  ctx.clearRect(0, 0, w, h);
  const padKiri = 52;
  const padBawah = 26;
  const padAtas = 14;
  const areaW = w - padKiri - 8;
  const areaH = h - padAtas - padBawah;
  const maks = Math.max(...rows.map((r) => Math.max(r.masuk, r.keluar)), 1);
  const skala = areaH / maks;
  // Garis grid + label sumbu.
  ctx.strokeStyle = '#e7e5e4';
  ctx.fillStyle = '#78716c';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const nilai = (maks / 4) * i;
    const y = padAtas + areaH - nilai * skala;
    ctx.beginPath();
    ctx.moveTo(padKiri, y);
    ctx.lineTo(w - 8, y);
    ctx.stroke();
    ctx.fillText(rupiahSingkat(nilai), padKiri - 6, y + 4);
  }
  const kelompokW = areaW / rows.length;
  const batangW = Math.min(26, (kelompokW - 16) / 2);
  rows.forEach((r, i) => {
    const x0 = padKiri + i * kelompokW + (kelompokW - batangW * 2 - 6) / 2;
    const tinggiMasuk = r.masuk * skala;
    const tinggiKeluar = r.keluar * skala;
    ctx.fillStyle = '#2f7d4f';
    ctx.fillRect(x0, padAtas + areaH - tinggiMasuk, batangW, tinggiMasuk);
    ctx.fillStyle = '#c2410c';
    ctx.fillRect(x0 + batangW + 6, padAtas + areaH - tinggiKeluar, batangW, tinggiKeluar);
    ctx.fillStyle = '#44403c';
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(r.label, padKiri + i * kelompokW + kelompokW / 2, h - 8);
  });
  // Legenda.
  ctx.textAlign = 'left';
  ctx.fillStyle = '#2f7d4f';
  ctx.fillRect(padKiri, 2, 10, 10);
  ctx.fillStyle = '#44403c';
  ctx.fillText('Pemasukan', padKiri + 14, 11);
  ctx.fillStyle = '#c2410c';
  ctx.fillRect(padKiri + 96, 2, 10, 10);
  ctx.fillStyle = '#44403c';
  ctx.fillText('Pengeluaran', padKiri + 110, 11);
}
