// Kabut tipis yang bergerak pelan di dekat tanah
(function () {
  const style = document.createElement("style");
  style.textContent = `
    #fog { position: fixed; left: 0; right: 0; bottom: 0; height: 45vh; z-index: -6; pointer-events: none; overflow: hidden; }
    .fog-layer {
      position: absolute; bottom: -10%; left: 0; width: 200%; height: 100%;
      background:
        radial-gradient(ellipse 30% 40% at 15% 70%, rgba(190,210,255,0.4), transparent 70%),
        radial-gradient(ellipse 35% 45% at 45% 60%, rgba(190,210,255,0.32), transparent 70%),
        radial-gradient(ellipse 30% 40% at 75% 75%, rgba(190,210,255,0.4), transparent 70%),
        radial-gradient(ellipse 25% 35% at 95% 65%, rgba(190,210,255,0.32), transparent 70%);
      filter: blur(18px);
      animation: fog-geser var(--durasi) linear infinite;
    }
    .fog-layer.dua { opacity: 0.7; animation-direction: reverse; }
    @keyframes fog-geser {
      from { transform: translateX(0); }
      to   { transform: translateX(-50%); }
    }
    @media (prefers-reduced-motion: reduce) { #fog { display: none; } }
  `;
  document.head.appendChild(style);

  const wadah = document.createElement("div");
  wadah.id = "fog";
  wadah.innerHTML =
    '<div class="fog-layer" style="--durasi:70s"></div>' +
    '<div class="fog-layer dua" style="--durasi:110s"></div>';
  document.body.appendChild(wadah);
})();