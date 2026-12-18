function initProductSlider() {
  const t = document.querySelector("#produk-track");
  const bar = document.querySelector("#slide-bar span");
  const step = () => t.querySelector(".card").offsetWidth + 28;
  document.querySelector("#slide-prev").onclick = () => t.scrollBy({ left: -step(), behavior: "smooth" });
  document.querySelector("#slide-next").onclick = () => t.scrollBy({ left: step(), behavior: "smooth" });
  const update = () => {
    const max = t.scrollWidth - t.clientWidth, vis = t.clientWidth / t.scrollWidth * 100;
    bar.style.width = vis + "%";
    bar.style.marginLeft = (max > 0 ? t.scrollLeft / max * (100 - vis) : 0) + "%";
  };
  t.addEventListener("scroll", update);
  window.addEventListener("resize", update);
  update();
}