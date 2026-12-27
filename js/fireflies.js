// Kunang-kunang: titik cahaya kecil yang melayang pelan di atas background
(function () {
  const JUMLAH = window.innerWidth < 768 ? 15 : 30;

  const style = document.createElement("style");
  style.textContent = `
    #fireflies { position: fixed; inset: 0; z-index: -5; pointer-events: none; overflow: hidden; }
    .firefly {
      position: absolute; border-radius: 9999px;
      background: radial-gradient(circle, #fffbd0 0%, #ffe45c 40%, rgba(255,228,92,0) 70%);
      box-shadow: 0 0 10px 3px rgba(255, 228, 92, 0.6);
      animation: firefly-float var(--dur) ease-in-out infinite alternate, firefly-blink var(--blink) ease-in-out infinite;
      animation-delay: var(--delay), var(--delay);
    }
    @keyframes firefly-float {
      from { transform: translate(0, 0); }
      to   { transform: translate(var(--dx), var(--dy)); }
    }
    @keyframes firefly-blink {
      0%, 100% { opacity: 0.15; }
      50%      { opacity: 1; }
    }
    @media (prefers-reduced-motion: reduce) { #fireflies { display: none; } }
  `;
  document.head.appendChild(style);

  const wadah = document.createElement("div");
  wadah.id = "fireflies";
  document.body.appendChild(wadah);

  const acak = (min, max) => Math.random() * (max - min) + min;

  for (let i = 0; i < JUMLAH; i++) {
    const k = document.createElement("span");
    k.className = "firefly";
    const ukuran = acak(4, 9);
    k.style.width = ukuran + "px";
    k.style.height = ukuran + "px";
    k.style.left = acak(0, 100) + "%";
    k.style.top = acak(0, 100) + "%";
    k.style.setProperty("--dx", acak(-80, 80) + "px");
    k.style.setProperty("--dy", acak(-80, 80) + "px");
    k.style.setProperty("--dur", acak(6, 14) + "s");
    k.style.setProperty("--blink", acak(2, 5) + "s");
    k.style.setProperty("--delay", "-" + acak(0, 10) + "s");
    wadah.appendChild(k);
  }
})();