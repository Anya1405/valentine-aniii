// ---------- Layer switching ----------
const layers = Array.from(document.querySelectorAll(".layer"));

function show(id) {
  layers.forEach(l => l.classList.remove("active"));
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------- Background collage (340 images) ----------
// IMPORTANT: fetch works only when you run using Live Server / http server.
// If you open index.html by double-clicking (file://), fetch will fail.
async function loadCollage() {
  const bg = document.getElementById("collageBg");
  if (!bg) return;

  try {
    const res = await fetch("collage-manifest.json", { cache: "no-store" });
    if (!res.ok) throw new Error("collage-manifest.json not found");
    const files = (await res.json()).slice(0, 340);

    files.forEach((name) => {
      const tile = document.createElement("div");
      tile.className = "tile";
      tile.style.backgroundImage = `url("assets/collage/${name}")`;
      bg.appendChild(tile);
    });

  } catch (err) {
    console.warn("Collage not loaded. Run with Live Server. Error:", err.message);
    // Site still works even if collage doesn't load
  }
}

// ---------- Hover videos: play on hover ----------
function setupHoverVideos() {
  document.querySelectorAll(".hoverCard").forEach(card => {
    const vid = card.querySelector("video.media");
    if (!vid) return;

    card.addEventListener("mouseenter", () => {
      try {
        vid.currentTime = 0;
        vid.play().catch(() => {});
      } catch (_) {}
    });

    card.addEventListener("mouseleave", () => {
      try {
        vid.pause();
        vid.currentTime = 0;
      } catch (_) {}
    });
  });
}

// ---------- Next buttons ----------
function setupNextButtons() {
  document.querySelectorAll(".nextBtn").forEach(btn => {
    btn.addEventListener("click", () => {
      const nextId = btn.getAttribute("data-next");
      if (nextId) show(nextId);
    });
  });
}

// ---------- Cover open button ----------
function setupCover() {
  const openBtn = document.getElementById("openBtn");
  if (!openBtn) return;
  openBtn.addEventListener("click", () => show("proposal"));
}

// ---------- YES button ----------
function setupYesButton() {
  const yesBtn = document.getElementById("yesBtn");
  if (!yesBtn) return;
  yesBtn.addEventListener("click", () => show("whyMe"));
}

// ---------- NO button (moves inside the button area, no forcing YES) ----------
let noClicks = 0;

function setupNoButton() {
  const noBtn = document.getElementById("noBtn");
  const noText = document.getElementById("noText");
  const btnRow = document.querySelector("#proposal .btnRow");

  if (!noBtn || !noText || !btnRow) return;

  // Make NO button movable inside btnRow
  btnRow.style.position = "relative";
  noBtn.style.position = "absolute";

  // Start near the center-right
  noBtn.style.left = "55%";
  noBtn.style.top = "0px";

  noBtn.addEventListener("click", () => {
    noClicks += 1;

    if (noClicks === 1) noText.textContent = "";
    if (noClicks === 2) noText.textContent = "Come on 😌";
    if (noClicks === 3) noText.textContent = "Stop playing 😤";
    if (noClicks === 4) noText.textContent = "You’re anyway saying yes 😏";

    moveInside(noBtn, btnRow);
  });
}

function moveInside(btn, container) {
  const pad = 8;

  const cw = container.clientWidth;
  const ch = container.clientHeight;

  const bw = btn.offsetWidth;
  const bh = btn.offsetHeight;

  const maxX = Math.max(pad, cw - bw - pad);
  const maxY = Math.max(pad, ch - bh - pad);

  const x = Math.floor(Math.random() * (maxX - pad + 1)) + pad;
  const y = Math.floor(Math.random() * (maxY - pad + 1)) + pad;

  btn.style.left = `${x}px`;
  btn.style.top = `${y}px`;
}

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", async () => {
  await loadCollage();
  setupCover();
  setupYesButton();
  setupNoButton();
  setupNextButtons();
  setupHoverVideos();
});
