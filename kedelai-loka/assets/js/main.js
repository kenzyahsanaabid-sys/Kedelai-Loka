const slider = document.querySelector('.slider');
document.querySelectorAll('[data-geser]').forEach(b => b.addEventListener('click', () => {
  slider.scrollBy({ left: slider.firstElementChild.offsetWidth * b.dataset.geser, behavior: 'smooth' });
}));

const foto = [...document.querySelectorAll('.coverflow img')];
let tengah = 2;
function aturGaleri() {
  const jarak = window.innerWidth < 800 ? 90 : 220;
  foto.forEach((f, i) => {
    let d = (i - tengah + foto.length) % foto.length;
    if (d > 2) d -= foto.length;
    f.style.transform = `translateX(${d * jarak}px) rotateY(${d * -22}deg) scale(${1 - Math.abs(d) * 0.18})`;
    f.style.filter = `brightness(${1 - Math.abs(d) * 0.3})`;
    f.style.zIndex = 3 - Math.abs(d);
    f.style.border = d ? '0' : '4px solid #7CB342';
    f.style.boxShadow = d ? 'none' : '0 0 40px rgba(124,179,66,.6)';
  });
}
document.querySelectorAll('[data-putar]').forEach(b => b.addEventListener('click', () => {
  tengah = (tengah + Number(b.dataset.putar) + foto.length) % foto.length;
  aturGaleri();
}));
window.addEventListener('resize', aturGaleri);
aturGaleri();