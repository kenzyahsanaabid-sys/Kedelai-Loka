const slider = document.getElementById('slider');
muatData('produk').then(list => {
  slider.innerHTML = list.map(p => `<a class="card" href="produk-detail.html?id=${p.id}">
    <img src="${p.foto}" alt="${p.nama}"><h3>${p.nama}</h3><p>${p.harga}</p></a>`).join('');
}).catch(console.error);
document.querySelectorAll('[data-geser]').forEach(b =>
  b.addEventListener('click', () => slider.scrollBy({ left: 296 * b.dataset.geser, behavior: 'smooth' })));
