const carousel = document.getElementById('carousel');
muatData('galeri').then(list => {
  carousel.innerHTML = list.map(g => `<a href="galeri-detail.html?id=${g.id}"><img src="${g.foto}" alt="${g.nama}"></a>`).join('');
  const item = [...carousel.children];
  let aktif = 0;
  const atur = () => item.forEach((el, i) => {
    let d = (i - aktif + item.length) % item.length;
    if (d > item.length / 2) d -= item.length;
    el.style.transform = `translateX(${d * 180}px) rotateY(${d * -30}deg) scale(${d ? 0.75 : 1})`;
    el.style.zIndex = 5 - Math.abs(d);
  });
  atur();
  setInterval(() => { aktif = (aktif + 1) % item.length; atur(); }, 3500);
}).catch(console.error);
