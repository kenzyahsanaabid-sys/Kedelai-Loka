function initFaq() {
  const all = document.querySelectorAll("#faq-list details");
  all.forEach((d) => d.addEventListener("toggle", () => {
    if (d.open) all.forEach((o) => { if (o !== d) o.open = false; });
  }));
}