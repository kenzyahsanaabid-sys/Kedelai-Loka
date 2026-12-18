function initCarousel3D() {
  const stage = document.querySelector("#galeri-stage");
  const items = [...stage.querySelectorAll(".g-item")];
  const n = items.length;
  if (!n) return;

  let cur = Math.floor(n / 2);
  let dragging = false, startX = 0, moved = false;

  function render() {
    const gap = Math.min(280, stage.clientWidth * 0.22);
    items.forEach((el, i) => {
      let d = (((i - cur) % n) + n) % n;
      if (d > n / 2) d -= n;                 // jarak ke foto tengah (bisa putar terus)
      const a = Math.abs(d);

      el.style.transform =
        `translateX(${d * gap}px) translateZ(${-a * 120}px) rotateY(${-d * 40}deg) scale(${1 - a * 0.12})`;
      el.style.filter = `brightness(${1 - a * 0.3})`;   // samping makin redup
      el.style.zIndex = 10 - a;
      el.style.opacity = a > 2 ? 0 : 1;
      el.style.pointerEvents = a > 2 ? "none" : "auto";
      el.classList.toggle("active", d === 0);           // tengah = spotlight
    });
  }

  const go = (step) => { cur = (cur + step + n) % n; render(); };

  document.querySelector("#g-prev").onclick = () => go(-1);
  document.querySelector("#g-next").onclick = () => go(1);

  // klik foto samping = jadikan spotlight (kecuali baru selesai digeser)
  items.forEach((el, i) => el.addEventListener("click", () => {
    if (moved) return;
    cur = i; render();
  }));

  // geser dengan mouse atau jari
  stage.addEventListener("pointerdown", (e) => {
    dragging = true; moved = false; startX = e.clientX;
    stage.classList.add("drag");
  });
  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 60) {
      go(dx < 0 ? 1 : -1);
      startX = e.clientX;
      moved = true;
    }
  });
  window.addEventListener("pointerup", () => {
    dragging = false;
    stage.classList.remove("drag");
    setTimeout(() => (moved = false), 50);
  });

  window.addEventListener("resize", render);
  render();
}