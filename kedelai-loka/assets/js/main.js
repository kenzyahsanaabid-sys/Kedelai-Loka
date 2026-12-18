const menu = document.querySelector("#menu");
document.querySelector("#burger").addEventListener("click", () => menu.classList.toggle("open"));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));
document.querySelector("#year").textContent = new Date().getFullYear();
/* Garis navbar mengikuti section yang sedang dilihat */
const navLinks = document.querySelectorAll("#menu a");
const navSections = [...navLinks]
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

function setActiveNav() {
  const y = window.scrollY + 140; // 140 = tinggi navbar + sedikit ruang
  let current = navSections[0];

  navSections.forEach((s) => {
    const top = s.getBoundingClientRect().top + window.scrollY;
    if (top <= y) current = s;
  });

  // kalau sudah di dasar halaman, anggap bagian terakhir (Kontak) yang aktif
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    current = navSections[navSections.length - 1];
  }

  navLinks.forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === "#" + current.id)
  );
}

window.addEventListener("scroll", setActiveNav, { passive: true });
window.addEventListener("resize", setActiveNav);
window.addEventListener("load", setActiveNav);
setActiveNav();