// Asset classes cycled by the headline demo.
const ASSETS = [
  { name: "treasury bills",      sym: "0TBILL" },
  { name: "private credit",      sym: "0PCRED" },
  { name: "venture lp units",    sym: "0VCLP"  },
  { name: "real estate",         sym: "0PRREL" },
  { name: "music royalties",     sym: "0MUSRT" },
  { name: "invoice receivables", sym: "0INVRC" },
  { name: "carbon credits",      sym: "0CARBN" },
  { name: "pre-ipo equity",      sym: "0EQTYP" },
];

(() => {
  const nameEl  = document.getElementById("demo-name");
  const symEl   = document.getElementById("demo-sym");
  const ghostEl = document.querySelector(".demo__ghost");
  if (!nameEl || !symEl) return;

  // Reserve layout width based on the longest entry, so adding assets can't shift the line.
  if (ghostEl) {
    ghostEl.textContent = ASSETS.reduce((a, b) => (a.name.length >= b.name.length ? a : b)).name;
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let i = 0;
  let timer = null;

  function swap() {
    i = (i + 1) % ASSETS.length;
    const next = ASSETS[i];
    nameEl.style.opacity = "0";
    symEl.style.opacity = "0";
    setTimeout(() => {
      nameEl.textContent = next.name;
      symEl.textContent  = next.sym;
      nameEl.style.opacity = "1";
      symEl.style.opacity = "1";
    }, 180);
  }

  function start() {
    if (timer || reduceMotion.matches) return;
    timer = setInterval(swap, 2400);
  }
  function stop() {
    if (!timer) return;
    clearInterval(timer);
    timer = null;
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop(); else start();
  });
  reduceMotion.addEventListener("change", () => {
    if (reduceMotion.matches) stop(); else start();
  });

  start();
})();

// Footer year tracks the visitor's clock; the static value is the no-JS fallback.
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
