const pengamat = new IntersectionObserver(e => e.forEach(x => {
  if (x.isIntersecting) x.target.classList.add('tampil');
}), { threshold: 0.05 });
document.querySelectorAll('.section').forEach(s => { s.classList.add('reveal'); pengamat.observe(s); });
