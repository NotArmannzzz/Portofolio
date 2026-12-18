// Tandai bahwa JS aktif (dipakai untuk animasi papan di CSS).
document.documentElement.classList.add("js");

/* ---------- Papan berjalan: gandakan isi agar putarannya mulus ---------- */
const ticker = document.querySelector(".ticker");
if (ticker && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const track = ticker.querySelector(".ticker-track");
  Array.from(track.children).forEach((item) => {
    const copy = item.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    track.appendChild(copy);
  });
  ticker.classList.add("is-running");
}

/* ---------- Filter proyek ---------- */
const chips = document.querySelectorAll(".chip[data-filter]");
const cards = document.querySelectorAll("#projectList .card");

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const filter = chip.dataset.filter;
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
    cards.forEach((card) => {
      const show = filter === "all" || card.dataset.tags.split(" ").includes(filter);
      const wasHidden = card.hidden;
      card.hidden = !show;
      if (show && wasHidden) {
        card.classList.remove("is-entering");
        void card.offsetWidth; // mulai ulang animasi
        card.classList.add("is-entering");
      }
    });
  });
});

// Tahun di footer
document.getElementById("year").textContent = new Date().getFullYear();
