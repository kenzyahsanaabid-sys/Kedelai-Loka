const $ = (s) => document.querySelector(s);
const getJSON = (f) => fetch(`data/${f}.json`).then((r) => r.json());

(async () => {
  try {
    const [produk, galeri, faq, k] = await Promise.all(["produk", "galeri", "faq", "kontak"].map(getJSON));

    $("#produk-track").innerHTML = produk.map((p) => `
      <article class="card">
        <div class="photo-wrap"><div class="photo" style="background-image:url('${p.foto}')"></div></div>
        <div class="card-body"><h3>${p.nama}</h3><p>${p.deskripsi}</p></div>
      </article>`).join("");

    $("#galeri-stage").innerHTML = galeri.map((g) =>
      `<div class="g-item" role="img" aria-label="${g.judul}" style="background-image:url('${g.foto}')"></div>`).join("");

    $("#faq-list").innerHTML = faq.map((f) =>
      `<details><summary>${f.tanya}</summary><p>${f.jawab}</p></details>`).join("");

    const items = [["💬", "WhatsApp", k.wa], ["📷", "Instagram", k.instagram], ["✉️", "Email", k.email],
                   ["🐦", "Twitter", k.twitter], ["🎵", "TikTok", k.tiktok], ["👍", "Facebook", k.facebook]];
    $("#kontak-list").innerHTML = items.map(([i, l, v]) =>
      `<div class="ci"><span class="ico">${i}</span><div><small>${l}</small>${v}</div></div>`).join("");

    $("#footer-kontak").innerHTML = [["📍", k.alamat], ["✉️", k.email], ["📞", k.wa], ["🕔", k.jam]]
      .map(([i, v]) => `<li>${i} ${v}</li>`).join("");

    initProductSlider(); initCarousel3D(); initFaq(); initReveal();
  } catch (e) {
    console.error(e);
    document.body.insertAdjacentHTML("afterbegin",
      '<p style="background:#fee2e2;padding:12px;text-align:center">Data gagal dimuat. Buka lewat Live Server, bukan klik dua kali.</p>');
  }
})();