// Semua pengambilan data lewat fungsi ini. Nanti cukup ganti alamatnya ke API.
async function muatData(nama) {
  const res = await fetch(`data/${nama}.json`);
  if (!res.ok) throw new Error(`Gagal memuat ${nama}.json`);
  return res.json();
}
